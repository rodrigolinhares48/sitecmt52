import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set(
  (Deno.env.get("ALLOWED_ORIGINS") || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
);

function response(status: number, body: Record<string, unknown>, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-headers": "authorization, apikey, content-type, x-client-info",
      "access-control-allow-methods": "POST, OPTIONS",
      "vary": "Origin",
      "cache-control": "no-store",
    },
  });
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") || "";
  if (!allowedOrigins.has(origin)) return new Response("Origin not allowed", { status: 403 });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
    "access-control-allow-origin": origin,
    "access-control-allow-headers": "authorization, apikey, content-type, x-client-info",
    "access-control-allow-methods": "POST, OPTIONS",
    "vary": "Origin",
  }});
  if (request.method !== "POST") return response(405, { error: "Método não permitido." }, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const authorization = request.headers.get("authorization");
  if (!supabaseUrl || !anonKey || !serviceKey || !authorization?.startsWith("Bearer ")) {
    return response(401, { error: "Sessão administrativa inválida." }, origin);
  }

  const caller = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
  const accessToken = authorization.slice("Bearer ".length);
  const { data: userData, error: userError } = await caller.auth.getUser(accessToken);
  const { data: claimsData, error: claimsError } = await caller.auth.getClaims(accessToken);
  if (userError || !userData.user || claimsError || claimsData?.claims?.sub !== userData.user.id || claimsData?.claims?.aal !== "aal2") {
    return response(403, { error: "É necessário entrar e confirmar o MFA." }, origin);
  }

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: profile, error: profileError } = await admin.from("profiles").select("id,role,active").eq("id", userData.user.id).maybeSingle();
  if (profileError || profile?.active !== true || profile.role !== "admin") {
    return response(403, { error: "Somente a conta administradora pode gerenciar agentes." }, origin);
  }

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return response(400, { error: "Solicitação inválida." }, origin); }
  const action = clean(body.action, 20);

  if (action === "list") {
    const { data: agents, error: agentsError } = await admin.from("profiles").select("id,full_name,role,active").in("role", ["editor", "author"]).order("full_name");
    if (agentsError) return response(500, { error: "Não foi possível consultar a equipe." }, origin);
    const { data: userList, error: usersError } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (usersError) return response(500, { error: "Não foi possível consultar os convites." }, origin);
    const emails = new Map((userList.users || []).map((user) => [user.id, user.email || ""]));
    return response(200, { agents: (agents || []).map((agent) => ({ ...agent, email: emails.get(agent.id) || "" })) }, origin);
  }

  if (action !== "invite") return response(400, { error: "Ação inválida." }, origin);
  const fullName = clean(body.full_name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const role = clean(body.role, 20);
  if (fullName.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !["author", "editor"].includes(role)) {
    return response(400, { error: "Informe nome, e-mail válido e perfil autorizado." }, origin);
  }

  const { data: inviteData, error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName, role },
    redirectTo: `${origin}/admin/primeiro-acesso`,
  });
  if (inviteError || !inviteData.user) {
    console.error("news_agent_invite_failed", inviteError?.message || "missing_invited_user");
    return response(409, { error: "Não foi possível enviar o convite. Verifique se o e-mail já possui uma conta." }, origin);
  }

  const { error: upsertError } = await admin.from("profiles").upsert({
    id: inviteData.user.id,
    full_name: fullName,
    role,
    active: true,
  }, { onConflict: "id" });
  if (upsertError) {
    await admin.auth.admin.deleteUser(inviteData.user.id);
    console.error("news_agent_profile_failed", upsertError.message);
    return response(500, { error: "O convite não foi concluído; o cadastro foi revertido." }, origin);
  }

  return response(201, { success: true, message: "Convite enviado. O agente deverá criar uma senha e configurar MFA." }, origin);
});

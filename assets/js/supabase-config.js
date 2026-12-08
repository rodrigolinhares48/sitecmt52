
const SUPABASE_URL =
  "https://xeiqqgvrwzsktuqpbzhc.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_reeBs7JbYVRI8K1pFWfiLA_O2EfctTP";

if (!window.supabase) {
  throw new Error(
    "A biblioteca Supabase não foi carregada."
  );
}


window.supabaseClient =
  window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );

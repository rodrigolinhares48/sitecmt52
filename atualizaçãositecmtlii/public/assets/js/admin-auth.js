

(function () {

  "use strict";




  function getClient() {

    if (!window.supabaseClient) {
      throw new Error(
        "Cliente Supabase não inicializado."
      );
    }

    return window.supabaseClient;
  }




  async function getSession() {

    const supabase = getClient();

    const {
      data,
      error
    } =
      await supabase.auth.getSession();


    if (error) {
      console.error(
        "Erro ao consultar sessão:",
        error
      );

      return null;
    }


    return data.session || null;
  }

  async function getProfile(userId) {

    const supabase = getClient();

    const {
      data,
      error
    } =
      await supabase
        .from("profiles")
        .select(
          "id, full_name, role, active"
        )
        .eq(
          "id",
          userId
        )
        .single();


    if (error) {

      console.error(
        "Erro ao consultar perfil:",
        error
      );

      return null;
    }


    return data;
  }



  async function getAal() {

    const supabase = getClient();

    const {
      data,
      error
    } =
      await supabase
        .auth
        .mfa
        .getAuthenticatorAssuranceLevel();


    if (error) {

      console.error(
        "Erro ao consultar MFA:",
        error
      );

      return null;
    }


    return data;
  }


  async function logout() {

    const supabase = getClient();

    try {

      await supabase.auth.signOut();

    } catch (error) {

      console.error(
        "Erro ao encerrar sessão:",
        error
      );

    }

    window.location.replace(
      "index"
    );
  }



  async function protectPage(options = {}) {

    const {
      allowedRoles = [
        "admin",
        "editor",
        "author"
      ],

      requireMfa = true

    } = options;


    // 1. VERIFICAR SESSÃO
    const session =
      await getSession();


    if (!session) {

      window.location.replace(
        "index"
      );

      return null;
    }


    // 2. VERIFICAR PERFIL
    const profile =
      await getProfile(
        session.user.id
      );


    if (!profile) {

      await logout();

      return null;
    }


    // 3. CONTA ATIVA?
    if (profile.active !== true) {

      console.warn(
        "Usuário administrativo inativo."
      );

      await logout();

      return null;
    }


    // 4. PERFIL AUTORIZADO?
    if (
      !allowedRoles.includes(
        profile.role
      )
    ) {

      console.warn(
        "Perfil sem permissão:",
        profile.role
      );

      window.location.replace(
        "dashboard"
      );

      return null;
    }


    // 5. MFA
    const aal =
      await getAal();


    if (
      requireMfa &&
      (
        !aal ||
        aal.currentLevel !== "aal2"
      )
    ) {

      window.location.replace(
        "mfa"
      );

      return null;
    }


    // 6. ACESSO LIBERADO
    return {

      session,

      user:
        session.user,

      profile,

      aal

    };

  }


  async function redirectIfAuthenticated() {

    const session =
      await getSession();


    if (!session) {
      return;
    }


    const profile =
      await getProfile(
        session.user.id
      );


    if (
      !profile ||
      profile.active !== true
    ) {

      return;
    }


    const aal =
      await getAal();


    if (
      aal &&
      aal.currentLevel === "aal2"
    ) {

      window.location.replace(
        "dashboard"
      );

      return;
    }


    window.location.replace(
      "mfa"
    );
  }




  window.AdminAuth = {

    getSession,

    getProfile,

    getAal,

    protectPage,

    redirectIfAuthenticated,

    logout

  };

})();

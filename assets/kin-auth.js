/* =====================================================================
   KINIDINDEX — account client (register / login / session)
   ---------------------------------------------------------------------
   Thin wrapper over Supabase Auth on the unified solomon-kin-platform
   project. One platform account inherits across the whole Solomon Kin
   network. Sign-ups pass app_domain + account_kind in the user
   metadata so the platform's confirmation-email system brands the
   confirmation email for kinidindex.com, and emailRedirectTo returns
   the new account holder to this site's own confirmation page.
   account_kind values for the registry: "talent" | "recruiter" |
   "employer".
   ===================================================================== */
(function () {
  "use strict";
  var cfg = window.KIN_CONFIG || {};
  var client = null;

  function ready() {
    if (client) return true;
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return false;
    if (typeof window.supabase === "undefined" || !window.supabase.createClient) return false;
    client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    return true;
  }

  function signUp(fullName, accountKind, profession, email, password) {
    if (!ready()) return Promise.reject(new Error("not-connected"));
    return client.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          app_domain: cfg.APP_DOMAIN,
          account_kind: accountKind || "talent",
          full_name: fullName,
          profession: profession || ""
        },
        emailRedirectTo: cfg.EMAIL_CONFIRM_URL
      }
    });
  }

  function signIn(email, password) {
    if (!ready()) return Promise.reject(new Error("not-connected"));
    return client.auth.signInWithPassword({ email: email, password: password });
  }

  function signOut() {
    if (!ready()) return Promise.resolve();
    return client.auth.signOut();
  }

  function getSession() {
    if (!ready()) return Promise.resolve(null);
    return client.auth.getSession().then(function (res) {
      return (res && res.data && res.data.session) || null;
    });
  }

  /* Message helpers shared by the auth pages. */
  function showMsg(el, kind, text) {
    if (!el) return;
    el.className = "form-msg show " + kind;
    el.textContent = text;
  }

  window.KIN_AUTH = {
    ready: ready,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    getSession: getSession,
    showMsg: showMsg
  };
})();

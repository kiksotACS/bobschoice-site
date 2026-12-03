// Публичный client key (не секрет). Sandbox сейчас; после одобрения — ключ Production.
window.BCP = {
  clientKey: "sbaw5euu6h79bvg4kw",
  redirect: "https://kiksotacs.github.io/bobschoice-site/callback.html",
  scopes: "user.info.basic,video.publish,video.upload",
  helper: "http://localhost:8765"
};
window.BCP.authUrl = () => "https://www.tiktok.com/v2/auth/authorize/?" + new URLSearchParams({client_key: BCP.clientKey, scope: BCP.scopes, response_type: "code", redirect_uri: BCP.redirect, state: Math.random().toString(36).slice(2)});

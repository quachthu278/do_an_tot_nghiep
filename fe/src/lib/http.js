// Small helpers shared by route modules.
function wantsJson(req) {
  return Boolean(req.is("application/json")) || req.accepts(["json", "html"]) === "json";
}

function buildRedirectUrl(target, message) {
  const separator = target.includes("?") ? "&" : "?";
  return `${target}${separator}notice=${encodeURIComponent(message)}`;
}

function sendResult(req, res, { message, redirectTo, reload = false, status = 200 }) {
  const target = redirectTo || req.get("referer") || "/";

  if (wantsJson(req)) {
    return res.status(status).json({
      message,
      redirect: reload ? buildRedirectUrl(target, message) : undefined,
    });
  }

  return res.redirect(303, buildRedirectUrl(target, message));
}

module.exports = { wantsJson, sendResult };

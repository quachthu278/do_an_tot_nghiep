const messages = require("../locales/vi.json");

const cards = messages.accessStates.cards;

function readCookie(req, name) {
  const header = req.headers.cookie || "";
  const match = header.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : "";
}

function param(req, name) {
  if (typeof req.query[name] === "string" && req.query[name]) {
    return req.query[name];
  }
  return readCookie(req, name);
}

function renderState(res, status, card) {
  return res.status(status).render("pages/error", {
    title: card.title,
    description: card.description,
    code: String(status),
    heading: card.title,
    message: card.description,
    actionHref: card.href || "/portal/feed",
    actionLabel: card.action,
  });
}

function stateGuard(req, res, next) {
  // Loading screen (?loading=1 or ?state=loading)
  if (param(req, "loading") === "1" || param(req, "state") === "loading") {
    return res.status(200).render("pages/loading", {
      title: messages.loading.metadataTitle,
      description: messages.loading.metadataDescription,
    });
  }

  // Maintenance gate (env or ?maintenance=1)
  if (process.env.MAINTENANCE === "1" || param(req, "maintenance") === "1") {
    return renderState(res, 503, cards.maintenance);
  }

  // Expired session (?session=expired or cookie)
  if (param(req, "session") === "expired") {
    return renderState(res, 401, cards.expired);
  }

  // Locked account (?account=locked or cookie)
  if (param(req, "account") === "locked") {
    return renderState(res, 403, cards.locked);
  }

  // Role guard for console areas
  const role = param(req, "role") || "admin";
  const isAdminArea = req.path.startsWith("/admin");
  const isRecruiterArea = req.path.startsWith("/recruiter");

  if ((isAdminArea && role !== "admin") ||
      (isRecruiterArea && role !== "admin" && role !== "recruiter")) {
    return renderState(res, 403, cards.forbidden);
  }

  return next();
}

module.exports = { stateGuard };

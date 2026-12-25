const path = require("node:path");
const express = require("express");
const { icon } = require("./src/lib/icons");
const { buildNavigation } = require("./src/lib/navigation");
const { buildRelatedLinks } = require("./src/lib/related-links");
const { stateGuard } = require("./src/lib/state-guards");
const messages = require("./src/locales/vi.json");
const mock = require("./src/data/mock.json");
const publicRoutes = require("./src/routes/public");
const portalRoutes = require("./src/routes/portal");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
app.disable("x-powered-by");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"), { maxAge: "1h" }));

const nav = buildNavigation(messages);

app.use((req, res, next) => {
  res.locals.t = messages;
  res.locals.icon = icon;
  res.locals.currentUser = mock.CURRENT_USER;
  res.locals.email = mock.VERIFY_VALUES.email;
  res.locals.counts = mock.PORTAL_COUNTS;
  res.locals.currentPath = req.path;
  res.locals.notice =
    typeof req.query.notice === "string" ? req.query.notice : "";
  res.locals.nav = nav;
  res.locals.relatedLinks = buildRelatedLinks(messages);
  res.locals.quickSearch = mock.QUICK_SEARCH;
  next();
});

app.use(publicRoutes);
app.use("/portal", stateGuard);
app.use("/portal", portalRoutes);

app.use((req, res) => {
  res.status(404).render("pages/error", {
    title: messages.notFound.title,
    description: messages.notFound.description,
    code: messages.notFound.code,
    heading: messages.notFound.title,
    message: messages.notFound.description,
    actionHref: "/",
    actionLabel: messages.notFound.action,
  });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).render("pages/error", {
    title: messages.error.title,
    description: messages.error.description,
    code: "500",
    heading: messages.error.title,
    message: messages.error.description,
    actionHref: "/portal/feed",
    actionLabel: messages.error.action,
  });
});

app.listen(PORT, HOST, () => {
  console.log(`UniNexus SSR frontend listening on http://${HOST}:${PORT}`);
});

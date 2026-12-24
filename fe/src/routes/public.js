const express = require("express");
const messages = require("../locales/vi.json");
const mock = require("../data/mock.json");
const { sendResult } = require("../lib/http");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/home", {
    title: messages.metadata.title,
    description: messages.metadata.description,
  });
});

router.get("/login", (req, res) => {
  res.render("pages/login", {
    title: messages.auth.metadataTitle,
    description: messages.auth.metadataDescription,
    email: mock.VERIFY_VALUES.email,
  });
});

router.post("/login", (req, res) => {
  const mode = req.body.mode === "register" ? "register" : "login";
  const message =
    mode === "register"
      ? messages.auth.registerUnavailable
      : messages.auth.loginUnavailable;

  sendResult(req, res, { message, redirectTo: "/login" });
});

router.get("/login/forgot-password", (req, res) => {
  res.render("pages/forgot-password", {
    title: messages.forgotPassword.metadataTitle,
    description: messages.forgotPassword.description,
  });
});

router.post("/login/forgot-password", (req, res) => {
  sendResult(req, res, {
    message: messages.forgotPassword.unavailable,
    redirectTo: "/login/forgot-password",
  });
});

router.get("/verify", (req, res) => {
  res.render("pages/verify", {
    title: messages.verify.metadataTitle,
    description: messages.verify.metadataDescription,
    values: mock.VERIFY_VALUES,
  });
});

router.post("/verify", (req, res) => {
  sendResult(req, res, {
    message: messages.verify.unavailable,
    redirectTo: "/verify",
  });
});

module.exports = router;

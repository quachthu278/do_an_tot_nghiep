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

router.get("/onboarding", (req, res) => {
  res.render("pages/onboarding", {
    title: messages.onboarding.metadataTitle,
    description: messages.onboarding.metadataDescription,
    onboarding: mock.ONBOARDING,
  });
});

router.post("/onboarding", (req, res) => {
  sendResult(req, res, {
    message: messages.onboarding.confirmUnavailable,
    redirectTo: "/onboarding",
  });
});

router.get("/pricing", (req, res) => {
  res.render("pages/pricing", {
    title: messages.pricing.metadataTitle,
    description: messages.pricing.metadataDescription,
    pricing: mock.PRICING,
  });
});

router.post("/pricing", (req, res) => {
  sendResult(req, res, {
    message: messages.pricing.submitUnavailable,
    redirectTo: "/pricing",
  });
});

router.get("/login/reset-password", (req, res) => {
  res.render("pages/reset-password", {
    title: messages.resetPassword.metadataTitle,
    description: messages.resetPassword.metadataDescription,
    reset: mock.RESET_PASSWORD,
  });
});

router.post("/login/reset-password", (req, res) => {
  sendResult(req, res, {
    message: messages.resetPassword.unavailable,
    redirectTo: "/login/reset-password",
  });
});

module.exports = router;

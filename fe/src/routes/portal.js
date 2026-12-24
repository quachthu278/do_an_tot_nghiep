const express = require("express");
const messages = require("../locales/vi.json");
const mock = require("../data/mock.json");
const store = require("../data/store");
const { sendResult } = require("../lib/http");

const router = express.Router();
const t = messages;
const fontForPrice = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: mock.INBOX_THREAD.currency,
  maximumFractionDigits: 0,
});
const timeFormatter = new Intl.DateTimeFormat("vi-VN", {
  hour: "2-digit",
  minute: "2-digit",
});

router.get("/", (req, res) => {
  res.redirect("/portal/feed");
});

router.get("/feed", (req, res) => {
  res.render("pages/feed", {
    title: t.feed.metadataTitle,
    description: t.feed.metadataDescription,
    activeNav: "feed",
    searchPlaceholder: t.feed.searchPlaceholder,
    action: {
      kind: "link",
      label: t.feed.createAction,
      icon: "edit-square",
      href: "/portal/create",
    },
    posts: mock.FEED_POSTS,
    deadlines: mock.FEED_DEADLINES,
    courses: mock.FEED_COURSES,
    clubs: mock.FEED_CLUB_ITEMS,
    marketHighlight: mock.FEED_MARKET_HIGHLIGHT,
  });
});

router.get("/feed/:postId", (req, res, next) => {
  const post = mock.FEED_POSTS.find((item) => item.id === req.params.postId);
  const detail = mock.FEED_POST_DETAILS[req.params.postId];

  if (!post || !detail) {
    return next();
  }

  return res.render("pages/post-detail", {
    title: `${t.postDetail.title} | UniNexus`,
    description: t.postDetail.metadataDescription,
    activeNav: "feed",
    backLink: { href: "/portal/feed", label: t.postDetail.back },
    pageTitle: t.postDetail.title,
    action: {
      kind: "button",
      label: t.postDetail.save,
      icon: "bookmark",
      variant: "secondary",
      toggle: true,
      pressed: Boolean(post.saved),
      labelOn: t.postDetail.saved,
      labelOff: t.postDetail.save,
    },
    post,
    detail: { ...detail, comments: store.comments[post.id] || [] },
  });
});

router.post("/feed/:postId/comments", (req, res, next) => {
  const postId = req.params.postId;
  const detail = mock.FEED_POST_DETAILS[postId];
  const text = String(req.body.text || "").trim();

  if (!detail) {
    return next();
  }

  if (!text) {
    return sendResult(req, res, {
      message: t.postDetail.commentPlaceholder,
      redirectTo: `/portal/feed/${postId}`,
      status: 400,
    });
  }

  if (!store.comments[postId]) {
    store.comments[postId] = [];
  }

  store.comments[postId].push({
    id: `local-comment-${Date.now()}`,
    authorName: mock.CURRENT_USER.name,
    avatar: mock.CURRENT_USER.avatar,
    time: t.postDetail.justNow,
    text,
  });

  return sendResult(req, res, {
    message: t.postDetail.commentSent,
    redirectTo: `/portal/feed/${postId}`,
    reload: true,
  });
});

router.get("/market", (req, res) => {
  res.render("pages/market", {
    title: t.market.metadataTitle,
    description: t.market.metadataDescription,
    activeNav: "market",
    searchPlaceholder: t.market.searchPlaceholder,
    action: {
      kind: "link",
      label: t.market.createAction,
      icon: "storefront",
      href: "/portal/create",
    },
    listings: mock.MARKET_LISTINGS,
    savedListings: mock.MARKET_LISTINGS.filter((item) => item.saved),
    savedMeta: mock.MARKET_SAVED,
  });
});

router.get("/market/:listingId", (req, res, next) => {
  const listing = mock.MARKET_LISTINGS.find(
    (item) => item.id === req.params.listingId,
  );
  const detail = mock.MARKET_LISTING_DETAILS[req.params.listingId];

  if (!listing || !detail) {
    return next();
  }

  return res.render("pages/market-detail", {
    title: `${t.marketDetail.title} | UniNexus`,
    description: t.marketDetail.metadataDescription,
    activeNav: "market",
    backLink: { href: "/portal/market", label: t.marketDetail.back },
    pageTitle: t.marketDetail.title,
    imageSrc: detail.imageUrl || (listing.image ? listing.image.src : null),
    action: {
      kind: "button",
      label: t.marketDetail.save,
      icon: "bookmark",
      variant: "secondary",
      toggle: true,
      pressed: Boolean(listing.saved),
      labelOn: t.marketDetail.saved,
      labelOff: t.marketDetail.save,
    },
    listing,
    detail,
  });
});

router.get("/mentor", (req, res) => {
  res.render("pages/mentor", {
    title: t.mentor.metadataTitle,
    description: t.mentor.metadataDescription,
    activeNav: "mentor",
    searchPlaceholder: t.mentor.searchPlaceholder,
    action: {
      kind: "link",
      label: t.mentor.createAction,
      icon: "user-plus",
      href: "/portal/create",
    },
    listings: mock.MENTOR_LISTINGS,
    application: mock.MENTOR_APPLICATION,
    skills: mock.MENTOR_SKILLS,
  });
});

router.get("/mentor/:listingId", (req, res, next) => {
  if (req.params.listingId !== mock.MENTOR_TEAM_DETAIL.listingId) {
    return next();
  }

  return res.render("pages/mentor-detail", {
    title: `${t.mentorDetail.title} | UniNexus`,
    description: t.mentorDetail.metadataDescription,
    activeNav: "mentor",
    backLink: { href: "/portal/mentor", label: t.mentorDetail.back },
    pageTitle: t.mentorDetail.title,
    mobilePageTitle: t.mentorDetail.mobileTitle,
    team: mock.MENTOR_TEAM_DETAIL,
  });
});

router.get("/profile", (req, res) => {
  res.render("pages/profile", {
    title: t.profile.metadataTitle,
    description: t.profile.metadataDescription,
    activeNav: "profile",
    searchPlaceholder: t.profile.searchPlaceholder,
    contextToggleLabel: t.profile.contextToggle,
    action: {
      kind: "button",
      label: t.profile.editAction,
      icon: "edit",
      notice: t.profile.editUnavailable,
    },
    badges: mock.PROFILE_BADGES,
    activities: mock.PROFILE_ACTIVITIES,
    projects: mock.PROFILE_PROJECTS,
    privacy: mock.PROFILE_PRIVACY,
  });
});

router.get("/settings", (req, res) => {
  res.render("pages/settings", {
    title: t.accountSettings.metadataTitle,
    description: t.accountSettings.metadataDescription,
    email: mock.VERIFY_VALUES.email,
    session: mock.ACCOUNT_SESSION,
    privacyItems: mock.ACCOUNT_PRIVACY_SETTINGS,
    notificationItems: mock.ACCOUNT_NOTIFICATION_SETTINGS,
  });
});

router.get("/create", (req, res) => {
  res.render("pages/create", {
    title: t.create.metadataTitle,
    description: t.create.metadataDescription,
  });
});

router.post("/create", (req, res) => {
  sendResult(req, res, {
    message: t.create.submitted,
    redirectTo: "/portal/create",
  });
});

router.get(["/messages", "/notifications"], (req, res) => {
  const initialTab = req.path === "/notifications" ? "notifications" : "messages";
  const activeNav = initialTab;

  res.render("pages/inbox", {
    title: t.inbox.metadataTitle,
    description: t.inbox.metadataDescription,
    activeNav,
    initialTab,
    searchPlaceholder: t.inbox.searchPlaceholder,
    action: {
      kind: "button",
      label: t.inbox.markAllRead,
      icon: "done-all",
    },
    conversations: mock.INBOX_CONVERSATIONS,
    notifications: mock.INBOX_NOTIFICATIONS,
    thread: {
      ...mock.INBOX_THREAD,
      priceLabel: fontForPrice.format(mock.INBOX_THREAD.price),
      messages: store.threadMessages,
    },
    activeConversationId: mock.INBOX_CONVERSATIONS[0].id,
  });
});

router.post("/messages", (req, res) => {
  const text = String(req.body.text || "").trim();
  const tab = req.body.tab === "notifications" ? "notifications" : "messages";
  const redirectTo = `/portal/${tab}`;

  if (!text) {
    return sendResult(req, res, {
      message: t.inbox.thread.composerPlaceholder,
      redirectTo,
      status: 400,
    });
  }

  store.threadMessages.push({
    id: `local-message-${Date.now()}`,
    from: "me",
    text,
    time: timeFormatter.format(new Date()),
  });

  return sendResult(req, res, {
    message: t.inbox.messageSent,
    redirectTo,
    reload: true,
  });
});

router.get("/ai/speaking", (req, res) => {
  res.render("pages/ai-speaking", {
    title: t.aiSpeaking.metadataTitle,
    description: t.aiSpeaking.metadataDescription,
    activeNav: "ai",
    searchPlaceholder: t.aiSpeaking.searchPlaceholder,
    action: {
      kind: "link",
      label: t.aiSpeaking.newSession,
      icon: "plus",
      href: "/portal/ai/speaking",
    },
  });
});

router.post("/ai/speaking/evaluate", (req, res) => {
  const raw = String(req.body.duration || "");
  const duration = /^\d{1,2}:\d{2}$/.test(raw) ? raw : "00:00";

  sendResult(req, res, {
    message: t.aiSpeaking.record.evaluated.replace("{duration}", duration),
    redirectTo: "/portal/ai/speaking",
  });
});

module.exports = router;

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

router.get("/market/history", (req, res) => {
  res.render("pages/market-history", {
    title: t.marketHistory.metadataTitle,
    description: t.marketHistory.metadataDescription,
    activeNav: "market",
    backLink: { href: "/portal/market", label: t.marketHistory.back },
    pageTitle: t.marketHistory.title,
    mobilePageTitle: t.marketHistory.mobileTitle,
    history: mock.MARKET_HISTORY,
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

router.get("/mentor/booking/:mentorId", (req, res, next) => {
  if (req.params.mentorId !== mock.MENTOR_BOOKING.mentorId) {
    return next();
  }

  return res.render("pages/mentor-booking", {
    title: t.mentorBooking.metadataTitle,
    description: t.mentorBooking.metadataDescription,
    activeNav: "mentor",
    backLink: { href: "/portal/mentor", label: t.mentorBooking.back },
    pageTitle: t.mentorBooking.title,
    mobilePageTitle: t.mentorBooking.mobileTitle,
    contextToggleLabel: t.mentorBooking.contextToggle,
    booking: mock.MENTOR_BOOKING,
  });
});

router.post("/mentor/booking/:mentorId", (req, res, next) => {
  if (req.params.mentorId !== mock.MENTOR_BOOKING.mentorId) {
    return next();
  }

  return sendResult(req, res, {
    message: t.mentorBooking.unavailable,
    redirectTo: `/portal/mentor/booking/${req.params.mentorId}`,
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

router.get("/schedule", (req, res) => {
  res.render("pages/schedule", {
    title: t.schedule.metadataTitle,
    description: t.schedule.metadataDescription,
    activeNav: "schedule",
    contextToggleLabel: t.schedule.contextToggle,
    action: {
      kind: "button",
      label: t.schedule.addReminder,
      icon: "clock",
      notice: t.schedule.reminderUnavailable,
    },
    schedule: mock.SCHEDULE,
  });
});

router.get("/projects", (req, res) => {
  res.render("pages/projects", {
    title: t.projects.metadataTitle,
    description: t.projects.metadataDescription,
    activeNav: "projects",
    searchPlaceholder: t.projects.searchPlaceholder,
    action: {
      kind: "button",
      label: t.projects.addTask,
      icon: "plus",
      notice: t.projects.taskUnavailable,
    },
    project: mock.PROJECTS,
  });
});

router.get("/projects/:projectId", (req, res, next) => {
  if (req.params.projectId !== mock.PROJECT_DETAIL.id) {
    return next();
  }

  return res.render("pages/project-detail", {
    title: t.projectDetail.metadataTitle,
    description: t.projectDetail.metadataDescription,
    activeNav: "projects",
    backLink: { href: "/portal/projects", label: t.projectDetail.back },
    pageTitle: t.projectDetail.title,
    mobilePageTitle: t.projectDetail.mobileTitle,
    action: {
      kind: "button",
      label: t.projectDetail.addTask,
      icon: "plus",
      notice: t.projectDetail.unavailable,
    },
    project: mock.PROJECT_DETAIL,
  });
});

router.get("/places", (req, res) => {
  const areas = [
    { id: "all", label: t.places.filters.all },
    { id: "xuan-thuy", label: t.places.context.areas[0] },
    { id: "my-dinh", label: t.places.context.areas[1] },
    { id: "me-tri", label: t.places.context.areas[2] },
  ];
  const requestedArea =
    typeof req.query.area === "string" &&
    areas.some((area) => area.id === req.query.area && area.id !== "all")
      ? req.query.area
      : "all";
  const places =
    requestedArea === "all"
      ? mock.PLACES
      : mock.PLACES.filter((place) => place.area === requestedArea);

  res.render("pages/places", {
    title: t.places.metadataTitle,
    description: t.places.metadataDescription,
    activeNav: "places",
    searchPlaceholder: t.places.searchPlaceholder,
    action: {
      kind: "button",
      label: t.places.action,
      icon: "edit",
      notice: t.places.reviewUnavailable,
    },
    places,
    areas,
    activeArea: requestedArea,
  });
});

router.get("/places/:placeId", (req, res, next) => {
  const place = mock.PLACES.find((item) => item.id === req.params.placeId);
  const detail = mock.PLACE_DETAILS[req.params.placeId];

  if (!place || !detail) {
    return next();
  }

  return res.render("pages/place-detail", {
    title: t.placeDetail.metadataTitle,
    description: t.placeDetail.metadataDescription,
    activeNav: "places",
    backLink: { href: "/portal/places", label: t.placeDetail.back },
    pageTitle: t.placeDetail.title,
    mobilePageTitle: t.placeDetail.mobileTitle,
    action: {
      kind: "button",
      label: t.placeDetail.action,
      icon: "edit",
      notice: t.placeDetail.reviewUnavailable,
    },
    place,
    detail,
  });
});

router.get("/events", (req, res) => {
  res.render("pages/events", {
    title: t.events.metadataTitle,
    description: t.events.metadataDescription,
    activeNav: "events",
    searchPlaceholder: t.events.searchPlaceholder,
    action: {
      kind: "button",
      label: t.events.action,
      icon: "megaphone",
      notice: t.portal.unavailable.replace("{action}", t.events.action),
    },
    data: mock.EVENTS,
  });
});

router.get("/events/:eventId", (req, res, next) => {
  if (req.params.eventId !== mock.EVENT_DETAIL.eventId) {
    return next();
  }

  return res.render("pages/event-detail", {
    title: t.eventDetail.metadataTitle,
    description: t.eventDetail.metadataDescription,
    activeNav: "events",
    backLink: { href: "/portal/events", label: t.eventDetail.back },
    pageTitle: t.eventDetail.title,
    mobilePageTitle: t.eventDetail.mobileTitle,
    action: {
      kind: "button",
      label: t.eventDetail.share,
      icon: "share",
      notice: t.eventDetail.shared,
    },
    event: mock.EVENT_DETAIL,
  });
});

router.post("/events/:eventId/register", (req, res, next) => {
  if (req.params.eventId !== mock.EVENT_DETAIL.eventId) {
    return next();
  }

  return sendResult(req, res, {
    message: t.eventDetail.registerUnavailable,
    redirectTo: `/portal/events/${req.params.eventId}`,
  });
});

router.get("/careers/:jobId", (req, res, next) => {
  if (req.params.jobId !== mock.JOB_DETAIL.jobId) {
    return next();
  }

  return res.render("pages/job-detail", {
    title: t.jobDetail.metadataTitle,
    description: t.jobDetail.metadataDescription,
    activeNav: "events",
    backLink: { href: "/portal/events", label: t.jobDetail.back },
    pageTitle: t.jobDetail.title,
    mobilePageTitle: t.jobDetail.mobileTitle,
    action: {
      kind: "button",
      label: t.jobDetail.save,
      icon: "bookmark",
      variant: "secondary",
      toggle: true,
      pressed: false,
      labelOn: t.jobDetail.saved,
      labelOff: t.jobDetail.save,
    },
    job: mock.JOB_DETAIL,
  });
});

router.post("/careers/:jobId/apply", (req, res, next) => {
  if (req.params.jobId !== mock.JOB_DETAIL.jobId) {
    return next();
  }

  return sendResult(req, res, {
    message: t.jobDetail.submitted,
    redirectTo: `/portal/careers/${req.params.jobId}`,
  });
});

router.get("/unipoints", (req, res) => {
  res.render("pages/unipoints", {
    title: t.unipoints.metadataTitle,
    description: t.unipoints.metadataDescription,
    activeNav: "unipoints",
    searchPlaceholder: t.search.placeholder,
    action: {
      kind: "link",
      label: t.unipoints.action,
      icon: "award",
      href: "/portal/unipoints/rewards",
    },
    points: mock.UNIPOINTS,
  });
});

router.get("/unipoints/rewards", (req, res) => {
  res.render("pages/rewards", {
    title: t.rewards.metadataTitle,
    description: t.rewards.metadataDescription,
    activeNav: "unipoints",
    backLink: { href: "/portal/unipoints", label: t.rewards.back },
    pageTitle: t.rewards.title,
    mobilePageTitle: t.rewards.mobileTitle,
    rewards: mock.REWARDS,
  });
});

router.get("/library", (req, res) => {
  res.render("pages/library", {
    title: t.library.metadataTitle,
    description: t.library.metadataDescription,
    activeNav: "library",
    searchPlaceholder: t.library.searchPlaceholder,
    library: mock.LIBRARY,
  });
});

router.get("/support", (req, res) => {
  res.render("pages/support", {
    title: t.support.metadataTitle,
    description: t.support.metadataDescription,
    activeNav: "support",
    searchPlaceholder: t.search.placeholder,
    support: mock.SUPPORT,
  });
});

router.post("/support", (req, res) => {
  sendResult(req, res, {
    message: t.support.submitted,
    redirectTo: "/portal/support",
  });
});

router.get("/search", (req, res) => {
  const query =
    typeof req.query.q === "string" && req.query.q.trim()
      ? req.query.q.trim()
      : mock.SEARCH.defaultQuery;

  res.render("pages/search", {
    title: t.search.metadataTitle,
    description: t.search.metadataDescription,
    activeNav: "search",
    searchPlaceholder: t.search.placeholder,
    query,
    results: mock.SEARCH,
  });
});

router.get("/states", (req, res) => {
  res.render("pages/states", {
    title: t.states.metadataTitle,
    description: t.states.metadataDescription,
    activeNav: "states",
    searchPlaceholder: t.search.placeholder,
    action: {
      kind: "button",
      label: t.states.create,
      icon: "plus",
      notice: t.portal.unavailable.replace("{action}", t.states.create),
    },
  });
});

router.get("/loading", (req, res) => {
  res.render("pages/loading", {
    title: t.loading.metadataTitle,
    description: t.loading.metadataDescription,
  });
});

router.get("/admin/moderation", (req, res) => {
  res.render("pages/moderation", {
    title: t.moderation.metadataTitle,
    description: t.moderation.metadataDescription,
    moderation: mock.MODERATION,
  });
});

router.get("/ai", (req, res) => {
  res.redirect("/portal/ai/study");
});

router.get("/ai/study", (req, res) => {
  res.render("pages/ai-study", {
    title: t.aiStudy.metadataTitle,
    description: t.aiStudy.metadataDescription,
    activeNav: "ai",
    searchPlaceholder: t.search.placeholder,
    action: {
      kind: "button",
      label: t.aiStudy.uploadAction,
      icon: "cloud-upload",
      notice: t.aiStudy.uploaded,
    },
    study: mock.AI_STUDY,
  });
});

router.post("/ai/study", (req, res) => {
  sendResult(req, res, {
    message: t.aiStudy.unavailable,
    redirectTo: "/portal/ai/study",
  });
});

router.get("/ai/writing", (req, res) => {
  res.render("pages/ai-writing", {
    title: t.aiWriting.metadataTitle,
    description: t.aiWriting.metadataDescription,
    activeNav: "ai",
    searchPlaceholder: t.search.placeholder,
    action: {
      kind: "button",
      label: t.aiWriting.action,
      icon: "sparkles",
      notice: t.aiWriting.unavailable,
    },
    writing: mock.AI_WRITING,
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

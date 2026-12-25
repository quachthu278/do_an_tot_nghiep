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

const studentPages = [
  { path: "/campus-map", view: "pages/campus-map", meta: t.campusMap, activeNav: "places", backHref: "/portal/places", key: "campus", data: mock.CAMPUS_MAP },
  { path: "/security", view: "pages/security", meta: t.security, activeNav: "profile", backHref: "/portal/settings", key: "security", data: mock.SECURITY_SETTINGS },
  { path: "/scholarships", view: "pages/scholarships", meta: t.scholarships, activeNav: "feed", backHref: "/portal/feed", key: "scholarships", data: mock.SCHOLARSHIPS },
  { path: "/ai/notes", view: "pages/ai-notes", meta: t.aiNotes, activeNav: "ai", backHref: "/portal/ai/study", key: "notes", data: mock.AI_NOTES },
  { path: "/kanban", view: "pages/kanban", meta: t.kanban, activeNav: "projects", backHref: "/portal/projects", key: "kanban", data: mock.KANBAN },
  { path: "/disputes", view: "pages/disputes", meta: t.disputes, activeNav: "market", backHref: "/portal/market/history", key: "disputes", data: mock.DISPUTES },
  { path: "/account-activity", view: "pages/account-activity", meta: t.accountActivity, activeNav: "profile", backHref: "/portal/settings", key: "accountActivity", data: mock.ACCOUNT_ACTIVITY },
  { path: "/ai/plan", view: "pages/ai-plan", meta: t.aiPlan, activeNav: "ai", backHref: "/portal/ai/study", key: "plan", data: mock.AI_PLAN },
  { path: "/ai/interview", view: "pages/ai-interview", meta: t.aiInterview, activeNav: "ai", backHref: "/portal/ai/study", key: "interview", data: mock.AI_INTERVIEW },
  { path: "/market/sell", view: "pages/market-sell", meta: t.marketSell, activeNav: "market", backHref: "/portal/market", key: "sell", data: mock.MARKET_SELL },
  { path: "/mentor/apply", view: "pages/mentor-apply", meta: t.mentorApply, activeNav: "mentor", backHref: "/portal/mentor", key: "application", data: mock.MENTOR_APPLY },
  { path: "/mentor/review", view: "pages/mentor-review", meta: t.mentorReview, activeNav: "mentor", backHref: "/portal/mentor", key: "review", data: mock.MENTOR_REVIEW },
  { path: "/rooms", view: "pages/rooms", meta: t.studyRooms, activeNav: "mentor", backHref: "/portal/mentor", key: "rooms", data: mock.STUDY_ROOMS },
  { path: "/clubs/manage", view: "pages/club-manage", meta: t.clubManage, activeNav: "events", backHref: "/portal/events", key: "club", data: mock.CLUB_MANAGE },
  { path: "/clubs/stats", view: "pages/club-stats", meta: t.clubStats, activeNav: "events", backHref: "/portal/events", key: "stats", data: mock.CLUB_STATS },

  { path: "/projects/new", view: "pages/projects-new", meta: t.projectNew, activeNav: "projects", backHref: "/portal/projects", key: "project", data: mock.PROJECT_NEW },
  { path: "/room-booking", view: "pages/room-booking", meta: t.roomBooking, activeNav: "profile", backHref: "/portal/feed", key: "booking", data: mock.ROOM_BOOKING },
  { path: "/market/payment", view: "pages/market-payment", meta: t.marketPayment, activeNav: "market", backHref: "/portal/market", key: "payment", data: mock.MARKET_PAYMENT },
  { path: "/career-tracker", view: "pages/career-tracker", meta: t.careerTracker, activeNav: "events", backHref: "/portal/events", key: "tracker", data: mock.CAREER_TRACKER },
  { path: "/ai/reader", view: "pages/ai-reader", meta: t.aiReader, activeNav: "ai", backHref: "/portal/ai/notes", key: "reader", data: mock.AI_READER },
  { path: "/careers/saved", view: "pages/saved-jobs", meta: t.savedJobs, activeNav: "events", backHref: "/portal/events", key: "savedJobs", data: mock.SAVED_JOBS },
  { path: "/places/review", view: "pages/places-review", meta: t.placeReview, activeNav: "places", backHref: "/portal/places", key: "review", data: mock.PLACE_REVIEW },
  { path: "/activity-center", view: "pages/activity-center", meta: t.activityCenter, activeNav: "notifications", backHref: "/portal/feed", key: "center", data: mock.ACTIVITY_CENTER },
  { path: "/terms", view: "pages/terms", meta: t.terms, activeNav: "feed", backHref: "/portal/support", key: "terms", data: mock.TERMS },

  { path: "/delivery-map", view: "pages/delivery-map", meta: t.deliveryMap, activeNav: "places", backHref: "/portal/places", key: "map", data: mock.DELIVERY_MAP },
  { path: "/mentor/dashboard", view: "pages/mentor-dashboard", meta: t.mentorDashboard, activeNav: "mentor", backHref: "/portal/mentor", key: "dashboard", data: mock.MENTOR_DASHBOARD },
  { path: "/mentor/availability", view: "pages/mentor-availability", meta: t.mentorAvailability, activeNav: "mentor", backHref: "/portal/mentor/dashboard", key: "availability", data: mock.MENTOR_AVAILABILITY },
  { path: "/access-states", view: "pages/access-states", meta: t.accessStates, activeNav: "profile", backHref: "/portal/states", key: "states", data: mock.ACCESS_STATES },
  { path: "/orders/detail", view: "pages/order-detail", meta: t.orderDetail, activeNav: "market", backHref: "/portal/market/history", key: "order", data: mock.ORDER_DETAIL },
  { path: "/housing", view: "pages/housing", meta: t.housing, activeNav: "places", backHref: "/portal/places", key: "housing", data: mock.HOUSING },
  { path: "/housing/detail", view: "pages/housing-detail", meta: t.housingDetail, activeNav: "places", backHref: "/portal/housing", key: "listing", data: mock.HOUSING_DETAIL },
  { path: "/housing/schedule", view: "pages/housing-schedule", meta: t.housingSchedule, activeNav: "places", backHref: "/portal/housing", key: "schedule", data: mock.HOUSING_SCHEDULE },
  { path: "/carpool", view: "pages/carpool", meta: t.carpool, activeNav: "places", backHref: "/portal/places", key: "carpool", data: mock.CARPOOL },
  { path: "/rentals", view: "pages/rentals", meta: t.rentals, activeNav: "market", backHref: "/portal/market", key: "rentals", data: mock.RENTALS },
  { path: "/rentals/detail", view: "pages/rental-detail", meta: t.rentalDetail, activeNav: "market", backHref: "/portal/rentals", key: "detail", data: mock.RENTAL_DETAIL },
  { path: "/services", view: "pages/p2p-services", meta: t.p2pServices, activeNav: "market", backHref: "/portal/market", key: "services", data: mock.P2P_SERVICES },
  { path: "/services/detail", view: "pages/p2p-service-detail", meta: t.p2pServiceDetail, activeNav: "market", backHref: "/portal/services", key: "service", data: mock.P2P_SERVICE_DETAIL },
  { path: "/services/orders", view: "pages/p2p-orders", meta: t.p2pOrders, activeNav: "market", backHref: "/portal/services", key: "orders", data: mock.P2P_ORDERS },
  { path: "/services/disputes", view: "pages/p2p-dispute", meta: t.p2pDispute, activeNav: "market", backHref: "/portal/services/orders", key: "dispute", data: mock.P2P_DISPUTE },
  { path: "/post-listing", view: "pages/post-listing", meta: t.postListing, activeNav: "market", backHref: "/portal/services", key: "post", data: mock.POST_LISTING },
  { path: "/market/seller", view: "pages/seller-profile", meta: t.sellerProfile, activeNav: "market", backHref: "/portal/market", key: "seller", data: mock.SELLER_PROFILE },
  { path: "/market/listings", view: "pages/my-listings", meta: t.myListings, activeNav: "market", backHref: "/portal/market", key: "listings", data: mock.MY_LISTINGS },
  { path: "/wallet", view: "pages/reputation-wallet", meta: t.reputationWallet, activeNav: "profile", backHref: "/portal/profile", key: "wallet", data: mock.REPUTATION_WALLET },
  { path: "/wallet/withdraw", view: "pages/wallet-withdraw", meta: t.walletWithdraw, activeNav: "profile", backHref: "/portal/wallet", key: "withdraw", data: mock.WALLET_WITHDRAW },
  { path: "/connect", view: "pages/connect-friends", meta: t.connectFriends, activeNav: "feed", backHref: "/portal/feed", key: "connect", data: mock.CONNECT_FRIENDS },
  { path: "/block-report", view: "pages/block-report", meta: t.blockReport, activeNav: "profile", backHref: "/portal/security", key: "safety", data: mock.BLOCK_REPORT },
  { path: "/security/2fa", view: "pages/two-factor-setup", meta: t.twoFactorSetup, activeNav: "profile", backHref: "/portal/security", key: "setup", data: mock.TWO_FACTOR_SETUP },
  { path: "/states/dialogs", view: "pages/states-dialogs", meta: t.statesDialogs, activeNav: "profile", backHref: "/portal/states", key: "demo", data: mock.STATES_DIALOGS },
];

studentPages.forEach((page) => {
  router.get(page.path, (req, res) => {
    const locals = {
      title: page.meta.metadataTitle,
      description: page.meta.metadataDescription,
      activeNav: page.activeNav,
      backLink: { href: page.backHref, label: page.meta.back },
      pageTitle: page.meta.title,
      mobilePageTitle: page.meta.mobileTitle || page.meta.title,
      [page.key]: page.data,
    };

    if (page.action) {
      locals.action = page.action;
    }

    res.render(page.view, locals);
  });
});

const consolePages = [
  { path: "/admin/overview", view: "pages/admin-overview", role: "admin", nav: "overview", meta: t.adminOverview, key: "overview", data: mock.ADMIN_OVERVIEW },
  { path: "/admin/users", view: "pages/admin-users", role: "admin", nav: "users", meta: t.adminUsers, key: "users", data: mock.ADMIN_USERS },
  { path: "/admin/support", view: "pages/admin-support", role: "admin", nav: "support", meta: t.adminSupport, key: "support", data: mock.ADMIN_SUPPORT },
  { path: "/admin/disputes", view: "pages/admin-disputes", role: "admin", nav: "disputes", meta: t.adminDisputes, key: "disputes", data: mock.ADMIN_DISPUTES },
  { path: "/admin/audit", view: "pages/admin-audit", role: "admin", nav: "audit", meta: t.adminAudit, key: "audit", data: mock.ADMIN_AUDIT },
  { path: "/admin/campaigns", view: "pages/admin-campaigns", role: "admin", nav: "campaigns", meta: t.adminCampaigns, key: "campaigns", data: mock.ADMIN_CAMPAIGNS },
  { path: "/recruiter", view: "pages/recruiter-portal", role: "recruiter", nav: "recruiterPortal", meta: t.recruiterPortal, key: "portal", data: mock.RECRUITER_PORTAL, action: { label: t.recruiterJobNew.submit, icon: "plus", href: "/portal/recruiter/jobs/new" } },
  { path: "/recruiter/company", view: "pages/recruiter-company", role: "recruiter", nav: "company", meta: t.recruiterCompany, key: "company", data: mock.RECRUITER_COMPANY },
  { path: "/recruiter/candidates", view: "pages/recruiter-candidates", role: "recruiter", nav: "candidates", meta: t.recruiterCandidates, key: "candidates", data: mock.RECRUITER_CANDIDATES },
  { path: "/recruiter/jobs/new", view: "pages/recruiter-job-new", role: "recruiter", nav: "jobNew", meta: t.recruiterJobNew, key: "job", data: mock.RECRUITER_JOB_NEW },
  { path: "/recruiter/interviews", view: "pages/recruiter-interviews", role: "recruiter", nav: "interviews", meta: t.recruiterInterviews, key: "interviews", data: mock.RECRUITER_INTERVIEWS },
];

consolePages.forEach((page) => {
  router.get(page.path, (req, res) => {
    const locals = {
      title: page.meta.metadataTitle,
      description: page.meta.metadataDescription,
      consoleRole: page.role,
      activeConsoleNav: page.nav,
      consoleHeading: page.meta.title,
      consoleSubtitle: page.meta.subtitle,
      [page.key]: page.data,
    };

    if (page.action) {
      locals.consoleAction = page.action;
    }

    res.render(page.view, locals);
  });
});

const sendUnavailable = (message, redirectTo) => (req, res) => {
  sendResult(req, res, { message, redirectTo });
};

router.post("/ai/interview", sendUnavailable(t.aiInterview.submitUnavailable, "/portal/ai/interview"));
router.post("/market/sell", sendUnavailable(t.marketSell.publishUnavailable, "/portal/market/sell"));
router.post("/mentor/apply", sendUnavailable(t.mentorApply.submitUnavailable, "/portal/mentor/apply"));
router.post("/mentor/review", sendUnavailable(t.mentorReview.submitUnavailable, "/portal/mentor/review"));
router.post("/projects/new", sendUnavailable(t.projectNew.submitUnavailable, "/portal/projects/new"));
router.post("/market/payment", sendUnavailable(t.marketPayment.payUnavailable, "/portal/market/payment"));
router.post("/places/review", sendUnavailable(t.placeReview.submitUnavailable, "/portal/places/review"));
router.post("/admin/campaigns", sendUnavailable(t.adminCampaigns.sendUnavailable, "/portal/admin/campaigns"));
router.post("/recruiter/jobs/new", sendUnavailable(t.recruiterJobNew.submitUnavailable, "/portal/recruiter/jobs/new"));
router.post("/recruiter/company", sendUnavailable(t.recruiterCompany.saveUnavailable, "/portal/recruiter/company"));
router.post("/housing/detail", sendUnavailable(t.housingDetail.sendUnavailable, "/portal/housing/detail"));
router.post("/housing/schedule", sendUnavailable(t.housingSchedule.submitUnavailable, "/portal/housing/schedule"));
router.post("/mentor/availability", sendUnavailable(t.mentorAvailability.saveSlotsUnavailable, "/portal/mentor/availability"));
router.post("/services/detail", sendUnavailable(t.p2pServiceDetail.submitUnavailable, "/portal/services/detail"));
router.post("/services/disputes", sendUnavailable(t.p2pDispute.submitUnavailable, "/portal/services/disputes"));
router.post("/post-listing", sendUnavailable(t.postListing.submitUnavailable, "/portal/post-listing"));
router.post("/market/seller", sendUnavailable(t.sellerProfile.submitUnavailable, "/portal/market/seller"));
router.post("/wallet/withdraw", sendUnavailable(t.walletWithdraw.confirmUnavailable, "/portal/wallet/withdraw"));
router.post("/security/2fa", sendUnavailable(t.twoFactorSetup.confirmUnavailable, "/portal/security/2fa"));

router.get("/feed", (req, res) => {
  res.render("pages/feed", {
    title: t.feed.metadataTitle,
    description: t.feed.metadataDescription,
    activeNav: "feed",
    searchPlaceholder: t.feed.searchPlaceholder,
    contextToggleLabel: t.feed.contextToggle,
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
    rewards: mock.REWARDS,
  });
});

router.get("/unipoints/rewards", (req, res) => {
  res.redirect("/portal/unipoints");
});

router.get("/rewards", (req, res) => {
  res.redirect("/portal/unipoints/rewards");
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
    email: mock.VERIFY_VALUES.email,
    session: mock.ACCOUNT_SESSION,
    privacyItems: mock.ACCOUNT_PRIVACY_SETTINGS,
    notificationItems: mock.ACCOUNT_NOTIFICATION_SETTINGS,
  });
});

router.get("/settings", (req, res) => {
  res.redirect("/portal/profile");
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

router.get("/ranking", (req, res) => {
  res.render("pages/ranking", {
    title: t.ranking.metadataTitle,
    description: t.ranking.metadataDescription,
    activeNav: "unipoints",
    backLink: { href: "/portal/profile", label: t.ranking.back },
    pageTitle: t.ranking.title,
    mobilePageTitle: t.ranking.mobileTitle,
    ranking: mock.RANKING,
  });
});

router.get("/certificates", (req, res) => {
  res.render("pages/certificates", {
    title: t.certificates.metadataTitle,
    description: t.certificates.metadataDescription,
    activeNav: "unipoints",
    backLink: { href: "/portal/profile", label: t.certificates.back },
    pageTitle: t.certificates.title,
    mobilePageTitle: t.certificates.mobileTitle,
    action: {
      kind: "link",
      label: t.certificates.addToPortfolio,
      icon: "share",
      href: "/portal/portfolio",
    },
    certificates: mock.CERTIFICATES,
  });
});

router.get("/qa", (req, res) => {
  res.render("pages/qa", {
    title: t.qa.metadataTitle,
    description: t.qa.metadataDescription,
    activeNav: "library",
    backLink: { href: "/portal/library", label: t.qa.back },
    pageTitle: t.qa.title,
    mobilePageTitle: t.qa.mobileTitle,
    action: {
      kind: "button",
      label: t.qa.askAction,
      icon: "plus",
      notice: t.qa.askUnavailable,
    },
    qa: mock.QA_BANK,
  });
});

router.get("/exams", (req, res) => {
  res.render("pages/exams", {
    title: t.exams.metadataTitle,
    description: t.exams.metadataDescription,
    activeNav: "ai",
    backLink: { href: "/portal/ai/quiz", label: t.exams.back },
    pageTitle: t.exams.title.replace("{course}", mock.EXAMS.course),
    mobilePageTitle: t.exams.mobileTitle,
    action: {
      kind: "link",
      label: t.exams.createFlashcards,
      icon: "refresh",
      href: "/portal/ai/flashcards",
    },
    exams: mock.EXAMS,
  });
});

router.get("/ai/quiz", (req, res) => {
  res.render("pages/ai-quiz", {
    title: t.aiQuiz.metadataTitle,
    description: t.aiQuiz.metadataDescription,
    activeNav: "ai",
    backLink: { href: "/portal/ai/study", label: t.aiQuiz.back },
    pageTitle: t.aiQuiz.title
      .replace("{code}", mock.AI_QUIZ.courseCode)
      .replace("{name}", mock.AI_QUIZ.courseName),
    mobilePageTitle: t.aiQuiz.mobileTitle,
    action: {
      kind: "button",
      label: t.aiQuiz.submit,
      icon: "fact-check",
      notice: t.aiQuiz.unavailable,
    },
    quiz: mock.AI_QUIZ,
  });
});

router.get("/ai/flashcards", (req, res) => {
  res.render("pages/ai-flashcards", {
    title: t.aiFlashcards.metadataTitle,
    description: t.aiFlashcards.metadataDescription,
    activeNav: "ai",
    backLink: { href: "/portal/ai/study", label: t.aiFlashcards.back },
    pageTitle: t.aiFlashcards.title
      .replace("{course}", mock.AI_FLASHCARDS.course)
      .replace("{chapter}", mock.AI_FLASHCARDS.chapter),
    mobilePageTitle: t.aiFlashcards.mobileTitle,
    action: {
      kind: "link",
      label: t.aiFlashcards.switchQuiz,
      icon: "fact-check",
      href: "/portal/ai/quiz",
    },
    flashcard: mock.AI_FLASHCARDS,
  });
});

router.get("/gpa", (req, res) => {
  res.render("pages/gpa", {
    title: t.gpa.metadataTitle,
    description: t.gpa.metadataDescription,
    activeNav: "profile",
    backLink: { href: "/portal/profile", label: t.gpa.back },
    pageTitle: t.gpa.title,
    mobilePageTitle: t.gpa.mobileTitle,
    action: {
      kind: "button",
      label: t.gpa.save,
      icon: "bookmark",
      notice: t.gpa.saveUnavailable,
    },
    gpa: mock.GPA_CALCULATOR,
  });
});

router.get("/stats", (req, res) => {
  res.render("pages/stats", {
    title: t.stats.metadataTitle,
    description: t.stats.metadataDescription,
    activeNav: "profile",
    backLink: { href: "/portal/profile", label: t.stats.back },
    pageTitle: t.stats.title,
    mobilePageTitle: t.stats.mobileTitle,
    action: {
      kind: "link",
      label: t.stats.planAction,
      icon: "sparkles",
      href: "/portal/ai/study",
    },
    stats: mock.STUDY_STATS,
  });
});

router.get("/portfolio", (req, res) => {
  res.render("pages/portfolio", {
    title: t.portfolio.metadataTitle,
    description: t.portfolio.metadataDescription,
    activeNav: "profile",
    backLink: { href: "/portal/profile", label: t.portfolio.back },
    pageTitle: mock.PORTFOLIO.slug,
    mobilePageTitle: t.portfolio.mobileTitle,
    portfolio: mock.PORTFOLIO,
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

router.get("/notes", (req, res) => {
  res.render("pages/notes", {
    title: t.personalNotes.metadataTitle,
    description: t.personalNotes.metadataDescription,
    activeNav: "ai",
    backLink: { href: "/portal/ai/study", label: t.personalNotes.back },
    pageTitle: t.personalNotes.title,
    mobilePageTitle: t.personalNotes.title,
    personalNotes: mock.PERSONAL_NOTES,
    groupNotes: mock.GROUP_NOTES,
  });
});

router.get("/group-notes", (req, res) => {
  res.redirect("/portal/notes");
});

router.get("/create", (req, res) => {
  res.render("pages/create", {
    title: t.create.metadataTitle,
    description: t.create.metadataDescription,
    activeNav: "feed",
    backLink: { href: "/portal/feed", label: t.create.back },
    pageTitle: t.create.title,
    mobilePageTitle: t.create.title,
  });
});

router.post("/create", (req, res) => {
  sendResult(req, res, {
    message: t.create.submitted,
    redirectTo: "/portal/feed",
  });
});

module.exports = router;

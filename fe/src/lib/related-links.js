// Single source of truth for the "related pages" link groups shown in the
// portal sidebar ("Trang liên quan") and in each hub page's hub-links section.
// Labels come from the locale messages (t). Static labels are used only where
// the locale string contains a placeholder that cannot be filled here.
function buildRelatedLinks(t) {
  return [
    { id: "feed", label: "Feed", home: { href: "/portal/feed", label: t.feed.title }, items: [
      { href: "/portal/scholarships", label: t.scholarships.title },
      { href: "/portal/connect", label: t.connectFriends.title },
      { href: "/portal/terms", label: t.terms.title },
    ] },
    { id: "market", label: "Market", home: { href: "/portal/market", label: t.market.title }, items: [
      { href: "/portal/market/sell", label: t.marketSell.title },
      { href: "/portal/market/payment", label: t.marketPayment.title },
      { href: "/portal/market/listings", label: t.myListings.title },
      { href: "/portal/market/seller", label: t.sellerProfile.title },
      { href: "/portal/market/history", label: t.marketHistory.title },
      { href: "/portal/orders/detail", label: t.orderDetail.title },
      { href: "/portal/disputes", label: t.disputes.title },
      { href: "/portal/rentals", label: t.rentals.title },
      { href: "/portal/rentals/detail", label: t.rentalDetail.title },
      { href: "/portal/services", label: t.p2pServices.title },
      { href: "/portal/services/detail", label: t.p2pServiceDetail.title },
      { href: "/portal/services/orders", label: t.p2pOrders.title },
      { href: "/portal/services/disputes", label: t.p2pDispute.title },
      { href: "/portal/post-listing", label: t.postListing.title },
    ] },
    { id: "mentor", label: "Mentor", home: { href: "/portal/mentor", label: t.mentor.title }, items: [
      { href: "/portal/mentor/apply", label: t.mentorApply.title },
      { href: "/portal/mentor/review", label: t.mentorReview.title },
      { href: "/portal/mentor/dashboard", label: t.mentorDashboard.title },
      { href: "/portal/mentor/availability", label: t.mentorAvailability.title },
      { href: "/portal/rooms", label: t.studyRooms.title },
    ] },
    { id: "projects", label: "Projects", home: { href: "/portal/projects", label: t.projects.title }, items: [
      { href: "/portal/projects/new", label: t.projectNew.title },
      { href: "/portal/kanban", label: t.kanban.title },
      { href: "/portal/notes", label: t.groupNotes.title },
    ] },
    { id: "places", label: "Places", home: { href: "/portal/places", label: t.places.title }, items: [
      { href: "/portal/campus-map", label: t.campusMap.title },
      { href: "/portal/places/review", label: t.placeReview.title },
      { href: "/portal/housing", label: t.housing.title },
      { href: "/portal/housing/detail", label: t.housingDetail.title },
      { href: "/portal/housing/schedule", label: t.housingSchedule.title },
      { href: "/portal/carpool", label: t.carpool.title },
      { href: "/portal/delivery-map", label: t.deliveryMap.title },
    ] },
    { id: "events", label: "Events", home: { href: "/portal/events", label: t.events.title }, items: [
      { href: "/portal/clubs/manage", label: t.clubManage.title },
      { href: "/portal/clubs/stats", label: t.clubStats.title },
      { href: "/portal/career-tracker", label: t.careerTracker.title },
      { href: "/portal/careers/saved", label: t.savedJobs.title },
    ] },
    { id: "ai", label: "AI", home: { href: "/portal/ai/study", label: t.aiStudy.title }, items: [
      { href: "/portal/ai/notes", label: t.aiNotes.title },
      { href: "/portal/ai/plan", label: t.aiPlan.title },
      { href: "/portal/ai/interview", label: t.aiInterview.title },
      { href: "/portal/ai/reader", label: t.aiReader.title },
      { href: "/portal/ai/quiz", label: t.aiQuiz.title },
      { href: "/portal/ai/flashcards", label: t.aiFlashcards.title },
      { href: "/portal/ai/writing", label: t.aiWriting.title },
      { href: "/portal/ai/speaking", label: t.aiSpeaking.title },
      { href: "/portal/notes", label: t.personalNotes.title },
      { href: "/portal/exams", label: t.exams.mobileTitle },
      { href: "/portal/gpa", label: t.gpa.title },
      { href: "/portal/stats", label: t.stats.title },
    ] },
    { id: "profile", label: "Profile", home: { href: "/portal/profile", label: t.profile.title }, items: [
      { href: "/portal/security", label: t.security.title },
      { href: "/portal/account-activity", label: t.accountActivity.title },
      { href: "/portal/gpa", label: t.gpa.title },
      { href: "/portal/stats", label: t.stats.title },
      { href: "/portal/portfolio", label: t.portfolio.title },
      { href: "/portal/room-booking", label: t.roomBooking.title },
      { href: "/portal/wallet", label: t.reputationWallet.title },
      { href: "/portal/wallet/withdraw", label: t.walletWithdraw.title },
      { href: "/portal/block-report", label: t.blockReport.title },
      { href: "/portal/security/2fa", label: t.twoFactorSetup.title },
      { href: "/portal/certificates", label: t.certificates.title },
      { href: "/portal/ranking", label: t.ranking.title },
    ] },
    { id: "unipoints", label: "UniPoints", home: { href: "/portal/unipoints", label: t.unipoints.title }, items: [
      { href: "/portal/ranking", label: t.ranking.title },
      { href: "/portal/certificates", label: t.certificates.title },
    ] },
    { id: "library", label: "Library", home: { href: "/portal/library", label: t.library.title }, items: [
      { href: "/portal/qa", label: t.qa.title },
    ] },
    { id: "admin", label: "Admin", home: { href: "/portal/admin/overview", label: t.adminOverview.title }, items: [
      { href: "/portal/admin/users", label: t.adminUsers.title },
      { href: "/portal/admin/support", label: t.adminSupport.title },
      { href: "/portal/admin/disputes", label: t.adminDisputes.title },
      { href: "/portal/admin/audit", label: t.adminAudit.title },
      { href: "/portal/admin/campaigns", label: t.adminCampaigns.title },
      { href: "/portal/admin/moderation", label: t.moderation.title },
    ] },
    { id: "recruiter", label: "Recruiter", home: { href: "/portal/recruiter", label: t.recruiterPortal.title }, items: [
      { href: "/portal/recruiter/company", label: t.recruiterCompany.title },
      { href: "/portal/recruiter/candidates", label: t.recruiterCandidates.title },
      { href: "/portal/recruiter/jobs/new", label: t.recruiterJobNew.title },
      { href: "/portal/recruiter/interviews", label: t.recruiterInterviews.title },
    ] },
    { id: "support", label: "Support", home: { href: "/portal/support", label: t.support.title }, items: [
      { href: "/portal/terms", label: t.terms.title },
      { href: "/portal/access-states", label: t.accessStates.title },
    ] },
    { id: "other", label: "Khác", home: { href: "/portal/access-states", label: t.accessStates.title }, items: [
      { href: "/portal/activity-center", label: t.activityCenter.title },
      { href: "/portal/access-states", label: t.accessStates.title },
      { href: "/portal/states/dialogs", label: t.statesDialogs.title },
      { href: "/portal/loading", label: t.loading.title },
    ] },
  ];
}

module.exports = { buildRelatedLinks };

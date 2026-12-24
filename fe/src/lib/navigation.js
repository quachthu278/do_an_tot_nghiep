function buildNavigation(t) {
  return {
    primaryNav: [
      { id: "feed", href: "/portal/feed", icon: "home", label: t.portal.navigation.feed },
      { id: "market", href: "/portal/market", icon: "storefront", label: t.portal.navigation.market },
      { id: "mentor", href: "/portal/mentor", icon: "user-plus", label: t.portal.navigation.mentor },
      { id: "projects", href: "/portal/projects", icon: "folder-open", label: t.portal.navigation.projects },
      { id: "places", href: "/portal/places", icon: "map-pin", label: t.portal.navigation.places },
    ],
    contactNav: [
      { id: "messages", href: "/portal/messages", icon: "chat", label: t.portal.navigation.messages, badge: "messages" },
      { id: "notifications", href: "/portal/notifications", icon: "bell", label: t.portal.navigation.notifications, badge: "notifications" },
    ],
    secondaryNav: [
      { id: "ai", href: "/portal/ai/study", icon: "sparkles", label: t.portal.navigation.ai },
      { id: "events", href: "/portal/events", icon: "calendar", label: t.portal.navigation.events },
      { id: "unipoints", href: "/portal/unipoints", icon: "award", label: t.portal.navigation.unipoints },
    ],
    mobileNav: [
      { id: "feed", href: "/portal/feed", icon: "home", label: t.portal.mobileNav.feed },
      { id: "market", href: "/portal/market", icon: "storefront", label: t.portal.mobileNav.market },
      { id: "mentor", href: "/portal/mentor", icon: "user-plus", label: t.portal.mobileNav.mentor },
      { id: "profile", href: "/portal/profile", icon: "user", label: t.portal.mobileNav.profile },
    ],
  };
}

module.exports = { buildNavigation };

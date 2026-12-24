function buildNavigation(t) {
  return {
    primaryNav: [
      { id: "feed", href: "/portal/feed", icon: "home", label: t.portal.navigation.feed },
      { id: "market", href: "/portal/market", icon: "storefront", label: t.portal.navigation.market },
      { id: "mentor", href: "/portal/mentor", icon: "user-plus", label: t.portal.navigation.mentor },
    ],
    contactNav: [
      { id: "messages", href: "/portal/messages", icon: "chat", label: t.portal.navigation.messages, badge: "messages" },
      { id: "notifications", href: "/portal/notifications", icon: "bell", label: t.portal.navigation.notifications, badge: "notifications" },
    ],
    secondaryNav: [
      { id: "create", href: "/portal/create", icon: "edit-square", label: t.portal.navigation.create },
      { id: "ai", href: "/portal/ai/speaking", icon: "sparkles", label: t.portal.navigation.ai },
      { id: "verify", href: "/verify", icon: "shield-check", label: t.portal.navigation.verify },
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

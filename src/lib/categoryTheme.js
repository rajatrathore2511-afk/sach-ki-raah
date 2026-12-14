export const CATEGORY_THEMES = {
  national: {
    label: "देश",
    badgeBg: "bg-red-700",
    text: "text-red-700",
    hoverText: "hover:text-red-700",
    hoverBg: "hover:bg-red-700",
    borderTop: "border-t-4 border-t-red-700",
    borderLeft: "border-l-4 border-l-red-700",
    pillActive: "bg-red-700 text-white border-red-700",
    softBg: "bg-red-50 text-red-800 border-red-200",
  },
  local: {
    label: "अपना शहर",
    badgeBg: "bg-indigo-700",
    text: "text-indigo-700",
    hoverText: "hover:text-indigo-700",
    hoverBg: "hover:bg-indigo-700",
    borderTop: "border-t-4 border-t-indigo-700",
    borderLeft: "border-l-4 border-l-indigo-700",
    pillActive: "bg-indigo-700 text-white border-indigo-700",
    softBg: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  education: {
    label: "शिक्षा व भर्ती",
    badgeBg: "bg-purple-700",
    text: "text-purple-700",
    hoverText: "hover:text-purple-700",
    hoverBg: "hover:bg-purple-700",
    borderTop: "border-t-4 border-t-purple-700",
    borderLeft: "border-l-4 border-l-purple-700",
    pillActive: "bg-purple-700 text-white border-purple-700",
    softBg: "bg-purple-50 text-purple-800 border-purple-200",
  },
  yojana: {
    label: "सरकारी योजना",
    badgeBg: "bg-emerald-700",
    text: "text-emerald-700",
    hoverText: "hover:text-emerald-700",
    hoverBg: "hover:bg-emerald-700",
    borderTop: "border-t-4 border-t-emerald-700",
    borderLeft: "border-l-4 border-l-emerald-700",
    pillActive: "bg-emerald-700 text-white border-emerald-700",
    softBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  tech: {
    label: "टेक & ऑटो",
    badgeBg: "bg-sky-700",
    text: "text-sky-700",
    hoverText: "hover:text-sky-700",
    hoverBg: "hover:bg-sky-700",
    borderTop: "border-t-4 border-t-sky-700",
    borderLeft: "border-l-4 border-l-sky-700",
    pillActive: "bg-sky-700 text-white border-sky-700",
    softBg: "bg-sky-50 text-sky-800 border-sky-200",
  },
  business: {
    label: "बिज़नेस",
    badgeBg: "bg-amber-700",
    text: "text-amber-700",
    hoverText: "hover:text-amber-700",
    hoverBg: "hover:bg-amber-700",
    borderTop: "border-t-4 border-t-amber-600",
    borderLeft: "border-l-4 border-l-amber-600",
    pillActive: "bg-amber-700 text-white border-amber-700",
    softBg: "bg-amber-50 text-amber-800 border-amber-200",
  },
};

export function getCategoryTheme(category) {
  return (
    CATEGORY_THEMES[category] || {
      label: "समाचार",
      badgeBg: "bg-red-700",
      text: "text-red-700",
      hoverText: "hover:text-red-700",
      hoverBg: "hover:bg-red-700",
      borderTop: "border-t-4 border-t-red-700",
      borderLeft: "border-l-4 border-l-red-700",
      pillActive: "bg-red-700 text-white border-red-700",
      softBg: "bg-red-50 text-red-800 border-red-200",
    }
  );
}

// Helper: Check if Breaking News is within 24 hours
export function isBreakingActive(article) {
  if (!article?.isBreaking) return false;
  const now = Date.now();
  if (article.breakingExpiresAt) {
    return new Date(article.breakingExpiresAt).getTime() > now;
  }
  if (article.createdAt) {
    return now - new Date(article.createdAt).getTime() < 24 * 60 * 60 * 1000;
  }
  return false;
}

// Helper: Check if Live News badge is currently active
export function isLiveActive(article) {
  if (!article?.isLive) return false;
  if (!article.liveExpiresAt) return true;
  return new Date(article.liveExpiresAt).getTime() > Date.now();
}

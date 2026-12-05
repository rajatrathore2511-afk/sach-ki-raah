"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Flame, Calendar, MapPin } from "lucide-react";
import BrandLogo from "./BrandLogo";

const NAV_CATEGORIES = [
  {
    id: "all",
    label: "ताज़ा खबरें",
    href: "/",
    activeClass: "bg-slate-900 text-white",
    hoverClass: "hover:bg-slate-900 hover:text-white",
  },
  {
    id: "national",
    label: "देश",
    href: "/?category=national",
    activeClass: "bg-red-700 text-white",
    hoverClass: "hover:bg-red-700 hover:text-white",
  },
  {
    id: "local",
    label: "अपना शहर",
    href: "/?category=local",
    activeClass: "bg-indigo-700 text-white",
    hoverClass: "hover:bg-indigo-700 hover:text-white",
  },
  {
    id: "yojana",
    label: "सरकारी योजना",
    href: "/?category=yojana",
    activeClass: "bg-emerald-700 text-white",
    hoverClass: "hover:bg-emerald-700 hover:text-white",
  },
  {
    id: "tech",
    label: "टेक & ऑटो",
    href: "/?category=tech",
    activeClass: "bg-sky-700 text-white",
    hoverClass: "hover:bg-sky-700 hover:text-white",
  },
  {
    id: "business",
    label: "बिज़नेस",
    href: "/?category=business",
    activeClass: "bg-amber-700 text-white",
    hoverClass: "hover:bg-amber-700 hover:text-white",
  },
];

function CategoryLinks() {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("category") || "all";

  return (
    <div className="flex items-center gap-1.5 xl:gap-2 overflow-x-auto no-scrollbar py-1">
      {NAV_CATEGORIES.map((cat) => {
        const isActive = activeCat === cat.id;
        return (
          <Link
            key={cat.id}
            href={cat.href}
            className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-[15px] font-extrabold tracking-wide transition ${
              isActive
                ? `${cat.activeClass} shadow-xs`
                : `text-slate-800 ${cat.hoverClass}`
            }`}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Navbar({ breakingHeadlines = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const todayHindi = new Intl.DateTimeFormat("hi-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9] border-b border-stone-200/90 shadow-xs w-full">
      {/* 1. Top Utility Strip */}
      <div className="bg-slate-900 text-stone-200 text-xs sm:text-[13px] py-1.5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{todayHindi}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-300 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span>मध्य प्रदेश • राष्ट्रीय संस्करण</span>
          </div>
        </div>
      </div>

      {/* 2. Unified Main Masthead: Logo + Categories + Search */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div className="shrink-0">
          <BrandLogo />
        </div>

        {/* Center: Category Navigation beside Logo */}
        <nav className="order-3 lg:order-2 w-full lg:w-auto flex-1 lg:px-4 border-t lg:border-t-0 border-stone-200/80 pt-2 lg:pt-0 overflow-x-auto">
          <Suspense fallback={<div className="h-10" />}>
            <CategoryLinks />
          </Suspense>
        </nav>

        {/* Right: Compact Search Bar */}
        <form
          onSubmit={handleSearch}
          className="order-2 lg:order-3 w-full sm:w-64 xl:w-72 relative flex items-center shrink-0"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="खबर या शहर खोजें..."
            className="w-full pl-4 pr-10 py-2 text-sm rounded-full bg-[#F5F1E8] border border-stone-300/80 text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-red-700 focus:outline-none transition"
          />
          <button
            type="submit"
            aria-label="Search news"
            className="absolute right-1 p-1.5 rounded-full bg-red-700 text-white hover:bg-red-800 transition"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* 3. Breaking News Strip (Scrolling Ticker) */}
      {breakingHeadlines.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 via-[#FDF6F3] to-amber-50/60 border-t border-red-200/80 py-2">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center gap-3 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 shrink-0 bg-red-700 text-white text-xs sm:text-[13px] font-black px-3 py-1 rounded-md shadow-2xs tracking-wide z-10">
              <Flame className="w-3.5 h-3.5" />
              ब्रेकिंग न्यूज़
            </span>

            <div className="relative flex-1 overflow-hidden">
              <div className="animate-breaking-ticker flex items-center">
                {[...breakingHeadlines, ...breakingHeadlines].map((item, idx) => (
                  <div
                    key={`${item._id || item.slug}-${idx}`}
                    className="inline-flex items-center whitespace-nowrap"
                  >
                    <Link
                      href={`/news/${item.slug}`}
                      className="text-sm sm:text-base font-extrabold text-slate-900 hover:text-red-700 transition"
                    >
                      {item.title}
                    </Link>
                    <span className="mx-5 text-red-600 font-black select-none">
                      •
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Search,
  Flame,
  Calendar,
  MapPin,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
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

function DesktopCategoryLinks() {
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
            className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-[16px] font-extrabold tracking-wide transition ${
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
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const router = useRouter();

  // Hide public header on Admin CMS pages
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const todayHindi = new Intl.DateTimeFormat("hi-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFDF9] border-b border-stone-200/90 shadow-xs w-full">
        {/* Desktop Only Top Utility Strip (Hidden on mobile to save screen space) */}
        <div className="hidden lg:block bg-slate-900 text-stone-200 text-[13px] py-1.5">
          <div className="max-w-[1380px] mx-auto px-6 flex items-center justify-between">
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

        {/* MOBILE HEADER: Left Menu (☰) + Center Logo + Right Search (🔍) */}
        <div className="lg:hidden px-3 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-900 transition"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 flex justify-center">
            <BrandLogo size="sm" hideTagline />
          </div>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 transition"
          >
            {mobileSearchOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Search className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Expandable Search Bar (Opens only when search icon is tapped) */}
        {mobileSearchOpen && (
          <div className="lg:hidden px-3 pb-2.5 bg-[#FFFDF9] border-t border-stone-100">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="खबर या शहर खोजें..."
                className="w-full pl-4 pr-11 py-2 text-sm rounded-full bg-[#F5F1E8] border border-stone-300 text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-red-700 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1 p-1.5 rounded-full bg-red-700 text-white"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* DESKTOP HEADER: Logo + Categories + Search */}
        <div className="hidden lg:flex max-w-[1380px] mx-auto px-6 py-2.5 items-center justify-between gap-4">
          <div className="shrink-0">
            <BrandLogo />
          </div>

          <nav className="flex-1 px-4">
            <Suspense fallback={<div className="h-10" />}>
              <DesktopCategoryLinks />
            </Suspense>
          </nav>

          <form
            onSubmit={handleSearch}
            className="w-72 relative flex items-center shrink-0"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="खबर या शहर खोजें..."
              className="w-full pl-4 pr-10 py-2 text-[15px] rounded-full bg-[#F5F1E8] border border-stone-300/80 text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-red-700 focus:outline-none transition"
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

        {/* Slim Breaking News Strip */}
        {breakingHeadlines.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 via-[#FDF6F3] to-amber-50/60 border-t border-red-200/80 py-1.5 sm:py-2">
            <div className="max-w-[1380px] mx-auto px-3 sm:px-6 flex items-center gap-2.5 overflow-hidden">
              <span className="inline-flex items-center gap-1 shrink-0 bg-red-700 text-white text-[11px] sm:text-[13px] font-black px-2.5 py-0.5 sm:py-1 rounded shadow-2xs tracking-wide z-10">
                <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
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
                        className="text-sm sm:text-[16px] font-extrabold text-slate-900 hover:text-red-700 transition"
                      >
                        {item.title.replace(/[:：\s]+$/, "")}
                      </Link>
                      <span className="mx-4 text-red-600 font-black select-none">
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

      {/* Mobile Slide-Over Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-2xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative w-72 max-w-[82vw] bg-[#FFFDF9] h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10">
            <div>
              {/* Drawer Header */}
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <p className="font-black text-base">सच की राह</p>
                  <p className="text-[11px] text-amber-300 mt-0.5">{todayHindi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 text-stone-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories List */}
              <div className="p-3 space-y-1">
                <p className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  समाचार श्रेणियां
                </p>
                {NAV_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[15px] font-extrabold text-slate-800 hover:bg-red-50 hover:text-red-700 transition"
                  >
                    <span>{cat.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer Links inside Drawer */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 space-y-2 text-xs font-bold text-slate-600">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-red-700"
                >
                  हमारे बारे में
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-red-700"
                >
                  संपर्क करें
                </Link>
                <Link
                  href="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-red-700"
                >
                  गोपनीयता नीति
                </Link>
                <Link
                  href="/disclaimer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-red-700"
                >
                  अस्वीकरण
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
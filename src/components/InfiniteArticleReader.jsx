"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  User,
  MapPin,
  Eye,
  ChevronRight,
  ChevronDown,
  TrendingUp,
} from "lucide-react";
import ShareButtons from "./ShareButtons";
import AdSlot from "./AdSlot";
import { getCategoryTheme } from "@/lib/categoryTheme";

/**
 * Renders article paragraphs and converts [IMAGE: url | caption] tags into Dainik Bhaskar style photo blocks
 */
function RichArticleBody({ content, adSlotId }) {
  const blocks = content
    .split(/\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="mt-7 space-y-5 text-slate-800 text-[17px] sm:text-[18.5px] leading-[1.9]">
      {blocks.map((block, idx) => {
        const imageMatch = block.match(/^\[IMAGE:\s*([^|\]]+?)(?:\s*\|\s*([^\]]+))?\]$/i);

        if (imageMatch) {
          const imgUrl = imageMatch[1].trim();
          const caption = imageMatch[2]?.trim();
          return (
            <figure
              key={idx}
              className="my-6 rounded-xl overflow-hidden bg-stone-50 border border-stone-200 shadow-2xs"
            >
              <img
                src={imgUrl}
                alt={caption || "समाचार फोटो"}
                loading="lazy"
                className="w-full max-h-[500px] object-cover"
              />
              {caption && (
                <figcaption className="px-4 py-2 text-center text-xs sm:text-sm font-semibold text-slate-600 bg-stone-100/80 border-t border-stone-200">
                  {caption}
                </figcaption>
              )}
            </figure>
          );
        }

        return (
          <div key={idx}>
            <p>{block}</p>
            {/* Insert In-Article Ad after every 3rd paragraph */}
            {(idx + 1) % 3 === 0 && idx < blocks.length - 1 && (
              <AdSlot
                slotId={adSlotId}
                format="fluid"
                layout="in-article"
                className="my-6"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function SingleArticleBlock({ article, isFirst = false, onVisible }) {
  const containerRef = useRef(null);
  const theme = getCategoryTheme(article.category);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onVisible?.(article);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [article, onVisible]);

  const formattedDate = new Intl.DateTimeFormat("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(article.createdAt));

  return (
    <section ref={containerRef} className={!isFirst ? "mt-12 pt-8 border-t-4 border-red-700" : ""}>
      {!isFirst && (
        <div className="mb-4 inline-flex items-center gap-2 bg-red-700 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-xs">
          <span>अगली बड़ी खबर</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      )}

      <div
        className={`bg-white rounded-xl border border-stone-200 ${theme.borderTop} p-5 sm:p-8 shadow-xs`}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`${theme.badgeBg} text-white text-xs font-extrabold px-3 py-1 rounded`}
          >
            {theme.label}
          </span>
          {article.city && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded">
              <MapPin className="w-3 h-3" />
              {article.city}
            </span>
          )}
        </div>

        {/* Colored Kicker + Bold Headline */}
        <h1 className="text-2xl sm:text-[34px] font-black text-slate-900 leading-tight">
          <span className={theme.text}>{article.title}: </span>
          <span>{article.summary}</span>
        </h1>

        {/* Author, Date, Views & Share Row */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 font-bold text-slate-800">
              <User className={`w-3.5 h-3.5 ${theme.text}`} />
              {article.author || "सच की राह ब्यूरो"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {article.views || 1} बार पढ़ा गया
            </span>
          </div>

          <ShareButtons title={article.title} slug={article.slug} />
        </div>

        {/* Featured Image */}
        <figure className="mt-6 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full max-h-[480px] object-cover"
          />
          {article.imageCaption && (
            <figcaption className="px-4 py-2 text-xs font-semibold text-slate-600 bg-stone-50 border-t border-stone-200">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Full Body with Inline Images & In-Article Ads */}
        <RichArticleBody
          content={article.content}
          adSlotId={process.env.NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT}
        />

        {/* Tags & Share Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          {article.tags?.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-slate-600">टैग्स:</span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold bg-stone-100 text-slate-700 px-3 py-1 rounded-full border border-stone-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : (
            <div />
          )}

          <ShareButtons title={article.title} slug={article.slug} />
        </div>
      </div>
    </section>
  );
}

export default function InfiniteArticleReader({
  initialArticle,
  nextArticlesQueue = [],
  trendingArticles = [],
}) {
  const [loadedArticles, setLoadedArticles] = useState([initialArticle]);
  const [remainingQueue, setRemainingQueue] = useState(nextArticlesQueue);
  const sentinelRef = useRef(null);

  // Automatically load next article when reader reaches bottom of current article
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || remainingQueue.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && remainingQueue.length > 0) {
          const [nextArt, ...rest] = remainingQueue;
          setLoadedArticles((prev) =>
            prev.some((a) => a._id === nextArt._id) ? prev : [...prev, nextArt]
          );
          setRemainingQueue(rest);
        }
      },
      { rootMargin: "350px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [remainingQueue]);

  // Update browser URL & document title seamlessly as user scrolls between stories
  const handleArticleVisible = (art) => {
    if (typeof window !== "undefined") {
      const targetPath = `/news/${art.slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
        document.title = `${art.title} | सच की राह`;
      }
    }
  };

  const initialTheme = getCategoryTheme(initialArticle.category);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-4 flex-wrap">
        <Link href="/" className="hover:text-red-700 transition">
          होम
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link
          href={`/?category=${initialArticle.category}`}
          className={`${initialTheme.text} hover:underline`}
        >
          {initialTheme.label}
        </Link>
        {initialArticle.city && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-700">{initialArticle.city}</span>
          </>
        )}
      </nav>

      {/* Dainik Bhaskar 3-Column Editorial + AdSense Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Skyscraper Ad Column (Desktop Only) */}
        <aside className="hidden xl:block xl:col-span-2 sticky top-28">
          <AdSlot
            slotId={process.env.NEXT_PUBLIC_ADSENSE_LEFT_SLOT}
            format="vertical"
            style={{ display: "inline-block", width: "160px", height: "600px" }}
          />
        </aside>

        {/* Center Main Article & Infinite Scroll Column */}
        <div className="lg:col-span-8 xl:col-span-7">
          {loadedArticles.map((art, index) => (
            <SingleArticleBlock
              key={art._id}
              article={art}
              isFirst={index === 0}
              onVisible={handleArticleVisible}
            />
          ))}

          {/* Scroll Trigger Sentinel for Next Story */}
          <div ref={sentinelRef} className="h-8" />

          {/* Dainik Bhaskar Style "खबरें और भी हैं..." Horizontal List */}
          {trendingArticles.length > 0 && (
            <section className="mt-10 bg-white rounded-xl border border-stone-200 p-5 sm:p-6 shadow-xs">
              <h2 className="text-xl font-black text-slate-900 border-b-2 border-stone-200 pb-3 mb-4">
                खबरें और भी हैं...
              </h2>

              <div className="divide-y divide-stone-200">
                {trendingArticles.map((item) => {
                  const t = getCategoryTheme(item.category);
                  return (
                    <article
                      key={item._id}
                      className="py-4 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                    >
                      <div className="flex-1 min-w-0 space-y-2.5">
                        <Link href={`/news/${item.slug}`} className="block">
                          <h3 className="text-base sm:text-[19px] font-extrabold leading-snug">
                            <span className={t.text}>{item.title}: </span>
                            <span className="text-slate-900 font-bold">
                              {item.summary}
                            </span>
                          </h3>
                        </Link>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <Link
                            href={`/?category=${item.category}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 px-3 py-1 rounded-full transition"
                          >
                            <span>{t.label}</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>

                          <ShareButtons
                            title={item.title}
                            slug={item.slug}
                            compact
                          />
                        </div>
                      </div>

                      <Link
                        href={`/news/${item.slug}`}
                        className="w-28 sm:w-36 aspect-video rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-stone-200"
                      >
                        <img
                          src={item.featuredImage}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Right Sticky Sidebar: AdSense Rectangle + Top Bulletins */}
        <aside className="lg:col-span-4 xl:col-span-3 sticky top-28 space-y-6">
          <AdSlot
            slotId={process.env.NEXT_PUBLIC_ADSENSE_RIGHT_SLOT}
            format="rectangle"
            style={{ display: "inline-block", width: "300px", height: "250px" }}
          />

          {trendingArticles.length > 0 && (
            <div className="bg-white rounded-xl border border-stone-200 p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2.5">
                <TrendingUp className="w-4 h-4 text-red-700" />
                <h2 className="text-base font-black text-slate-900 tracking-wide">
                  टॉप बुलेटिन
                </h2>
              </div>

              <div className="divide-y divide-stone-100">
                {trendingArticles.slice(0, 5).map((item, idx) => {
                  const t = getCategoryTheme(item.category);
                  return (
                    <div
                      key={item._id}
                      className="py-3 first:pt-1 last:pb-1 flex gap-3"
                    >
                      <span className="text-xl font-black text-stone-300 leading-none">
                        {idx + 1}
                      </span>
                      <div>
                        <span className={`text-xs font-extrabold ${t.text}`}>
                          {t.label}
                        </span>
                        <Link href={`/news/${item.slug}`}>
                          <h3 className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2 mt-0.5">
                            <span className={t.text}>{item.title}: </span>
                            <span>{item.summary}</span>
                          </h3>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
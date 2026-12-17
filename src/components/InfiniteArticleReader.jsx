"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  User,
  MapPin,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Radio,
  Clock,
} from "lucide-react";
import ShareButtons from "./ShareButtons";
import AdSlot from "./AdSlot";
import { getCategoryTheme, isLiveActive } from "@/lib/categoryTheme";

function formatCleanTitle(title = "") {
  return title.replace(/[:：\s]+$/, "");
}

function optimizeCloudinaryUrl(url = "") {
  if (url && url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/f_auto,q_auto,w_1200/");
  }
  return url;
}

/**
 * Safely renders inline formatting from Admin Toolbox:
 * **bold**, *italic*, <u>underline</u>, and [clickable text](https://url)
 */
function renderFormattedInline(text = "") {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|<u>[\s\S]*?<\/u>|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-extrabold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-slate-900">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (part.startsWith("<u>") && part.endsWith("</u>") && part.length > 7) {
      return (
        <u
          key={i}
          className="underline decoration-red-700/70 decoration-2 underline-offset-4"
        >
          {part.slice(3, -4)}
        </u>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-700 font-bold underline decoration-red-700/60 hover:text-red-900 hover:bg-red-50 px-1 rounded transition"
        >
          {linkMatch[1]}
        </a>
      );
    }

    return <span key={i}>{part}</span>;
  });
}

function RichArticleBody({ content, adSlotId }) {
  const blocks = content
    .split(/\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="mt-7 space-y-5 text-slate-800 text-[17px] sm:text-[19px] leading-[1.9]">
      {blocks.map((block, idx) => {
        const imageMatch = block.match(
          /^\[IMAGE:\s*([^|\]]+?)(?:\s*\|\s*([^\]]+))?\]$/i
        );
        const videoMatch = block.match(
          /^\[VIDEO:\s*([^|\]]+?)(?:\s*\|\s*([^\]]+))?\]$/i
        );

        if (imageMatch) {
          const imgUrl = optimizeCloudinaryUrl(imageMatch[1].trim());
          const caption = imageMatch[2]?.trim();
          return (
            <figure
              key={idx}
              className="my-6 rounded-xl overflow-hidden bg-slate-900 border border-stone-200 shadow-2xs"
            >
              <img
                src={imgUrl}
                alt={caption || "समाचार फोटो"}
                loading="lazy"
                className="w-full max-h-[560px] object-contain mx-auto"
              />
              {caption && (
                <figcaption className="px-4 py-2 text-center text-xs sm:text-sm font-semibold text-slate-600 bg-stone-100 border-t border-stone-200">
                  {caption}
                </figcaption>
              )}
            </figure>
          );
        }

        if (videoMatch) {
          const videoUrl = videoMatch[1].trim();
          const caption = videoMatch[2]?.trim();
          return (
            <figure
              key={idx}
              className="my-6 rounded-xl overflow-hidden bg-black border border-stone-200 shadow-2xs"
            >
              <video
                src={videoUrl}
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[540px] bg-black"
              />
              {caption && (
                <figcaption className="px-4 py-2 text-center text-xs sm:text-sm font-semibold text-slate-600 bg-stone-100 border-t border-stone-200">
                  {caption}
                </figcaption>
              )}
            </figure>
          );
        }

        return (
          <div key={idx}>
            <p>{renderFormattedInline(block)}</p>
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

function LiveTimelineSection({ updates = [], isLive = false }) {
  if (!Array.isArray(updates) || updates.length === 0) return null;

  const sortedUpdates = [...updates].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div
      className={`mt-7 border rounded-xl p-4 sm:p-6 ${
        isLive ? "bg-red-50/50 border-red-200" : "bg-slate-50 border-slate-200"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b pb-3 mb-4 ${
          isLive ? "border-red-200" : "border-slate-200"
        }`}
      >
        <div className="flex items-center gap-2">
          {isLive ? (
            <>
              <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                LIVE अपडेट्स
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-red-900">
                पल-पल की जानकारी
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5 bg-slate-800 text-white text-xs font-black px-2.5 py-1 rounded">
                मुख्य अपडेट्स
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-slate-700">
                प्रमुख जानकारी
              </span>
            </>
          )}
        </div>
        <span className="text-xs font-bold text-slate-500">
          कुल अपडेट: {sortedUpdates.length}
        </span>
      </div>

      <div
        className={`relative pl-5 border-l-2 space-y-5 ${
          isLive ? "border-red-600" : "border-slate-400"
        }`}
      >
        {sortedUpdates.map((upd, index) => {
          const dateObj = new Date(upd.timestamp);

          const timeOnly = new Intl.DateTimeFormat("hi-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }).format(dateObj);

          const dateOnly = new Intl.DateTimeFormat("hi-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }).format(dateObj);

          return (
            <div key={upd._id || index} className="relative">
              <span
                className={`absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-white ${
                  index === 0 && isLive
                    ? "bg-red-600 ring-4 ring-red-200"
                    : "bg-slate-400"
                }`}
              />
              <div className="flex flex-wrap items-center gap-1.5 text-xs mb-1">
                <Clock
                  className={`w-3.5 h-3.5 ${
                    isLive ? "text-red-700" : "text-slate-600"
                  }`}
                />
                <span
                  className={`font-extrabold ${
                    isLive ? "text-red-700" : "text-slate-700"
                  }`}
                >
                  {timeOnly}
                </span>
                <span className="text-slate-300">•</span>
                <span className="font-semibold text-slate-400">
                  {dateOnly}
                </span>
                {index === 0 && isLive && (
                  <span className="bg-red-100 text-red-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    नवीनतम
                  </span>
                )}
              </div>
              <p
                className={`text-slate-900 text-[15.5px] sm:text-[17px] font-semibold leading-relaxed bg-white p-3.5 rounded-lg border shadow-2xs ${
                  isLive ? "border-red-100" : "border-slate-200"
                }`}
              >
                {renderFormattedInline(upd.text)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SingleArticleBlock({ article, isFirst = false, onVisible }) {
  const containerRef = useRef(null);
  const theme = getCategoryTheme(article.category);
  const optimizedHeroImg = optimizeCloudinaryUrl(article.featuredImage);
  const liveNow = isLiveActive(article);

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

  // Automatic Credit-Link when user copies 50+ characters from this article
  const handleCopyWithCredit = (e) => {
    try {
      const selection = window.getSelection();
      const selectedText = selection ? selection.toString().trim() : "";
      if (selectedText.length < 50 || !e.clipboardData) return;

      const baseUrl =
        typeof window !== "undefined"
          ? window.location.origin
          : "https://sachkiraah.in";
      const articleUrl = `${baseUrl}/news/${article.slug}`;
      const creditText = `${selectedText}\n\nपूरी खबर पढ़ें सच की राह पर:\n${articleUrl}`;

      e.preventDefault();
      e.clipboardData.setData("text/plain", creditText);
    } catch {
      // Fallback to default browser copy if clipboardData is restricted
    }
  };

  const formattedDate = new Intl.DateTimeFormat("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(article.createdAt));

  return (
    <section
      ref={containerRef}
      onCopy={handleCopyWithCredit}
      className={!isFirst ? "mt-12 pt-8 border-t-4 border-red-700" : ""}
    >
      {!isFirst && (
        <div className="mb-4 inline-flex items-center gap-2 bg-red-700 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-xs">
          <span>अगली बड़ी खबर</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      )}

      <div
        className={`bg-white rounded-xl border border-stone-200 ${theme.borderTop} p-4 sm:p-8 shadow-xs`}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {liveNow && (
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-black px-3 py-1 rounded shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <Radio className="w-3.5 h-3.5" />
              LIVE कवरेज
            </span>
          )}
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

        <h1 className="text-[22px] sm:text-[34px] font-black text-slate-900 leading-snug">
          <span className={theme.text}>{formatCleanTitle(article.title)}: </span>
          <span>{article.summary}</span>
        </h1>

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-[13px] text-slate-500">
            <span className="inline-flex items-center gap-1 font-bold text-slate-800">
              <User className={`w-3.5 h-3.5 ${theme.text}`} />
              {article.author || "सच की राह ब्यूरो"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
          </div>

          <ShareButtons title={article.title} slug={article.slug} />
        </div>

        {article.featuredVideo ? (
          <figure className="mt-6 rounded-xl overflow-hidden bg-black border border-slate-200">
            <video
              src={article.featuredVideo}
              poster={optimizedHeroImg || undefined}
              controls
              playsInline
              preload="metadata"
              className="w-full max-h-[540px] bg-black"
            />
            {article.imageCaption && (
              <figcaption className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 bg-stone-50 border-t border-stone-200">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        ) : article.featuredImage ? (
          <figure className="mt-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
            <div className="relative flex items-center justify-center overflow-hidden">
              <img
                src={optimizedHeroImg}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-xl opacity-45 scale-110"
              />
              <img
                src={optimizedHeroImg}
                alt={article.title}
                className="relative z-10 w-full max-h-[560px] object-contain"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 bg-stone-50 border-t border-stone-200">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        ) : null}

        {(liveNow || (article.liveUpdates && article.liveUpdates.length > 0)) && (
          <LiveTimelineSection updates={article.liveUpdates} isLive={liveNow} />
        )}

        <RichArticleBody
          content={article.content}
          adSlotId={process.env.NEXT_PUBLIC_ADSENSE_IN_ARTICLE_SLOT}
        />

        {/* Clean Bottom Share Bar (No clutter tags) */}
        <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-extrabold text-slate-700">
            इस खबर को शेयर करें:
          </span>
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
    <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 mb-4 flex-wrap">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden xl:block xl:col-span-2 sticky top-28">
          <AdSlot
            slotId={process.env.NEXT_PUBLIC_ADSENSE_LEFT_SLOT}
            format="vertical"
            style={{ display: "inline-block", width: "160px", height: "600px" }}
          />
        </aside>

        <div className="lg:col-span-8 xl:col-span-7">
          {loadedArticles.map((art, index) => (
            <SingleArticleBlock
              key={art._id}
              article={art}
              isFirst={index === 0}
              onVisible={handleArticleVisible}
            />
          ))}

          <div ref={sentinelRef} className="h-8" />

          {trendingArticles.length > 0 && (
            <section className="mt-10 bg-white rounded-xl border border-stone-200 p-4 sm:p-6 shadow-xs">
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
                            <span className={t.text}>
                              {formatCleanTitle(item.title)}:{" "}
                            </span>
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
                        className="w-28 sm:w-36 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-stone-200"
                      >
                        {item.featuredImage ? (
                          <img
                            src={optimizeCloudinaryUrl(item.featuredImage)}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-red-950 flex items-center justify-center p-2 text-center">
                            <span className="text-amber-400 font-black text-xs">
                              सच की राह
                            </span>
                          </div>
                        )}
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>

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
                          <h3 className="text-[15px] font-extrabold text-slate-900 leading-snug line-clamp-2 mt-0.5">
                            <span className={t.text}>
                              {formatCleanTitle(item.title)}:{" "}
                            </span>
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

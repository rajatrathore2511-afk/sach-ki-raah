import Link from "next/link";
import { MapPin, Clock, Video } from "lucide-react";
import ShareButtons from "./ShareButtons";
import { getCategoryTheme, isLiveActive } from "@/lib/categoryTheme";
import { optimizeCloudinaryUrl } from "@/lib/optimizeImage";

export default function NewsCard({ article }) {
  const theme = getCategoryTheme(article.category);
  const cleanTitle = (article.title || "").replace(/[:：\s]+$/, "");
  const liveNow = isLiveActive(article);

  const formattedDate = new Intl.DateTimeFormat("hi-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(article.createdAt || Date.now()));

  return (
    <article
      className={`group bg-white rounded-xl border border-stone-200 ${theme.borderTop} overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between`}
    >
      <div>
        <Link
          href={`/news/${article.slug}`}
          className="block relative aspect-video overflow-hidden bg-slate-900"
        >
          {article.featuredImage ? (
            <img
              src={optimizeCloudinaryUrl(article.featuredImage, 600)}
              alt={cleanTitle}
              loading="lazy"
              width={600}
              height={338}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex flex-col items-center justify-center p-4 text-center">
              <span className="text-amber-400 font-black text-lg sm:text-xl tracking-wide">
                सच की राह
              </span>
              <span className="text-stone-300 text-xs font-semibold mt-1">
                {article.city || theme.label} • ताज़ा समाचार
              </span>
            </div>
          )}

          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            {liveNow && (
              <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[11px] font-black px-2 py-0.5 rounded shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                LIVE
              </span>
            )}
            <span
              className={`${theme.badgeBg} text-white text-xs font-extrabold px-2.5 py-0.5 rounded shadow`}
            >
              {theme.label}
            </span>
          </div>

          {article.featuredVideo && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-black/80 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
              <Video className="w-3.5 h-3.5 text-red-400" />
              <span>वीडियो</span>
            </span>
          )}
        </Link>

        <div className="p-4 sm:p-5">
          {article.city && (
            <div className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800 bg-indigo-50 px-2.5 py-0.5 rounded mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>{article.city}</span>
            </div>
          )}

          <Link href={`/news/${article.slug}`} className="block">
            <h3 className="text-[18px] sm:text-[20px] font-extrabold leading-snug line-clamp-3">
              <span className={theme.text}>{cleanTitle}: </span>
              <span className="text-slate-900 font-bold">
                {article.summary}
              </span>
            </h3>
          </Link>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-2 bg-stone-50/70">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          <span>{formattedDate}</span>
        </div>

        <ShareButtons title={cleanTitle} slug={article.slug} compact />
      </div>
    </article>
  );
}

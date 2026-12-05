import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import ShareButtons from "./ShareButtons";
import { getCategoryTheme } from "@/lib/categoryTheme";

export default function NewsCard({ article }) {
  const theme = getCategoryTheme(article.category);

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
          className="block relative aspect-video overflow-hidden bg-slate-100"
        >
          <img
            src={article.featuredImage}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span
            className={`absolute top-3 left-3 ${theme.badgeBg} text-white text-xs font-extrabold px-2.5 py-0.5 rounded shadow`}
          >
            {theme.label}
          </span>
        </Link>

        <div className="p-4 sm:p-5">
          {article.city && (
            <div className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800 bg-indigo-50 px-2.5 py-0.5 rounded mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>{article.city}</span>
            </div>
          )}

          {/* Dainik Bhaskar Style: Colored Title + Black Summary */}
          <Link href={`/news/${article.slug}`} className="block">
            <h3 className="text-[17px] sm:text-[19px] font-extrabold leading-snug line-clamp-3">
              <span className={theme.text}>{article.title}: </span>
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

        <ShareButtons title={article.title} slug={article.slug} compact />
      </div>
    </article>
  );
}
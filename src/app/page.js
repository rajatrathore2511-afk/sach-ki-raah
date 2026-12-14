import Link from "next/link";
import { MapPin, Clock, Sparkles, Newspaper, TrendingUp } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import NewsCard from "@/components/NewsCard";
import ShareButtons from "@/components/ShareButtons";
import { getCategoryTheme } from "@/lib/categoryTheme";

export const revalidate = 60;

function optimizeCloudinaryUrl(url = "") {
  if (url && url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/f_auto,q_auto,w_800/");
  }
  return url;
}

function getISTDateRange(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || "")) return null;
  const start = new Date(`${dateStr}T00:00:00.000+05:30`);
  const end = new Date(`${dateStr}T23:59:59.999+05:30`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  return { $gte: start,$lte: end };
}

function BhaskarHeadline({ title, colorClass }) {
  const cleanTitle = (title || "").replace(/[:：\s]+$/, "");
  const colonIndex = cleanTitle.indexOf(":");
  if (colonIndex > 0 && colonIndex < cleanTitle.length - 1) {
    const kicker = cleanTitle.slice(0, colonIndex + 1);
    const rest = cleanTitle.slice(colonIndex + 1);
    return (
      <>
        <span className={colorClass}>{kicker}</span>
        <span>{rest}</span>
      </>
    );
  }

  const words = cleanTitle.split(" ");
  if (words.length > 4) {
    const kicker = words.slice(0, 3).join(" ");
    const rest = " " + words.slice(3).join(" ");
    return (
      <>
        <span className={colorClass}>{kicker}</span>
        <span>{rest}</span>
      </>
    );
  }

  return <span className={colorClass}>{cleanTitle}</span>;
}

export default async function HomePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const category = resolvedParams?.category || "all";
  const city = resolvedParams?.city || "";
  const search = resolvedParams?.search || "";
  const date = resolvedParams?.date || "";

  await connectDB();

  // Exclude drafts and trash from public homepage
  const query = { status: { $nin: ["draft", "trash"] } };
  if (category && category !== "all") {
    query.category = category;
  }
  if (city) {
    query.city = { $regex: new RegExp(city.trim(), "i") };
  }
  if (date) {
    const range = getISTDateRange(date);
    if (range) {
      query.createdAt = range;
    }
  }
  if (search) {
    const trimmed = search.trim();
    const dmyMatch = trimmed.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dmyMatch && !query.createdAt) {
      const [, dd, mm, yyyy] = dmyMatch;
      const isoDate = `${yyyy}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
      const range = getISTDateRange(isoDate);
      if (range) {
        query.createdAt = range;
      }
    } else {
      const escapedSearch = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escapedSearch, "i");
      query.$or = [
        { title: regex },
        { summary: regex },
        { city: regex },
        { tags: regex },
        { content: regex },
      ];
    }
  }

  const [rawArticles, rawCities] = await Promise.all([
    Article.find(query)
      .sort({ createdAt: -1 })
      .limit(30)
      .select(
        "title slug summary category city featuredImage featuredVideo author isBreaking breakingExpiresAt isFeatured isLive liveExpiresAt createdAt updatedAt"
      )
      .lean(),
    Article.distinct("city", {
      status: { $nin: ["draft", "trash"] },
      city: { $exists: true,$ne: "" },
    }),
  ]);

  // Strict newest-first order so latest date news always stays at the top
  const articles = JSON.parse(JSON.stringify(rawArticles));

  const availableCities = Array.from(
    new Set(
      rawCities
        .flatMap((c) => (c || "").split(","))
        .map((c) => c.trim())
        .filter(Boolean)
    )
  );

  const isDefaultHome = category === "all" && !city && !search && !date;
  const leadArticle = isDefaultHome && articles.length > 0 ? articles[0] : null;
  const leftColumnArticles = isDefaultHome ? articles.slice(1, 4) : [];
  const rightTrendingArticles = isDefaultHome ? articles.slice(0, 6) : [];
  const remainingArticles = isDefaultHome ? articles.slice(4) : articles;

  const activeTheme = getCategoryTheme(category);

  const formattedFilterDate = date
    ? new Intl.DateTimeFormat("hi-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(`${date}T12:00:00+05:30`))
    : "";

  return (
    <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Dynamic Local City Quick-Filter Strip */}
      {(category === "all" || category === "local") &&
        availableCities.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3.5 shadow-2xs flex items-center gap-2 overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg shrink-0">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>अपना शहर:</span>
            </div>

            <Link
              href="/?category=local"
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold border transition shrink-0 ${
                category === "local" && !city
                  ? "bg-indigo-700 text-white border-indigo-700"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-600"
              }`}
            >
              सभी शहर
            </Link>

            {availableCities.map((cityName) => {
              const isActive = city === cityName;
              return (
                <Link
                  key={cityName}
                  href={`/?category=local&city=${encodeURIComponent(cityName)}`}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold border transition shrink-0 ${
                    isActive
                      ? "bg-indigo-700 text-white border-indigo-700"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-600"
                  }`}
                >
                  {cityName}
                </Link>
              );
            })}
          </section>
        )}

      {/* Filtered / Category / Date Header Banner */}
      {!isDefaultHome && (
        <div
          className={`bg-white border border-slate-200 ${activeTheme.borderLeft} rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2 shadow-2xs`}
        >
          <h1 className={`text-xl sm:text-3xl font-black ${activeTheme.text}`}>
            {date
              ? `तारीख: ${formattedFilterDate} की खबरें`
              : search
              ? `"${search}" के लिए खोज परिणाम`
              : city
              ? `${city} की ताज़ा खबरें`
              : `${activeTheme.label} — प्रमुख समाचार`}
          </h1>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-slate-700 hover:text-red-700 bg-slate-100 px-3.5 py-2 rounded-lg transition"
          >
            ← मुख्य पृष्ठ पर जाएं
          </Link>
        </div>
      )}

      {/* Dainik Bhaskar Style Newspaper Grid */}
      {leadArticle && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          {leftColumnArticles.length > 0 && (
            <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 border-b-2 border-red-700 pb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-700"></span>
                  <h2 className="text-base font-black text-red-700 tracking-wide">
                    बड़ी खबरें
                  </h2>
                </div>

                <div className="divide-y divide-slate-100 space-y-4">
                  {leftColumnArticles.map((item) => {
                    const itemTheme = getCategoryTheme(item.category);
                    const isItemLive =
                      item.isLive &&
                      (!item.liveExpiresAt ||
                        new Date(item.liveExpiresAt).getTime() > Date.now());
                    return (
                      <article key={item._id} className="pt-4 first:pt-0">
                        <Link
                          href={`/news/${item.slug}`}
                          className="block relative aspect-video rounded-lg overflow-hidden bg-slate-900 mb-2.5"
                        >
                          {item.featuredImage ? (
                            <img
                              src={optimizeCloudinaryUrl(item.featuredImage)}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex flex-col items-center justify-center p-3 text-center">
                              <span className="text-amber-400 font-black text-sm tracking-wide">
                                सच की राह
                              </span>
                              <span className="text-stone-300 text-[11px] font-semibold mt-0.5">
                                {item.city || itemTheme.label}
                              </span>
                            </div>
                          )}
                          {isItemLive && (
                            <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                              LIVE
                            </span>
                          )}
                        </Link>
                        <span
                          className={`text-xs font-extrabold ${itemTheme.text}`}
                        >
                          {item.city || itemTheme.label}
                        </span>
                        <Link href={`/news/${item.slug}`}>
                          <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2 mt-1">
                            <BhaskarHeadline
                              title={item.title}
                              colorClass={itemTheme.text}
                            />
                          </h3>
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Center Lead Story */}
          <div
            className={`${
              leftColumnArticles.length > 0 ? "lg:col-span-6" : "lg:col-span-8"
            } order-1 lg:order-2`}
          >
            {(() => {
              const leadTheme = getCategoryTheme(leadArticle.category);
              const isLeadLive =
                leadArticle.isLive &&
                (!leadArticle.liveExpiresAt ||
                  new Date(leadArticle.liveExpiresAt).getTime() > Date.now());
              return (
                <article
                  className={`bg-white rounded-xl border border-slate-200 ${leadTheme.borderTop} overflow-hidden shadow-sm`}
                >
                  <Link
                    href={`/news/${leadArticle.slug}`}
                    className="block relative aspect-video overflow-hidden bg-slate-900"
                  >
                    {leadArticle.featuredImage ? (
                      <img
                        src={optimizeCloudinaryUrl(leadArticle.featuredImage)}
                        alt={leadArticle.title}
                        fetchPriority="high"
                        loading="eager"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-amber-400 font-black text-2xl sm:text-3xl tracking-wide">
                          सच की राह
                        </span>
                        <span className="text-stone-300 text-xs sm:text-sm font-semibold mt-1.5">
                          {leadArticle.city || leadTheme.label} • ताज़ा समाचार
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      {isLeadLive && (
                        <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs sm:text-sm font-black px-3 py-1 rounded shadow">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                          LIVE
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1.5 ${leadTheme.badgeBg} text-white text-xs sm:text-sm font-extrabold px-3 py-1 rounded shadow`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        प्रमुख खबर • {leadTheme.label}
                      </span>
                    </div>
                  </Link>

                  <div className="p-4 sm:p-6">
                    {leadArticle.city && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-800 bg-indigo-50 px-2.5 py-0.5 rounded mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        {leadArticle.city}
                      </span>
                    )}

                    <Link href={`/news/${leadArticle.slug}`}>
                      <h1 className="text-xl sm:text-[30px] font-black text-slate-900 leading-snug">
                        <BhaskarHeadline
                          title={leadArticle.title}
                          colorClass={leadTheme.text}
                        />
                      </h1>
                    </Link>

                    <p className="mt-2.5 text-slate-600 text-[15px] sm:text-lg leading-relaxed line-clamp-3">
                      {leadArticle.summary}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-semibold text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {leadArticle.author || "सच की राह ब्यूरो"}
                      </span>
                      <ShareButtons
                        title={leadArticle.title}
                        slug={leadArticle.slug}
                        compact
                      />
                    </div>
                  </div>
                </article>
              );
            })()}
          </div>

          {/* Right Column: Top Bulletins */}
          <div
            className={`${
              leftColumnArticles.length > 0 ? "lg:col-span-3" : "lg:col-span-4"
            } order-3`}
          >
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2.5">
                <TrendingUp className="w-4 h-4 text-red-700" />
                <h2 className="text-base font-black text-slate-900 tracking-wide">
                  टॉप बुलेटिन
                </h2>
              </div>

              <div className="divide-y divide-slate-100">
                {rightTrendingArticles.map((item, idx) => {
                  const t = getCategoryTheme(item.category);
                  return (
                    <div
                      key={item._id}
                      className="py-3.5 first:pt-1.5 last:pb-1 flex gap-3"
                    >
                      <span className="text-xl font-black text-slate-300 leading-none">
                        {idx + 1}
                      </span>
                      <div>
                        <span
                          className={`text-xs font-extrabold uppercase ${t.text}`}
                        >
                          {t.label}
                        </span>
                        <Link href={`/news/${item.slug}`}>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug line-clamp-2 mt-0.5">
                            <BhaskarHeadline
                              title={item.title}
                              colorClass={t.text}
                            />
                          </h3>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main News Feed Grid */}
      {remainingArticles.length > 0 ? (
        <section className="space-y-4">
          {isDefaultHome && (
            <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2.5">
              <span className="w-2 h-6 bg-red-700 rounded-xs"></span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                अन्य ताज़ा खबरें
              </h2>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {remainingArticles.map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        </section>
      ) : (
        articles.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <Newspaper className="w-12 h-12 text-slate-300 mx-auto" />
            <h2 className="text-lg font-bold text-slate-800">
              अभी इस श्रेणी में कोई खबर उपलब्ध नहीं है
            </h2>
          </div>
        )
      )}
    </div>
  );
}

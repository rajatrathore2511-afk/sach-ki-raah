import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in";

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
    "/terms",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "hourly" : "monthly",
    priority: route === "" ? 1.0 : 0.6,
  }));

  try {
    await connectDB();
    // Only include published articles in Google sitemap (never drafts)
    const articles = await Article.find({ status: { $ne: "draft" } })
      .sort({ createdAt: -1 })
      .select("slug updatedAt createdAt")
      .lean();

    const articleRoutes = articles.map((article) => ({
      url: `${siteUrl}/news/${encodeURIComponent(article.slug)}`,
      lastModified: article.updatedAt || article.createdAt || new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    }));

    return [...staticRoutes, ...articleRoutes];
  } catch (error) {
    return staticRoutes;
  }
}

import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import InfiniteArticleReader from "@/components/InfiniteArticleReader";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug);

  await connectDB();
  const article = await Article.findOne({
    slug: decodedSlug,
    status: { $ne: "trash" },
  }).lean();

  if (!article) {
    return { title: "खबर नहीं मिली" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in";
  const url = `${siteUrl}/news/${encodeURIComponent(article.slug)}`;
  const shareImage = article.featuredImage || `${siteUrl}/logo.png`;

  return {
    title: article.title,
    description: article.summary,
    keywords: article.tags?.length
      ? article.tags
      : [article.category, article.city, "सच की राह"],
    alternates: { canonical: url },
    robots:
      article.status === "draft" || article.status === "trash"
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      title: article.title,
      description: article.summary,
      url,
      type: "article",
      publishedTime: article.createdAt,
      modifiedTime: article.updatedAt,
      authors: [article.author || "सच की राह ब्यूरो"],
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 675,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [shareImage],
    },
  };
}

export default async function SingleArticlePage({ params }) {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug);

  await connectDB();

  const rawArticle = await Article.findOneAndUpdate(
    { slug: decodedSlug, status: { $ne: "trash" } },
    { $inc: { views: 1 } },
    { returnDocument: "after" }
  ).lean();

  if (!rawArticle) {
    notFound();
  }

  const article = JSON.parse(JSON.stringify(rawArticle));

  const rawNextStories = await Article.find({
    _id: { $ne: article._id },
    status: { $nin: ["draft", "trash"] },
  })
    .sort({ createdAt: -1 })
    .limit(4)
    .lean();

  const nextArticlesQueue = JSON.parse(JSON.stringify(rawNextStories));

  const rawTrending = await Article.find({
    _id: { $ne: article._id },
    status: { $nin: ["draft", "trash"] },
  })
    .sort({ views: -1, createdAt: -1 })
    .limit(6)
    .lean();

  const trendingArticles = JSON.parse(JSON.stringify(rawTrending));

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in";
  const articleUrl = `${siteUrl}/news/${encodeURIComponent(article.slug)}`;
  const shareImage = article.featuredImage || `${siteUrl}/logo.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    headline: article.title,
    description: article.summary,
    image: [shareImage],
    datePublished: article.createdAt,
    dateModified: article.updatedAt || article.createdAt,
    author: { "@type": "Person", name: article.author || "सच की राह ब्यूरो" },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "सच की राह",
      logo: { "@type": "ImageObject", url: `${siteUrl}/icon.png` },
    },
    inLanguage: "hi-IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InfiniteArticleReader
        initialArticle={article}
        nextArticlesQueue={nextArticlesQueue}
        trendingArticles={trendingArticles}
      />
    </>
  );
}

export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/rajat", "/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

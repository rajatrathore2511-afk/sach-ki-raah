import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";

const devanagariFont = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  other: {
    "google-adsense-account": "ca-pub-1991954220892008",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/icon.png"],
    apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default:
      "सच की राह (Sach Ki Raah) | निष्पक्ष हिंदी समाचार, देश, प्रदेश और सरकारी योजनाएं",
    template: "%s | सच की राह",
  },
  description:
    "सच की राह (sachkiraah.in) पर पढ़ें देश, मध्य प्रदेश, अपना शहर, शिक्षा व भर्ती, सरकारी योजनाओं और टेक्नोलॉजी की सबसे तेज़ और विश्वसनीय हिंदी खबरें।",
  keywords: [
    "Hindi News",
    "Sach Ki Raah",
    "सच की राह",
    "MP News",
    "Mandsaur News",
    "Bhanpura News",
    "MP Police Constable Exam",
    "Sarkari Yojana Hindi",
    "Breaking News Hindi",
  ],
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "सच की राह (Sach Ki Raah)",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "सच की राह (Sach Ki Raah)",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
};

export const revalidate = 60;

async function getHeaderData() {
  try {
    await connectDB();
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const breaking = await Article.find({
      status: { $ne: "draft" },
      isBreaking: true,
      $or: [
        { breakingExpiresAt: { $gt: now } },
        { breakingExpiresAt: null, createdAt: { $gte: twentyFourHoursAgo } },
      ],
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title slug")
      .lean();

    const activeCategories = await Article.distinct("category", {
      status: { $ne: "draft" },
    });

    return {
      breakingHeadlines: JSON.parse(JSON.stringify(breaking)),
      activeCategories,
    };
  } catch (error) {
    return { breakingHeadlines: [], activeCategories: null };
  }
}

export default async function RootLayout({ children }) {
  const { breakingHeadlines, activeCategories } = await getHeaderData();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "सच की राह (Sach Ki Raah)",
    alternateName: "Sach Ki Raah",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.png`,
      width: 512,
      height: 512,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhanpura, Mandsaur",
      addressRegion: "Madhya Pradesh",
      postalCode: "458775",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="hi">
      <body
        className={`${devanagariFont.className} bg-[#F6F3EC] text-slate-900 antialiased flex flex-col min-h-screen`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1991954220892008"
          crossOrigin="anonymous"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W2G75XW2"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <Navbar
          breakingHeadlines={breakingHeadlines}
          activeCategories={activeCategories}
        />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

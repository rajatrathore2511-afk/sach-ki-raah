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

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sachkiraah.in"),
  other: {
    "google-adsense-account": "ca-pub-1991954220892008",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/icon.png"],
    apple: [{ url: "/icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "सच की राह (Sach Ki Raah) | निष्पक्ष हिंदी समाचार, देश, प्रदेश और सरकारी योजनाएं",
    template: "%s | सच की राह",
  },
  description:
    "सच की राह (sachkiraah.in) पर पढ़ें देश, मध्य प्रदेश, अपना शहर, सरकारी योजनाओं और टेक्नोलॉजी की सबसे तेज़ और विश्वसनीय हिंदी खबरें।",
  keywords: [
    "Hindi News",
    "Sach Ki Raah",
    "सच की राह",
    "MP News",
    "Mandsaur News",
    "Bhanpura News",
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
        width: 512,
        height: 512,
        alt: "सच की राह (Sach Ki Raah)",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large", // Required for Google Discover eligibility
  },
};

// Cache breaking news for 60 seconds for faster page loads
export const revalidate = 60;

async function getBreakingHeadlines() {
  try {
    await connectDB();
    const breaking = await Article.find({ isBreaking: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title slug")
      .lean();
    return JSON.parse(JSON.stringify(breaking));
  } catch (error) {
    return [];
  }
}

export default async function RootLayout({ children }) {
  const breakingHeadlines = await getBreakingHeadlines();

  return (
    <html lang="hi">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1991954220892008"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body
        className={`${devanagariFont.className} bg-[#F6F3EC] text-slate-900 antialiased flex flex-col min-h-screen`}
      >
        <Navbar breakingHeadlines={breakingHeadlines} />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

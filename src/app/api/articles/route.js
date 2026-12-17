import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import { verifyAdminRequest } from "@/lib/auth";

function createSlug(title, tagsArray = []) {
  // Sirf asli English words aur numbers nikalein, aage-peeche ke dashes hata dein
  const englishFromTitle = (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");

  // Check karein ki title mein kam se kam 3 English letters (a-z) hain ya nahi
  const titleHasRealWords = (englishFromTitle.match(/[a-z]/g) || []).length >= 3;

  const englishFromTags = Array.isArray(tagsArray)
    ? tagsArray
        .join(" ")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 5)
        .join("-")
        .replace(/^-+|-+$/g, "")
    : "";

  const baseSlug = titleHasRealWords
    ? englishFromTitle.slice(0, 60).replace(/-+$/g, "")
    : englishFromTags.length >= 3
    ? englishFromTags.slice(0, 60).replace(/-+$/g, "")
    : "news";

  const uniqueSuffix = Date.now().toString(36).slice(-5);
  return `${baseSlug}-${uniqueSuffix}`;
}

export async function POST(request) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await request.json();

    const tagsArray =
      typeof body.tags === "string"
        ? body.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : Array.isArray(body.tags)
        ? body.tags
        : [];

    const now = new Date();
    const isBreaking = Boolean(body.isBreaking);
    const breakingExpiresAt = isBreaking
      ? new Date(now.getTime() + 24 * 60 * 60 * 1000)
      : null;

    const isLive = Boolean(body.isLive);
    const liveHours =
      Number(body.liveDurationHours) > 0 ? Number(body.liveDurationHours) : 6;
    const liveExpiresAt = isLive
      ? new Date(now.getTime() + liveHours * 60 * 60 * 1000)
      : null;

    const liveUpdates = Array.isArray(body.liveUpdates)
      ? body.liveUpdates
          .filter((u) => u && typeof u.text === "string" && u.text.trim())
          .map((u) => ({
            text: u.text.trim(),
            timestamp: u.timestamp ? new Date(u.timestamp) : now,
          }))
      : [];

    const article = await Article.create({
      title: body.title,
      slug: createSlug(body.title, tagsArray),
      summary: body.summary?.slice(0, 320),
      content: body.content,
      category: body.category || "national",
      status: body.status === "draft" ? "draft" : "published",
      city: body.city || "",
      featuredImage: body.featuredImage || "",
      featuredVideo: body.featuredVideo || "",
      imageCaption: body.imageCaption || "",
      author: body.author || "सच की राह ब्यूरो",
      tags: tagsArray,
      isBreaking,
      breakingExpiresAt,
      isFeatured: Boolean(body.isFeatured),
      isLive,
      liveExpiresAt,
      liveUpdates,
    });

    return NextResponse.json({
      success: true,
      article: JSON.parse(JSON.stringify(article)),
    });
  } catch (error) {
    console.error("Article Publish Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "खबर सेव नहीं हो सकी",
      },
      { status: 500 }
    );
  }
}
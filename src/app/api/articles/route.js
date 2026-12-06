import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import { verifyAdminRequest } from "@/lib/auth";

function createSlug(title) {
  const asciiSlug = (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const uniqueSuffix = Date.now().toString(36);
  return asciiSlug ? `${asciiSlug}-${uniqueSuffix}` : `news-${uniqueSuffix}`;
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

    const article = await Article.create({
      title: body.title,
      slug: createSlug(body.title),
      summary: body.summary?.slice(0, 320),
      content: body.content,
      category: body.category || "national",
      city: body.city || "",
      featuredImage: body.featuredImage || "",
      featuredVideo: body.featuredVideo || "",
      imageCaption: body.imageCaption || "",
      author: body.author || "सच की राह ब्यूरो",
      tags: tagsArray,
      isBreaking: Boolean(body.isBreaking),
      isFeatured: Boolean(body.isFeatured),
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
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import { verifyAdminRequest } from "@/lib/auth";

export async function PUT(request, { params }) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);
    const body = await request.json();

    const now = new Date();
    const updateData = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.summary !== undefined) updateData.summary = body.summary.slice(0, 320);
    if (body.content !== undefined) updateData.content = body.content;
    if (body.category !== undefined) updateData.category = body.category;

    if (body.status !== undefined) {
      if (body.status === "trash") {
        updateData.status = "trash";
        updateData.deletedAt = now;
        updateData.isBreaking = false;
        updateData.isLive = false;
      } else if (body.status === "draft") {
        updateData.status = "draft";
        updateData.deletedAt = null;
      } else {
        updateData.status = "published";
        updateData.deletedAt = null;
      }
    }

    if (body.city !== undefined) updateData.city = body.city;
    if (body.featuredImage !== undefined) updateData.featuredImage = body.featuredImage;
    if (body.featuredVideo !== undefined) updateData.featuredVideo = body.featuredVideo;
    if (body.imageCaption !== undefined) updateData.imageCaption = body.imageCaption;
    if (body.author !== undefined) updateData.author = body.author;
    if (body.isFeatured !== undefined) updateData.isFeatured = Boolean(body.isFeatured);

    if (body.isBreaking !== undefined) {
      const breakingFlag = Boolean(body.isBreaking);
      updateData.isBreaking = breakingFlag;
      updateData.breakingExpiresAt = breakingFlag
        ? new Date(now.getTime() + 24 * 60 * 60 * 1000)
        : null;
    }

    if (body.isLive !== undefined) {
      const liveFlag = Boolean(body.isLive);
      const liveHours = Number(body.liveDurationHours) > 0 ? Number(body.liveDurationHours) : 6;
      updateData.isLive = liveFlag;
      updateData.liveExpiresAt = liveFlag
        ? new Date(now.getTime() + liveHours * 60 * 60 * 1000)
        : null;
    }

    if (body.liveUpdates !== undefined && Array.isArray(body.liveUpdates)) {
      updateData.liveUpdates = body.liveUpdates
        .filter((u) => u && typeof u.text === "string" && u.text.trim())
        .map((u) => ({
          text: u.text.trim(),
          timestamp: u.timestamp ? new Date(u.timestamp) : now,
        }));
    }

    if (body.tags !== undefined) {
      updateData.tags =
        typeof body.tags === "string"
          ? body.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : Array.isArray(body.tags)
          ? body.tags
          : [];
    }

    const updated = await Article.findOneAndUpdate(
      { slug: decodedSlug },
      { $set: updateData },
      { returnDocument: "after", runValidators: true }
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "खबर नहीं मिली" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      article: JSON.parse(JSON.stringify(updated)),
    });
  } catch (error) {
    console.error("Article Update Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "खबर अपडेट करने में त्रुटि हुई",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const admin = await verifyAdminRequest();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);

    const deleted = await Article.findOneAndDelete({ slug: decodedSlug });
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "खबर नहीं मिली" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "खबर स्थायी रूप से हटा दी गई",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "खबर हटाने में त्रुटि हुई" },
      { status: 500 }
    );
  }
}

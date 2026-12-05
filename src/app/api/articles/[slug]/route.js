import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import { verifyAdminRequest } from "@/lib/auth";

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
      message: "खबर सफलतापूर्वक हटा दी गई",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "खबर हटाने में त्रुटि हुई" },
      { status: 500 }
    );
  }
}
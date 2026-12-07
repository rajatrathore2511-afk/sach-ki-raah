import { verifyAdminRequest } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Article from "@/models/Article";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import AdminLoginForm from "./AdminLoginForm";

export const metadata = {
  title: "Admin Panel | सच की राह",
  robots: { index: false, follow: false }, // Prevent Google from indexing /admin
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await verifyAdminRequest();

  if (!admin) {
    return <AdminLoginForm />;
  }

  await connectDB();
  const rawArticles = await Article.find({})
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  const articles = JSON.parse(JSON.stringify(rawArticles));

  return <AdminDashboardClient initialArticles={articles} />;
}
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Upload,
  Send,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  ImagePlus,
  Link2,
} from "lucide-react";

const CATEGORIES = [
  { value: "national", label: "देश (National)" },
  { value: "local", label: "अपना शहर (Local)" },
  { value: "yojana", label: "सरकारी योजना (Sarkari Yojana)" },
  { value: "tech", label: "टेक & ऑटो (Tech & Auto)" },
  { value: "business", label: "बिज़नेस (Business)" },
];

export default function AdminDashboardClient({ initialArticles = [] }) {
  const router = useRouter();
  const contentRef = useRef(null);
  const [articles, setArticles] = useState(initialArticles);

  // Form states
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("national");
  const [city, setCity] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [author, setAuthor] = useState("सच की राह ब्यूरो");
  const [tags, setTags] = useState("");
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);

  // UI feedback states
  const [uploading, setUploading] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  /**
   * Helper to insert [IMAGE: url | caption] at current cursor position in content
   */
  const insertImageTagIntoContent = (imageUrl) => {
    const captionInput =
      window.prompt(
        "इस फोटो का कैप्शन या सोर्स लिखें (उदाहरण: सोर्स: पीटीआई / फाइल फोटो):",
        "फाइल फोटो"
      ) || "";

    const imageTag = `\n\n[IMAGE: ${imageUrl.trim()}${
      captionInput.trim() ? ` | ${captionInput.trim()}` : ""
    }]\n\n`;

    const textarea = contentRef.current;
    if (textarea) {
      const start = textarea.selectionStart ?? content.length;
      const end = textarea.selectionEnd ?? content.length;
      const updated = content.slice(0, start) + imageTag + content.slice(end);
      setContent(updated);
    } else {
      setContent((prev) => prev + imageTag);
    }

    setStatusMessage({
      type: "success",
      text: "फोटो खबर के बीच में जोड़ दी गई है!",
    });
  };

  /**
   * Inserts an inline image directly using a Google / Direct Image URL
   */
  const handleInsertInlineImageByUrl = () => {
    const urlInput = window.prompt(
      "Google या किसी भी फोटो का सीधा लिंक (Image URL) पेस्ट करें:"
    );
    if (!urlInput || !urlInput.trim()) return;

    if (!/^https?:\/\//i.test(urlInput.trim())) {
      setStatusMessage({
        type: "error",
        text: "कृपया सही Image URL (https://...) दर्ज करें।",
      });
      return;
    }

    insertImageTagIntoContent(urlInput.trim());
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Image upload failed");
      }

      setFeaturedImage(data.url);
      setStatusMessage({
        type: "success",
        text: "मुख्य फोटो Cloudinary पर अपलोड हो गई!",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "फोटो अपलोड करने में समस्या आई।",
      });
    } finally {
      setUploading(false);
    }
  };

  /**
   * Uploads an in-article photo to Cloudinary and inserts [IMAGE: url | caption]
   */
  const handleInsertInlineImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setInlineUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Inline image upload failed");
      }

      insertImageTagIntoContent(data.url);
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "बीच की फोटो अपलोड करने में समस्या आई।",
      });
    } finally {
      setInlineUploading(false);
      e.target.value = "";
    }
  };

  const handlePublishArticle = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          summary,
          content,
          category,
          city,
          featuredImage,
          imageCaption,
          author,
          tags,
          isBreaking,
          isFeatured,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to publish article");
      }

      setArticles((prev) => [data.article, ...prev]);

      setTitle("");
      setSummary("");
      setContent("");
      setCity("");
      setFeaturedImage("");
      setImageCaption("");
      setTags("");
      setIsBreaking(false);
      setIsFeatured(false);

      setStatusMessage({
        type: "success",
        text: "खबर सफलतापूर्वक प्रकाशित हो गई है!",
      });
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "खबर प्रकाशित करने में त्रुटि हुई।",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteArticle = async (slug, articleTitle) => {
    const confirmed = window.confirm(
      `क्या आप वाकई इस खबर को हटाना चाहते हैं?\n\n"${articleTitle}"`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/articles/${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete article");
      }

      setArticles((prev) => prev.filter((item) => item.slug !== slug));
      setStatusMessage({
        type: "success",
        text: "खबर सफलतापूर्वक हटा दी गई।",
      });
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "खबर हटाने में समस्या आई।",
      });
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.refresh();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            सच की राह — संपादकीय डैशबोर्ड (Admin CMS)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            यहाँ से नई हिंदी खबरें प्रकाशित करें, ब्रेकिंग न्यूज़ सेट करें या पुरानी खबरें प्रबंधित करें।
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition"
        >
          <LogOut className="w-4 h-4" />
          लॉगआउट करें
        </button>
      </div>

      {statusMessage.text && (
        <div
          className={`p-4 rounded-xl border flex items-center gap-2.5 text-sm font-semibold ${
            statusMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={handlePublishArticle}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5"
        >
          <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3">
            नई खबर प्रकाशित करें
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              खबर का शीर्षक (Headline — यह रंगीन हाइलाइट में दिखेगा) *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="उदाहरण: किआ इंडिया की गाड़ियां 2% तक महंगी होंगी"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              संक्षिप्त विवरण (SEO Meta Summary — यह शीर्षक के साथ काले अक्षरों में दिखेगा) *
            </label>
            <textarea
              rows={2}
              required
              maxLength={300}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="उदाहरण: नए दाम 1 जनवरी 2027 से लागू होंगे; 6 महीने में दूसरी बार बढ़ाई कीमतें"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                श्रेणी (Category) *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                शहर का नाम (वैकल्पिक — Local News के लिए)
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="उदाहरण: भानपुरा, मंदसौर, इंदौर"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Featured Image Upload */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              मुख्य फोटो (Featured Image) *
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition">
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                <span>{uploading ? "अपलोड हो रहा है..." : "कंप्यूटर से फोटो चुनें"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>

              <span className="text-xs text-slate-400">या</span>

              <input
                type="url"
                required
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://res.cloudinary.com/..."
                className="flex-1 min-w-[200px] px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
              />
            </div>

            {featuredImage && (
              <div className="relative aspect-video max-h-48 rounded-lg overflow-hidden border border-slate-200">
                <img
                  src={featuredImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <input
              type="text"
              value={imageCaption}
              onChange={(e) => setImageCaption(e.target.value)}
              placeholder="मुख्य फोटो का कैप्शन या सोर्स (वैकल्पिक)"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-red-600 focus:outline-none"
            />
          </div>

          {/* Full News Content + Upload OR Paste Link Inline Image Buttons */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label className="text-xs font-bold text-slate-700">
                खबर का पूरा विवरण (Full Article Content) *
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 cursor-pointer bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold px-3 py-1.5 rounded-lg transition">
                  {inlineUploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ImagePlus className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {inlineUploading ? "अपलोड हो रही है..." : "फोटो अपलोड करें"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleInsertInlineImage}
                    disabled={inlineUploading}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleInsertInlineImageByUrl}
                  className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>लिंक से फोटो जोड़ें</span>
                </button>
              </div>
            </div>

            <textarea
              ref={contentRef}
              rows={9}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="पूरी खबर विस्तार से लिखें। जहाँ बीच में फोटो लगानी हो, वहाँ कर्सर रखकर ऊपर 'फोटो अपलोड करें' या 'लिंक से फोटो जोड़ें' बटन दबाएं..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                रिपोर्टर / ब्यूरो का नाम
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                SEO टैग्स (कॉमा लगाकर लिखें)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="MP News, किसान योजना, मंदसौर"
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isBreaking}
                onChange={(e) => setIsBreaking(e.target.checked)}
                className="w-4 h-4 accent-red-700 rounded"
              />
              <span>ब्रेकिंग न्यूज़ टिकर में दिखाएं</span>
            </label>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 accent-red-700 rounded"
              />
              <span>प्रमुख खबर (Lead Story) बनाएं</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting || uploading || inlineUploading}
            className="w-full inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white font-bold py-3 px-6 rounded-xl shadow transition"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{submitting ? "प्रकाशित हो रहा है..." : "खबर लाइव प्रकाशित करें"}</span>
          </button>
        </form>

        {/* Right 5 Columns: Manage Published Articles */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              प्रकाशित खबरें ({articles.length})
            </h2>
          </div>

          {articles.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 space-y-2">
              <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
              <p>अभी कोई खबर प्रकाशित नहीं हुई है।</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[760px] overflow-y-auto pr-1">
              {articles.map((article) => (
                <div
                  key={article._id}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-red-100 text-red-800">
                        {article.category}
                      </span>
                      {article.isBreaking && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                          BREAKING
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">
                        {article.views || 0} views
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                      {article.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`/news/${article.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="खबर देखें"
                      className="p-2 rounded-lg text-slate-600 hover:bg-slate-200 transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDeleteArticle(article.slug, article.title)}
                      title="खबर हटाएं"
                      className="p-2 rounded-lg text-red-600 hover:bg-red-100 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
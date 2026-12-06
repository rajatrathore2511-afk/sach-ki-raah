"use client";

import { useState, useRef, useMemo } from "react";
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
  Pencil,
  X,
  Video,
  Search,
  Flame,
  Eye,
  Newspaper,
  Save,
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
  const formTopRef = useRef(null);
  const [articles, setArticles] = useState(initialArticles);

  // Edit mode state
  const [editingSlug, setEditingSlug] = useState(null);

  // Form states
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("national");
  const [city, setCity] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [featuredVideo, setFeaturedVideo] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [author, setAuthor] = useState("सच की राह ब्यूरो");
  const [tags, setTags] = useState("");
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);

  // Search & Filter states for Published List
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  // UI feedback states
  const [uploading, setUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);
  const [inlineVideoUploading, setInlineVideoUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  // Quick Stats
  const stats = useMemo(() => {
    const totalViews = articles.reduce((sum, a) => sum + (a.views || 0), 0);
    const breakingCount = articles.filter((a) => a.isBreaking).length;
    return {
      totalNews: articles.length,
      totalViews,
      breakingCount,
    };
  }, [articles]);

  // Filtered articles list
  const filteredArticles = useMemo(() => {
    return articles.filter((art) => {
      const matchesCat =
        filterCategory === "all" || art.category === filterCategory;
      const matchesSearch =
        !searchTerm.trim() ||
        art.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.city?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [articles, filterCategory, searchTerm]);

  const resetForm = () => {
    setEditingSlug(null);
    setTitle("");
    setSummary("");
    setContent("");
    setCategory("national");
    setCity("");
    setFeaturedImage("");
    setFeaturedVideo("");
    setImageCaption("");
    setAuthor("सच की राह ब्यूरो");
    setTags("");
    setIsBreaking(false);
    setIsFeatured(false);
  };

  // Load article into form for editing
  const handleStartEdit = (article) => {
    setEditingSlug(article.slug);
    setTitle(article.title || "");
    setSummary(article.summary || "");
    setContent(article.content || "");
    setCategory(article.category || "national");
    setCity(article.city || "");
    setFeaturedImage(article.featuredImage || "");
    setFeaturedVideo(article.featuredVideo || "");
    setImageCaption(article.imageCaption || "");
    setAuthor(article.author || "सच की राह ब्यूरो");
    setTags(Array.isArray(article.tags) ? article.tags.join(", ") : "");
    setIsBreaking(Boolean(article.isBreaking));
    setIsFeatured(Boolean(article.isFeatured));
    setStatusMessage({
      type: "success",
      text: `संपादन मोड सक्रिय: "${article.title}"`,
    });

    formTopRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const insertTagIntoContent = (tagString, successMsg) => {
    const textarea = contentRef.current;
    if (textarea) {
      const start = textarea.selectionStart ?? content.length;
      const end = textarea.selectionEnd ?? content.length;
      const updated = content.slice(0, start) + tagString + content.slice(end);
      setContent(updated);
    } else {
      setContent((prev) => prev + tagString);
    }
    setStatusMessage({ type: "success", text: successMsg });
  };

  const insertImageTagIntoContent = (imageUrl) => {
    const captionInput =
      window.prompt(
        "इस फोटो का कैप्शन या सोर्स लिखें (उदाहरण: सोर्स: पीटीआई / फाइल फोटो):",
        "फाइल फोटो"
      ) || "";

    const imageTag = `\n\n[IMAGE: ${imageUrl.trim()}${
      captionInput.trim() ? ` | ${captionInput.trim()}` : ""
    }]\n\n`;

    insertTagIntoContent(imageTag, "फोटो खबर के बीच में जोड़ दी गई है!");
  };

  const insertVideoTagIntoContent = (videoUrl) => {
    const captionInput =
      window.prompt(
        "इस वीडियो का कैप्शन लिखें (उदाहरण: घटनास्थल का वीडियो):",
        "वीडियो रिपोर्ट"
      ) || "";

    const videoTag = `\n\n[VIDEO: ${videoUrl.trim()}${
      captionInput.trim() ? ` | ${captionInput.trim()}` : ""
    }]\n\n`;

    insertTagIntoContent(videoTag, "वीडियो खबर के बीच में जोड़ दिया गया है!");
  };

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

  const uploadMediaToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Media upload failed");
    }
    return data.url;
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const url = await uploadMediaToCloudinary(file);
      setFeaturedImage(url);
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
      e.target.value = "";
    }
  };

  const handleFeaturedVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 90 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "वीडियो फाइल 90MB से छोटी होनी चाहिए।",
      });
      return;
    }

    setVideoUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const url = await uploadMediaToCloudinary(file);
      setFeaturedVideo(url);
      setStatusMessage({
        type: "success",
        text: "मोबाइल वीडियो Cloudinary पर अपलोड हो गया!",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "वीडियो अपलोड करने में समस्या आई।",
      });
    } finally {
      setVideoUploading(false);
      e.target.value = "";
    }
  };

  const handleInsertInlineImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setInlineUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const url = await uploadMediaToCloudinary(file);
      insertImageTagIntoContent(url);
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

  const handleInsertInlineVideo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setInlineVideoUploading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const url = await uploadMediaToCloudinary(file);
      insertVideoTagIntoContent(url);
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "बीच का वीडियो अपलोड करने में समस्या आई।",
      });
    } finally {
      setInlineVideoUploading(false);
      e.target.value = "";
    }
  };

  const handleSaveArticle = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const endpoint = editingSlug
        ? `/api/articles/${encodeURIComponent(editingSlug)}`
        : "/api/articles";
      const method = editingSlug ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          summary,
          content,
          category,
          city,
          featuredImage,
          featuredVideo,
          imageCaption,
          author,
          tags,
          isBreaking,
          isFeatured,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save article");
      }

      if (editingSlug) {
        setArticles((prev) =>
          prev.map((item) => (item.slug === editingSlug ? data.article : item))
        );
        setStatusMessage({
          type: "success",
          text: "खबर सफलतापूर्वक अपडेट हो गई है!",
        });
      } else {
        setArticles((prev) => [data.article, ...prev]);
        setStatusMessage({
          type: "success",
          text: "खबर सफलतापूर्वक प्रकाशित हो गई है!",
        });
      }

      resetForm();
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "खबर सेव करने में त्रुटि हुई।",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleBreaking = async (article) => {
    try {
      const res = await fetch(`/api/articles/${encodeURIComponent(article.slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isBreaking: !article.isBreaking }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update breaking status");
      }

      setArticles((prev) =>
        prev.map((item) => (item.slug === article.slug ? data.article : item))
      );
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "ब्रेकिंग स्टेटस बदलने में समस्या आई।",
      });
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

      if (editingSlug === slug) {
        resetForm();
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
    <div className="min-h-screen bg-[#F6F3EC] pb-12">
      {/* Clean Dedicated Admin Top Bar */}
      <div className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/icon.png"
              alt="सच की राह"
              className="w-9 h-9 rounded-full border border-amber-400/60 bg-white object-cover"
            />
            <div>
              <h1 className="text-base sm:text-xl font-extrabold leading-tight">
                सच की राह — संपादकीय डैशबोर्ड
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Admin CMS • खबरें लिखें, संपादित करें और वीडियो जोड़ें
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2 rounded-xl transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>लाइव साइट</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>लॉगआउट</span>
            </button>
          </div>
        </div>
      </div>

      <div ref={formTopRef} className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <div className="bg-white rounded-xl border border-stone-200 p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs">
            <div className="p-2.5 rounded-lg bg-red-50 text-red-700 shrink-0">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-bold text-slate-500">कुल खबरें</p>
              <p className="text-lg sm:text-2xl font-black text-slate-900">
                {stats.totalNews}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs">
            <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-700 shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-bold text-slate-500">कुल व्यूज़</p>
              <p className="text-lg sm:text-2xl font-black text-slate-900">
                {stats.totalViews}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 p-3.5 sm:p-4 flex items-center gap-3 shadow-2xs">
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700 shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-bold text-slate-500">ब्रेकिंग न्यूज़</p>
              <p className="text-lg sm:text-2xl font-black text-slate-900">
                {stats.breakingCount}
              </p>
            </div>
          </div>
        </div>

        {/* Status Alert */}
        {statusMessage.text && (
          <div
            className={`p-3.5 rounded-xl border flex items-center justify-between gap-2.5 text-sm font-semibold ${
              statusMessage.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {statusMessage.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage({ type: "", text: "" })}
              className="text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Columns: Publish / Edit News Form */}
          <form
            onSubmit={handleSaveArticle}
            className={`lg:col-span-7 bg-white rounded-2xl border p-5 sm:p-6 shadow-xs space-y-5 ${
              editingSlug ? "border-amber-400 ring-2 ring-amber-200/70" : "border-slate-200"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                {editingSlug ? (
                  <>
                    <Pencil className="w-4 h-4 text-amber-600" />
                    <span>खबर संपादित करें (Edit News)</span>
                  </>
                ) : (
                  <span>नई खबर प्रकाशित करें</span>
                )}
              </h2>

              {editingSlug && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>संपादन रद्द करें</span>
                </button>
              )}
            </div>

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
                className="w-full px-3.5 py-2.5 text-sm sm:text-base rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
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
                className="w-full px-3.5 py-2.5 text-sm sm:text-base rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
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

            {/* Featured Image Upload (Optional) */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  मुख्य फोटो (Featured Image — वैकल्पिक / Optional)
                </label>
                {featuredImage && (
                  <button
                    type="button"
                    onClick={() => setFeaturedImage("")}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    फोटो हटाएं
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition">
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  <span>{uploading ? "अपलोड हो रहा है..." : "फोटो चुनें"}</span>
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
                  value={featuredImage}
                  onChange={(e) => setFeaturedImage(e.target.value)}
                  placeholder="https://res.cloudinary.com/... (खाली छोड़ने पर डिफ़ॉल्ट बैनर दिखेगा)"
                  className="flex-1 min-w-[180px] px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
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
                placeholder="मुख्य फोटो/वीडियो का कैप्शन या सोर्स (वैकल्पिक)"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-red-600 focus:outline-none"
              />
            </div>

            {/* Optional Featured Mobile Video Upload */}
            <div className="bg-indigo-50/50 border border-indigo-200/80 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-indigo-700" />
                  <span>मुख्य मोबाइल वीडियो (वैकल्पिक — MP4/MOV)</span>
                </label>
                {featuredVideo && (
                  <button
                    type="button"
                    onClick={() => setFeaturedVideo("")}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    वीडियो हटाएं
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 cursor-pointer bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition">
                  {videoUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Video className="w-4 h-4" />
                  )}
                  <span>
                    {videoUploading ? "वीडियो अपलोड हो रहा है..." : "मोबाइल से वीडियो चुनें"}
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/quicktime,video/webm,video/*"
                    onChange={handleFeaturedVideoUpload}
                    disabled={videoUploading}
                    className="hidden"
                  />
                </label>

                <input
                  type="url"
                  value={featuredVideo}
                  onChange={(e) => setFeaturedVideo(e.target.value)}
                  placeholder="या सीधे .mp4 वीडियो का लिंक पेस्ट करें..."
                  className="flex-1 min-w-[180px] px-3 py-2 text-xs rounded-xl border border-indigo-200 bg-white focus:border-indigo-600 focus:outline-none"
                />
              </div>

              {featuredVideo && (
                <video
                  src={featuredVideo}
                  controls
                  playsInline
                  className="w-full max-h-56 rounded-lg bg-black border border-indigo-200"
                />
              )}
            </div>

            {/* Full News Content + Inline Image & Video Buttons */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="text-xs font-bold text-slate-700">
                  खबर का पूरा विवरण (Full Article Content) *
                </label>

                <div className="flex flex-wrap items-center gap-1.5">
                  <label className="inline-flex items-center gap-1 cursor-pointer bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition">
                    {inlineUploading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ImagePlus className="w-3.5 h-3.5" />
                    )}
                    <span>{inlineUploading ? "अपलोड..." : "बीच में फोटो"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleInsertInlineImage}
                      disabled={inlineUploading}
                      className="hidden"
                    />
                  </label>

                  <label className="inline-flex items-center gap-1 cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition">
                    {inlineVideoUploading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Video className="w-3.5 h-3.5" />
                    )}
                    <span>{inlineVideoUploading ? "अपलोड..." : "बीच में वीडियो"}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/quicktime,video/webm,video/*"
                      onChange={handleInsertInlineVideo}
                      disabled={inlineVideoUploading}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleInsertInlineImageByUrl}
                    className="inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>फोटो लिंक</span>
                  </button>
                </div>
              </div>

              <textarea
                ref={contentRef}
                rows={9}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="पूरी खबर विस्तार से लिखें। जहाँ बीच में फोटो या वीडियो लगाना हो, वहाँ कर्सर रखकर ऊपर दिए बटन दबाएं..."
                className="w-full px-3.5 py-2.5 text-sm sm:text-base rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none leading-relaxed"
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
              disabled={
                submitting ||
                uploading ||
                videoUploading ||
                inlineUploading ||
                inlineVideoUploading
              }
              className={`w-full inline-flex items-center justify-center gap-2 text-white font-bold py-3.5 px-6 rounded-xl shadow transition disabled:opacity-60 ${
                editingSlug
                  ? "bg-amber-600 hover:bg-amber-700"
                  : "bg-red-700 hover:bg-red-800"
              }`}
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : editingSlug ? (
                <Save className="w-4 h-4" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>
                {submitting
                  ? "सेव हो रहा है..."
                  : editingSlug
                  ? "बदलाव सेव करें (Update News)"
                  : "खबर लाइव प्रकाशित करें"}
              </span>
            </button>
          </form>

          {/* Right 5 Columns: Manage, Search, Filter & Edit Published Articles */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-extrabold text-slate-900">
                प्रकाशित खबरें ({filteredArticles.length})
              </h2>
            </div>

            {/* Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="खबर या शहर खोजें..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
                />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
              >
                <option value="all">सभी श्रेणियां</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500 space-y-2">
                <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
                <p>कोई खबर नहीं मिली।</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[820px] overflow-y-auto pr-1">
                {filteredArticles.map((article) => {
                  const isBeingEdited = editingSlug === article.slug;
                  return (
                    <div
                      key={article._id}
                      className={`p-3.5 rounded-xl border transition flex items-start justify-between gap-3 ${
                        isBeingEdited
                          ? "border-amber-400 bg-amber-50/60"
                          : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                      }`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-red-100 text-red-800">
                            {article.category}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleToggleBreaking(article)}
                            title="ब्रेकिंग न्यूज़ ON/OFF करें"
                            className={`text-[10px] font-bold px-2 py-0.5 rounded transition ${
                              article.isBreaking
                                ? "bg-amber-500 text-white"
                                : "bg-slate-200 text-slate-600 hover:bg-amber-100"
                            }`}
                          >
                            {article.isBreaking ? "BREAKING ON" : "+ BREAKING"}
                          </button>

                          {article.featuredVideo && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                              VIDEO
                            </span>
                          )}

                          <span className="text-[11px] text-slate-500">
                            {article.views || 0} views
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                          {article.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(article)}
                          title="खबर संपादित करें (Edit)"
                          className="p-2 rounded-lg text-amber-700 bg-amber-100/70 hover:bg-amber-200 transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>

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
                          onClick={() =>
                            handleDeleteArticle(article.slug, article.title)
                          }
                          title="खबर हटाएं"
                          className="p-2 rounded-lg text-red-600 hover:bg-red-100 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
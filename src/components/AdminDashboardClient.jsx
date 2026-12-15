"use client";

import { useState, useRef, useMemo, useEffect } from "react";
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
  Bold,
  Italic,
  Underline,
  FileText,
  Radio,
  Plus,
  Archive,
  Share2,
  MessageCircle,
  Calendar,
  Sparkles,
  Layers,
  RotateCcw,
} from "lucide-react";
import { isBreakingActive, isLiveActive } from "@/lib/categoryTheme";

const CATEGORIES = [
  { value: "national", label: "देश (National)" },
  { value: "local", label: "अपना शहर (Local)" },
  { value: "education", label: "शिक्षा व भर्ती (Education)" },
  { value: "yojana", label: "सरकारी योजना (Sarkari Yojana)" },
  { value: "tech", label: "टेक & ऑटो (Tech & Auto)" },
  { value: "business", label: "बिज़नेस (Business)" },
];

export default function AdminDashboardClient({ initialArticles = [] }) {
  const router = useRouter();
  const contentRef = useRef(null);
  const formTopRef = useRef(null);
  const adminDateInputRef = useRef(null);
  const [articles, setArticles] = useState(initialArticles);

  // Saved WhatsApp Group / Channel Invite Link
  const [whatsappGroupLink, setWhatsappGroupLink] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("skr_whatsapp_group_link") || "";
      setWhatsappGroupLink(saved);
    }
  }, []);

  const handleGroupLinkChange = (val) => {
    setWhatsappGroupLink(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("skr_whatsapp_group_link", val);
    }
  };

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
  const [videoCaption, setVideoCaption] = useState("");
  const [author, setAuthor] = useState("सच की राह ब्यूरो");
  const [tags, setTags] = useState("");
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);

  // Live Updates states
  const [isLive, setIsLive] = useState(false);
  const [liveDurationHours, setLiveDurationHours] = useState(6);
  const [liveUpdates, setLiveUpdates] = useState([]);
  const [newLiveNote, setNewLiveNote] = useState("");

  // Smart Delete / Move to Draft / Trash Modal state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [modalActionLoading, setModalActionLoading] = useState(false);

  // Search & Filter states for Article List
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  // UI feedback states
  const [uploading, setUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);
  const [inlineVideoUploading, setInlineVideoUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  // Live Word Count calculation
  const wordCount = useMemo(() => {
    const cleaned = (content || "")
      .replace(/\[(IMAGE|VIDEO):[^\]]+\]/gi, " ")
      .replace(/<\/?u>/gi, " ")
      .replace(/\*\*/g, " ")
      .trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }, [content]);

  // Quick Stats
  const stats = useMemo(() => {
    const activeArticles = articles.filter((a) => a.status !== "trash");
    const publishedArticles = activeArticles.filter(
      (a) => a.status !== "draft"
    );
    const draftCount = activeArticles.filter(
      (a) => a.status === "draft"
    ).length;
    const trashCount = articles.filter((a) => a.status === "trash").length;
    const totalViews = activeArticles.reduce(
      (sum, a) => sum + (a.views || 0),
      0
    );
    const breakingCount = publishedArticles.filter((a) =>
      isBreakingActive(a)
    ).length;
    return {
      publishedCount: publishedArticles.length,
      draftCount,
      trashCount,
      totalViews,
      breakingCount,
    };
  }, [articles]);

  // Filtered articles list
  const filteredArticles = useMemo(() => {
    return articles.filter((art) => {
      const artStatus =
        art.status === "trash"
          ? "trash"
          : art.status === "draft"
          ? "draft"
          : "published";

      let matchesStatus = false;
      if (filterStatus === "all") {
        matchesStatus = artStatus !== "trash";
      } else {
        matchesStatus = artStatus === filterStatus;
      }

      const matchesCat =
        filterCategory === "all" || art.category === filterCategory;

      let matchesDate = true;
      if (filterDate && art.createdAt) {
        const artDateIST = new Date(art.createdAt).toLocaleDateString("en-CA", {
          timeZone: "Asia/Kolkata",
        });
        matchesDate = artDateIST === filterDate;
      }

      const matchesSearch =
        !searchTerm.trim() ||
        art.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.city?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesCat && matchesDate && matchesSearch;
    });
  }, [articles, filterStatus, filterCategory, filterDate, searchTerm]);

  const openAdminDatePicker = () => {
    const el = adminDateInputRef.current;
    if (!el) return;
    try {
      if (typeof el.showPicker === "function") {
        el.showPicker();
      } else {
        el.click();
      }
    } catch {
      el.click();
    }
  };

  // 1-Click Copy Single News Message for WhatsApp
  const handleCopySingleNewsWhatsApp = async (article) => {
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://sachkiraah.in";

    const cleanTitle = (article.title || "").replace(/[:：\s]+$/, "");
    const cleanSummary = (article.summary || "").trim();
    const articleUrl = `${baseUrl}/news/${article.slug}`;
    const breakingTag = isBreakingActive(article)
      ? "🔴 *ब्रेकिंग न्यूज़ | सच की राह*"
      : "📰 *ताज़ा खबर | सच की राह*";

    const groupInviteBlock = whatsappGroupLink.trim()
      ? `\n\n📲 *ऐसी ही हर ताज़ा खबर सबसे पहले पाने के लिए हमारे WhatsApp ग्रुप/चैनल से जुड़ें:*\n👉 ${whatsappGroupLink.trim()}`
      : `\n\n🌐 *अन्य ताज़ा खबरों के लिए विज़िट करें:* ${baseUrl}`;

    const messageText = `${breakingTag}

*${cleanTitle}*

${cleanSummary}

👇 *पूरी खबर विस्तार से पढ़ने के लिए लिंक पर क्लिक करें:*
🔗 ${articleUrl}
━━━━━━━━━━━━━━━━━━${groupInviteBlock}`;

    try {
      await navigator.clipboard.writeText(messageText);
      setStatusMessage({
        type: "success",
        text: `"${cleanTitle}" का WhatsApp मैसेज कॉपी हो गया है! अब सीधे WhatsApp पर Paste करें।`,
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "मैसेज कॉपी करने में समस्या आई, कृपया ब्राउज़र परमिशन चेक करें।",
      });
    }
  };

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
    setVideoCaption("");
    setAuthor("सच की राह ब्यूरो");
    setTags("");
    setIsBreaking(false);
    setIsFeatured(false);
    setIsLive(false);
    setLiveDurationHours(6);
    setLiveUpdates([]);
    setNewLiveNote("");
  };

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
    setVideoCaption(article.videoCaption || "");
    setAuthor(article.author || "सच की राह ब्यूरो");
    setTags(Array.isArray(article.tags) ? article.tags.join(", ") : "");
    setIsBreaking(isBreakingActive(article));
    setIsFeatured(Boolean(article.isFeatured));
    setIsLive(isLiveActive(article));
    setLiveDurationHours(6);
    setLiveUpdates(
      Array.isArray(article.liveUpdates) ? article.liveUpdates : []
    );
    setNewLiveNote("");
    setStatusMessage({
      type: "success",
      text: `संपादन मोड सक्रिय: "${article.title}"`,
    });

    formTopRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const applyTextFormat = (type) => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart ?? content.length;
    const end = textarea.selectionEnd ?? content.length;
    const selected = content.slice(start, end);

    let replacement = "";
    if (type === "bold") {
      const text = selected || "बोल्ड टेक्स्ट";
      replacement = `**${text}**`;
    } else if (type === "italic") {
      const text = selected || "इटैलिक टेक्स्ट";
      replacement = `*${text}*`;
    } else if (type === "underline") {
      const text = selected || "अंडरलाइन टेक्स्ट";
      replacement = `<u>${text}</u>`;
    } else if (type === "link") {
      const linkText =
        selected ||
        window.prompt(
          "लिंक पर दिखने वाला शब्द लिखें (उदाहरण: आधिकारिक वेबसाइट):"
        ) ||
        "यहाँ क्लिक करें";
      const urlInput = window.prompt(
        "लिंक का पूरा URL पेस्ट करें (https:// से शुरू):"
      );
      if (!urlInput || !urlInput.trim()) return;
      if (!/^https?:\/\//i.test(urlInput.trim())) {
        setStatusMessage({
          type: "error",
          text: "कृपया सही URL (https://...) दर्ज करें।",
        });
        return;
      }
      replacement = `[${linkText.trim()}](${urlInput.trim()})`;
    }

    const updated = content.slice(0, start) + replacement + content.slice(end);
    setContent(updated);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorPos = start + replacement.length;
      textarea.setSelectionRange(cursorPos, cursorPos);
    });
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
        "इस वीडियो का कैप्शन लिखे:",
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

  const handleAddLiveUpdate = () => {
    if (!newLiveNote.trim()) return;
    setLiveUpdates((prev) => [
      { text: newLiveNote.trim(), timestamp: new Date().toISOString() },
      ...prev,
    ]);
    setNewLiveNote("");
  };

  const handleRemoveLiveUpdate = (indexToRemove) => {
    setLiveUpdates((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Direct Browser-to-Cloudinary Signed Upload (Bypasses Vercel 4.5MB limit completely)
  const uploadMediaToCloudinary = async (file) => {
    const sigRes = await fetch("/api/upload", { method: "POST" });
    const sigData = await sigRes.json();

    if (!sigRes.ok || !sigData.success) {
      throw new Error(sigData.message || "Upload authorization failed");
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", sigData.apiKey);
    formData.append("timestamp", String(sigData.timestamp));
    formData.append("signature", sigData.signature);
    formData.append("folder", sigData.folder);

    const uploadRes = await fetch(
      `https://api.cloudinary.com/v1_1/${sigData.cloudName}/auto/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const uploadData = await uploadRes.json();
    if (!uploadRes.ok || !uploadData.secure_url) {
      throw new Error(
        uploadData?.error?.message || "Cloudinary upload failed"
      );
    }

    return uploadData.secure_url;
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
        text: "मोबाइल वीडियो सीधे Cloudinary पर अपलोड हो गया!",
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

    if (file.size > 90 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "वीडियो फाइल 90MB से छोटी होनी चाहिए।",
      });
      return;
    }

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

  const submitArticleWithStatus = async (targetStatus) => {
    if (!title.trim() || !summary.trim() || !content.trim()) {
      setStatusMessage({
        type: "error",
        text: "कृपया शीर्षक, संक्षिप्त विवरण और खबर का कंटेंट भरें।",
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    const finalLiveUpdates = newLiveNote.trim()
      ? [
          { text: newLiveNote.trim(), timestamp: new Date().toISOString() },
          ...liveUpdates,
        ]
      : liveUpdates;

    const combinedCaption =
      imageCaption.trim() && videoCaption.trim()
        ? `${imageCaption.trim()} | वीडियो: ${videoCaption.trim()}`
        : imageCaption.trim() || videoCaption.trim();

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
          status: targetStatus,
          city,
          featuredImage,
          featuredVideo,
          imageCaption: combinedCaption,
          videoCaption,
          author,
          tags,
          isBreaking,
          isFeatured,
          isLive,
          liveDurationHours,
          liveUpdates: finalLiveUpdates,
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
          text:
            targetStatus === "draft"
              ? "खबर ड्राफ्ट में सेव कर दी गई है!"
              : "खबर सफलतापूर्वक अपडेट और प्रकाशित हो गई है!",
        });
      } else {
        setArticles((prev) => [data.article, ...prev]);
        setStatusMessage({
          type: "success",
          text:
            targetStatus === "draft"
              ? "खबर ड्राफ्ट में सुरक्षित हो गई है (लाइव साइट पर नहीं दिखेगी)!"
              : "खबर सफलतापूर्वक लाइव प्रकाशित हो गई है!",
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
    const currentlyActive = isBreakingActive(article);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(article.slug)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isBreaking: !currentlyActive }),
        }
      );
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

  const handleToggleLive = async (article) => {
    const currentlyLive = isLiveActive(article);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(article.slug)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            isLive: !currentlyLive,
            liveDurationHours: 6,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update live status");
      }

      setArticles((prev) =>
        prev.map((item) => (item.slug === article.slug ? data.article : item))
      );
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "LIVE स्टेटस बदलने में समस्या आई।",
      });
    }
  };

  const handlePublishOrRestore = async (article, wasTrash = false) => {
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(article.slug)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "published" }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Publish failed");
      }

      setArticles((prev) =>
        prev.map((item) => (item.slug === article.slug ? data.article : item))
      );
      setStatusMessage({
        type: "success",
        text: wasTrash
          ? "खबर Trash से वापस (Restore) लाइव प्रकाशित हो गई है!"
          : "ड्राफ्ट खबर अब लाइव प्रकाशित हो गई है!",
      });
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "प्रकाशित करने में समस्या आई।",
      });
    }
  };

  const handleMoveToDraftFromModal = async () => {
    if (!deleteTarget) return;
    setModalActionLoading(true);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(deleteTarget.slug)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: "draft",
            isBreaking: false,
            isLive: false,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to move to draft");
      }

      setArticles((prev) =>
        prev.map((item) =>
          item.slug === deleteTarget.slug ? data.article : item
        )
      );
      setStatusMessage({
        type: "success",
        text: "खबर को ड्राफ्ट में भेज दिया गया है (अब यह सार्वजनिक साइट पर नहीं दिखेगी)।",
      });
      setDeleteTarget(null);
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "ड्राफ्ट में भेजने में समस्या आई।",
      });
    } finally {
      setModalActionLoading(false);
    }
  };

  const handleMoveToTrashFromModal = async () => {
    if (!deleteTarget) return;
    setModalActionLoading(true);
    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(deleteTarget.slug)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "trash" }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to move to trash");
      }

      if (editingSlug === deleteTarget.slug) {
        resetForm();
      }

      setArticles((prev) =>
        prev.map((item) =>
          item.slug === deleteTarget.slug ? data.article : item
        )
      );
      setStatusMessage({
        type: "success",
        text: "खबर को Trash (डिलीट लिस्ट) में भेज दिया गया है। आप कभी भी Trash टैब में जाकर देख या Restore कर सकते हैं।",
      });
      setDeleteTarget(null);
      router.refresh();
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error.message || "Trash में भेजने में समस्या आई।",
      });
    } finally {
      setModalActionLoading(false);
    }
  };

  const handlePermanentDelete = async (article) => {
    if (
      !window.confirm(
        `क्या आप "${article.title}" को हमेशा के लिए डिलीट करना चाहते हैं? इसके बाद यह वापस नहीं आएगी।`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(
        `/api/articles/${encodeURIComponent(article.slug)}`,
        {
          method: "DELETE",
        }
      );
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete article");
      }

      setArticles((prev) => prev.filter((item) => item.slug !== article.slug));
      setStatusMessage({
        type: "success",
        text: "खबर स्थायी रूप से डिलीट कर दी गई।",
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
    <div className="min-h-screen bg-[#F3F4F6] pb-14">
      {/* Pro Newsroom Dark Top Header */}
      <header className="bg-slate-950 text-white border-b border-slate-800/90 sticky top-0 z-30 shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="/icon.png"
                alt="सच की राह"
                className="w-10 h-10 rounded-full border-2 border-amber-400/80 bg-white object-cover shadow"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white">
                  सच की राह — न्यूज़रूम CMS
                </h1>
              </div>
              <p className="text-[11px] text-slate-400">
                संपादकीय नियंत्रण केंद्र • प्रकाशन, ड्राफ्ट व लाइव कवरेज
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Saved WhatsApp Group / Channel Invite Link */}
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-700/90 focus-within:border-emerald-500 rounded-full px-3.5 py-1.5 transition">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <input
                type="url"
                value={whatsappGroupLink}
                onChange={(e) => handleGroupLinkChange(e.target.value)}
                placeholder="WhatsApp ग्रुप/चैनल लिंक सेव करें..."
                title="यहाँ अपना WhatsApp Group या Channel Invite Link पेस्ट करें"
                className="bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none w-44 sm:w-60"
              />
            </div>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-bold px-3.5 py-2 rounded-full transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>लाइव साइट</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-xs transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>लॉगआउट</span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={formTopRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-6 space-y-6"
      >
        {/* Elevated KPI Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 border-l-4 border-l-red-600 p-4 flex items-center justify-between shadow-2xs">
            <div>
              <p className="text-xs font-bold text-slate-500">प्रकाशित खबरें</p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                {stats.publishedCount}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-red-50 text-red-700">
              <Newspaper className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 border-l-4 border-l-slate-700 p-4 flex items-center justify-between shadow-2xs">
            <div>
              <p className="text-xs font-bold text-slate-500">ड्राफ्ट (Drafts)</p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                {stats.draftCount}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 text-slate-700">
              <FileText className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 border-l-4 border-l-indigo-600 p-4 flex items-center justify-between shadow-2xs">
            <div>
              <p className="text-xs font-bold text-slate-500">कुल पाठक व्यूज़</p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                {stats.totalViews.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 text-indigo-700">
              <Eye className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 border-l-4 border-l-amber-500 p-4 flex items-center justify-between shadow-2xs">
            <div>
              <p className="text-xs font-bold text-slate-500">
                सक्रिय ब्रेकिंग (24h)
              </p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
                {stats.breakingCount}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
              <Flame className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Status Toast Banner */}
        {statusMessage.text && (
          <div
            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-sm font-bold shadow-xs ${
              statusMessage.type === "success"
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : "bg-red-50 border-red-300 text-red-900"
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
              className="p-1 rounded-lg hover:bg-black/5 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 7 COLUMNS: Structured Newsroom Article Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitArticleWithStatus("published");
            }}
            className={`lg:col-span-7 bg-white rounded-2xl border shadow-xs overflow-hidden ${
              editingSlug
                ? "border-amber-400 ring-2 ring-amber-200/80"
                : "border-slate-200/90"
            }`}
          >
            {/* Editor Card Header */}
            <div className="px-5 sm:px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {editingSlug ? (
                  <>
                    <Pencil className="w-4 h-4 text-amber-400" />
                    <h2 className="text-base sm:text-lg font-black">
                      खबर संपादित करें (Edit Mode)
                    </h2>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h2 className="text-base sm:text-lg font-black">
                      नई खबर तैयार करें
                    </h2>
                  </>
                )}
              </div>

              {editingSlug ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 px-3 py-1.5 rounded-full transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>संपादन रद्द करें</span>
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-slate-400">
                  * अनिवार्य फ़ील्ड
                </span>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Section 1: Headline, Summary & Classification */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                    खबर का शीर्षक (Headline) *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="उदाहरण: एमपी पुलिस कांस्टेबल भर्ती 2026: एडमिट कार्ड जारी"
                    className="w-full px-4 py-3 text-base sm:text-lg font-bold rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                    संक्षिप्त विवरण (SEO Meta Summary) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    maxLength={300}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="उदाहरण: उम्मीदवार आधिकारिक वेबसाइट से रोल नंबर डालकर डाउनलोड कर सकते हैं प्रवेश पत्र"
                    className="w-full px-4 py-2.5 text-sm sm:text-base rounded-xl border border-slate-300 bg-slate-50/40 focus:bg-white focus:border-red-600 focus:ring-2 focus:ring-red-600/10 focus:outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                      श्रेणी (Category) *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-bold rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                      शहर / क्षेत्र (Local Tag)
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
              </div>

              {/* Section 2: Media Studio (Image + Video with separate captions) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-700">
                  <Layers className="w-4 h-4 text-red-700" />
                  <span>मीडिया स्टूडियो (मुख्य फोटो व वीडियो)</span>
                </div>

                {/* Featured Image */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">
                      मुख्य फोटो (Featured Image)
                    </span>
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

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-2xs transition">
                      {uploading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )}
                      <span>{uploading ? "अपलोड..." : "फोटो अपलोड"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploading}
                        className="hidden"
                      />
                    </label>

                    <input
                      type="url"
                      value={featuredImage}
                      onChange={(e) => setFeaturedImage(e.target.value)}
                      placeholder="या इमेज URL पेस्ट करें..."
                      className="flex-1 min-w-[180px] px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  {featuredImage && (
                    <div className="relative aspect-video max-h-48 rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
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
                    placeholder="फोटो कैप्शन या सोर्स (उदाहरण: सोर्स: पीटीआई)"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-red-600 focus:outline-none"
                  />
                </div>

                {/* Featured Mobile Video + Video Caption */}
                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-indigo-700" />
                      <span>मोबाइल वीडियो (MP4/MOV — 90MB तक सीधा अपलोड)</span>
                    </span>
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

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 cursor-pointer bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-2xs transition">
                      {videoUploading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Video className="w-4 h-4" />
                      )}
                      <span>
                        {videoUploading ? "अपलोड हो रहा है..." : "वीडियो चुनें"}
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
                      placeholder="या सीधा .mp4 वीडियो लिंक पेस्ट करें..."
                      className="flex-1 min-w-[180px] px-3 py-2 text-xs rounded-xl border border-indigo-200 bg-white focus:border-indigo-600 focus:outline-none"
                    />
                  </div>

                  {featuredVideo && (
                    <video
                      src={featuredVideo}
                      controls
                      playsInline
                      className="w-full max-h-52 rounded-xl bg-black border border-indigo-200"
                    />
                  )}

                  <input
                    type="text"
                    value={videoCaption}
                    onChange={(e) => setVideoCaption(e.target.value)}
                    placeholder="वीडियो कैप्शन / बाइट परिचय"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-200 bg-white focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 3: Framed Rich Text Article Editor */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    खबर का पूरा विवरण (Article Body) *
                  </label>

                  <span
                    className={`text-xs font-extrabold px-3 py-1 rounded-full border ${
                      wordCount >= 350
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : wordCount >= 250
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {wordCount} शब्द{" "}
                    {wordCount >= 350 ? "✅ AdSense Ready" : "(लक्ष्य: 350+ शब्द)"}
                  </span>
                </div>

                {/* Unified Editor Container */}
                <div className="rounded-2xl border border-slate-300 overflow-hidden focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-600/10 transition">
                  <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 bg-slate-100 border-b border-slate-200">
                    <button
                      type="button"
                      onClick={() => applyTextFormat("bold")}
                      title="Bold (**text**)"
                      className="inline-flex items-center gap-1 bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-200 text-xs font-extrabold px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Bold className="w-3.5 h-3.5" />
                      <span>Bold</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => applyTextFormat("italic")}
                      title="Italic (*text*)"
                      className="inline-flex items-center gap-1 bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Italic className="w-3.5 h-3.5" />
                      <span>Italic</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => applyTextFormat("underline")}
                      title="Underline (<u>text</u>)"
                      className="inline-flex items-center gap-1 bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Underline className="w-3.5 h-3.5" />
                      <span>Underline</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => applyTextFormat("link")}
                      title="Clickable Link जोड़ें"
                      className="inline-flex items-center gap-1 bg-red-50 hover:bg-red-700 hover:text-white text-red-800 border border-red-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>लिंक</span>
                    </button>

                    <div className="h-5 w-px bg-slate-300 mx-0.5 hidden sm:block" />

                    <label className="inline-flex items-center gap-1 cursor-pointer bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold px-2.5 py-1.5 rounded-lg transition">
                      {inlineUploading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ImagePlus className="w-3.5 h-3.5" />
                      )}
                      <span>{inlineUploading ? "अपलोड..." : "+ फोटो"}</span>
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
                      <span>
                        {inlineVideoUploading ? "अपलोड..." : "+ वीडियो"}
                      </span>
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
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>फोटो URL</span>
                    </button>
                  </div>

                  <textarea
                    ref={contentRef}
                    rows={11}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="पूरी खबर विस्तार से लिखें। किसी भी शब्द को सिलेक्ट करके ऊपर दिए Bold, Italic, Underline या लिंक बटन से हाइलाइट करें..."
                    className="w-full p-4 text-sm sm:text-base bg-white focus:outline-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Section 4: LIVE Coverage & Metadata */}
              <div className="bg-red-50/60 border border-red-200/80 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 text-sm font-extrabold text-red-950 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isLive}
                      onChange={(e) => setIsLive(e.target.checked)}
                      className="w-4 h-4 accent-red-600 rounded"
                    />
                    <Radio className="w-4 h-4 text-red-600" />
                    <span>🔴 LIVE न्यूज़ बैज और पल-पल अपडेट चालू करें</span>
                  </label>

                  {isLive && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <span>ऑटो-बंद:</span>
                      <select
                        value={liveDurationHours}
                        onChange={(e) =>
                          setLiveDurationHours(Number(e.target.value))
                        }
                        className="px-2 py-1 rounded-lg border border-red-200 bg-white text-xs font-bold"
                      >
                        <option value={3}>3 घंटे बाद</option>
                        <option value={6}>6 घंटे बाद</option>
                        <option value={12}>12 घंटे बाद</option>
                        <option value={24}>24 घंटे बाद</option>
                      </select>
                    </div>
                  )}
                </div>

                {(isLive || liveUpdates.length > 0) && (
                  <div className="space-y-2.5 pt-2 border-t border-red-200/70">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newLiveNote}
                        onChange={(e) => setNewLiveNote(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddLiveUpdate();
                          }
                        }}
                        placeholder="ताज़ा लाइव अपडेट लिखें..."
                        className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl border border-red-200 bg-white focus:border-red-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddLiveUpdate}
                        className="inline-flex items-center gap-1 bg-red-700 hover:bg-red-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>जोड़ें</span>
                      </button>
                    </div>

                    {liveUpdates.length > 0 && (
                      <div className="space-y-1.5 max-h-44 overflow-y-auto">
                        {liveUpdates.map((u, idx) => (
                          <div
                            key={idx}
                            className="flex items-start justify-between gap-2 bg-white p-2.5 rounded-xl border border-red-100 text-xs"
                          >
                            <span className="text-slate-800 font-medium">
                              {u.text}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveLiveUpdate(idx)}
                              className="text-red-600 hover:text-red-800 shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                    रिपोर्टर / ब्यूरो का नाम
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">
                    SEO टैग्स (English Tags URL में भी बनेंगे)
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Gandhi Sagar, Mandsaur, MP News"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-red-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBreaking}
                    onChange={(e) => setIsBreaking(e.target.checked)}
                    className="w-4 h-4 accent-red-700 rounded"
                  />
                  <span>ब्रेकिंग न्यूज़ टिकर में दिखाएं (24h)</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 accent-red-700 rounded"
                  />
                  <span>प्रमुख खबर (Lead Story)</span>
                </label>
              </div>
            </div>

            {/* Elevated Footer Action Bar */}
            <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => submitArticleWithStatus("draft")}
                disabled={
                  submitting ||
                  uploading ||
                  videoUploading ||
                  inlineUploading ||
                  inlineVideoUploading
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-extrabold py-3 px-5 rounded-xl shadow-2xs transition disabled:opacity-60"
              >
                <Archive className="w-4 h-4 text-slate-700" />
                <span>ड्राफ्ट में सेव करें</span>
              </button>

              <button
                type="submit"
                disabled={
                  submitting ||
                  uploading ||
                  videoUploading ||
                  inlineUploading ||
                  inlineVideoUploading
                }
                className={`w-full inline-flex items-center justify-center gap-2 text-white font-extrabold py-3 px-5 rounded-xl shadow-sm transition disabled:opacity-60 ${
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
                    ? "अपडेट व प्रकाशित करें"
                    : "खबर लाइव प्रकाशित करें"}
                </span>
              </button>
            </div>
          </form>

          {/* RIGHT 5 COLUMNS: Newsroom Feed */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  {filterStatus === "trash"
                    ? `डिलीट की गई खबरें / Trash (${filteredArticles.length})`
                    : `सभी खबरें (${filteredArticles.length})`}
                </h2>

                {/* Status Tabs including Trash */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-extrabold">
                  <button
                    type="button"
                    onClick={() => setFilterStatus("all")}
                    className={`px-2 py-1 rounded-lg transition ${
                      filterStatus === "all"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    सभी
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterStatus("published")}
                    className={`px-2 py-1 rounded-lg transition ${
                      filterStatus === "published"
                        ? "bg-white text-emerald-700 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    लाइव
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterStatus("draft")}
                    className={`px-2 py-1 rounded-lg transition ${
                      filterStatus === "draft"
                        ? "bg-white text-amber-700 shadow-2xs"
                        : "text-slate-600"
                    }`}
                  >
                    ड्राफ्ट ({stats.draftCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterStatus("trash")}
                    className={`px-2 py-1 rounded-lg transition ${
                      filterStatus === "trash"
                        ? "bg-red-600 text-white shadow-2xs"
                        : "text-red-600 hover:bg-red-50"
                    }`}
                  >
                    Trash ({stats.trashCount})
                  </button>
                </div>
              </div>

              {/* Search, Category & Compact Calendar Icon */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="खबर या शहर खोजें..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white focus:border-red-600 focus:outline-none"
                  />
                </div>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-2.5 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white focus:border-red-600 focus:outline-none max-w-[130px]"
                >
                  <option value="all">सभी श्रेणियां</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={openAdminDatePicker}
                    title="तारीख के अनुसार खबरें छांटें"
                    aria-label="तारीख चुनें"
                    className={`p-2 rounded-xl border transition ${
                      filterDate
                        ? "bg-red-700 text-white border-red-700"
                        : "bg-slate-50 text-slate-700 border-slate-300 hover:bg-red-50 hover:text-red-700"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                  </button>
                  <input
                    ref={adminDateInputRef}
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    tabIndex={-1}
                    className="sr-only"
                  />
                </div>
              </div>

              {filterDate && (
                <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-800 px-3 py-1.5 rounded-xl text-xs font-bold">
                  <span>
                    तारीख:{" "}
                    {new Intl.DateTimeFormat("hi-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }).format(new Date(`${filterDate}T12:00:00+05:30`))}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilterDate("")}
                    className="inline-flex items-center gap-1 text-red-700 hover:underline"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>हटाएं</span>
                  </button>
                </div>
              )}
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-14 text-center text-sm text-slate-500 space-y-2">
                <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
                <p>
                  {filterStatus === "trash"
                    ? "Trash में अभी कोई डिलीट की गई खबर नहीं है।"
                    : "कोई खबर नहीं मिली।"}
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-3 max-h-[900px] overflow-y-auto">
                {filteredArticles.map((article) => {
                  const isBeingEdited = editingSlug === article.slug;
                  const isDraft = article.status === "draft";
                  const isTrash = article.status === "trash";
                  const breakingNow = isBreakingActive(article);
                  const liveNow = isLiveActive(article);

                  const formattedArticleDate = article.createdAt
                    ? new Intl.DateTimeFormat("hi-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(new Date(article.createdAt))
                    : "";

                  const formattedDeletedDate = article.deletedAt
                    ? new Intl.DateTimeFormat("hi-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(new Date(article.deletedAt))
                    : "";

                  return (
                    <div
                      key={article._id}
                      className={`p-3 rounded-xl border transition space-y-2.5 ${
                        isTrash
                          ? "border-red-200 bg-red-50/40"
                          : isBeingEdited
                          ? "border-amber-400 bg-amber-50/70"
                          : isDraft
                          ? "border-slate-300 bg-slate-100/80"
                          : "border-slate-200/90 hover:border-slate-300 bg-white shadow-2xs"
                      }`}
                    >
                      {/* Top Row: Thumbnail + Title + Metadata */}
                      <div className="flex items-start gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-slate-200 flex items-center justify-center">
                          {article.featuredImage ? (
                            <img
                              src={article.featuredImage}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[10px] font-black text-amber-400 text-center px-1 leading-tight">
                              सच की राह
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {isTrash && (
                              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-red-600 text-white">
                                DELETED
                              </span>
                            )}
                            {isDraft && (
                              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">
                                DRAFT
                              </span>
                            )}
                            <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200/70">
                              {article.category}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {formattedArticleDate} • {article.views || 0} views
                            </span>
                          </div>

                          <h3 className="text-sm font-extrabold text-slate-900 line-clamp-2 leading-snug">
                            {article.title}
                          </h3>

                          {isTrash && formattedDeletedDate && (
                            <p className="text-[11px] font-bold text-red-700">
                              डिलीट किया गया: {formattedDeletedDate}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Bottom Action Toolbar */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        {isTrash ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handlePublishOrRestore(article, true)
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Restore करें (वापस लाइव)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePermanentDelete(article)}
                              className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1.5 rounded-lg bg-red-100 hover:bg-red-600 text-red-700 hover:text-white transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>हटाएं</span>
                            </button>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {!isDraft ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleLive(article)}
                                    className={`text-[10px] font-black px-2 py-1 rounded-md transition ${
                                      liveNow
                                        ? "bg-red-600 text-white animate-pulse"
                                        : "bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-700"
                                    }`}
                                  >
                                    {liveNow ? "🔴 LIVE ON" : "+ LIVE"}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleBreaking(article)
                                    }
                                    className={`text-[10px] font-bold px-2 py-1 rounded-md transition ${
                                      breakingNow
                                        ? "bg-amber-500 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-700"
                                    }`}
                                  >
                                    {breakingNow
                                      ? "BREAKING ON"
                                      : "+ BREAKING"}
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePublishOrRestore(article, false)
                                  }
                                  className="text-[10px] font-extrabold px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition"
                                >
                                  Publish करें
                                </button>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {!isDraft && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopySingleNewsWhatsApp(article)
                                  }
                                  title="WhatsApp मैसेज कॉपी करें"
                                  className="p-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition"
                                >
                                  <Share2 className="w-3.5 h-3.5" />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => handleStartEdit(article)}
                                title="खबर संपादित करें"
                                className="p-1.5 rounded-lg text-amber-700 bg-amber-50 hover:bg-amber-100 transition"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>

                              <a
                                href={`/news/${article.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="खबर देखें"
                                className="p-1.5 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>

                              <button
                                type="button"
                                onClick={() => setDeleteTarget(article)}
                                title="ड्राफ्ट या Trash में भेजें"
                                className="p-1.5 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Smart Delete / Move to Draft / Move to Trash Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-black text-slate-900">
                इस खबर के साथ क्या करना चाहते हैं?
              </h3>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 line-clamp-2">
              “{deleteTarget.title}”
            </p>

            <div className="space-y-2.5 pt-1">
              {deleteTarget.status !== "draft" && (
                <button
                  type="button"
                  disabled={modalActionLoading}
                  onClick={handleMoveToDraftFromModal}
                  className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-3 px-4 rounded-xl transition disabled:opacity-60"
                >
                  <Archive className="w-4 h-4" />
                  <span>ड्राफ्ट में भेजें (सार्वजनिक साइट से छिपाएं)</span>
                </button>
              )}

              <button
                type="button"
                disabled={modalActionLoading}
                onClick={handleMoveToTrashFromModal}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl transition disabled:opacity-60"
              >
                <Trash2 className="w-4 h-4" />
                <span>डिलीट करें (Trash लिस्ट में सुरक्षित रहेगा)</span>
              </button>

              <button
                type="button"
                disabled={modalActionLoading}
                onClick={() => setDeleteTarget(null)}
                className="w-full py-2.5 text-sm font-bold text-slate-600 hover:text-slate-900"
              >
                रद्द करें
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

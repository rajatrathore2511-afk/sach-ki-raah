import mongoose from "mongoose";

const LiveUpdateSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: true }
);

const ArticleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "खबर का शीर्षक (Title) अनिवार्य है"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: {
      type: String,
      required: [true, "संक्षिप्त विवरण (Summary) अनिवार्य है"],
      maxlength: 320,
    },
    content: {
      type: String,
      required: [true, "खबर का पूरा विवरण अनिवार्य है"],
    },
    category: {
      type: String,
      enum: ["national", "local", "education", "yojana", "tech", "business"],
      default: "national",
      required: true,
    },
    status: {
      type: String,
      enum: ["published", "draft", "trash"],
      default: "published",
      index: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
    city: {
      type: String,
      default: "",
      trim: true,
    },
    featuredImage: {
      type: String,
      default: "",
      trim: true,
    },
    featuredVideo: {
      type: String,
      default: "",
      trim: true,
    },
    imageCaption: {
      type: String,
      default: "",
    },
    author: {
      type: String,
      default: "सच की राह ब्यूरो",
    },
    tags: {
      type: [String],
      default: [],
    },
    isBreaking: {
      type: Boolean,
      default: false,
    },
    breakingExpiresAt: {
      type: Date,
      default: null,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isLive: {
      type: Boolean,
      default: false,
    },
    liveExpiresAt: {
      type: Date,
      default: null,
    },
    liveUpdates: {
      type: [LiveUpdateSchema],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

ArticleSchema.index({ status: 1, category: 1, createdAt: -1 });
ArticleSchema.index({ status: 1, city: 1, createdAt: -1 });

export default mongoose.models.Article || mongoose.model("Article", ArticleSchema);

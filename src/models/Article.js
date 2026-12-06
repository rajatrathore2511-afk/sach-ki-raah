import mongoose from "mongoose";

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
      enum: ["national", "local", "tech", "yojana", "business"],
      default: "national",
      required: true,
    },
    city: {
      type: String,
      default: "",
      trim: true,
    },
    featuredImage: {
      type: String,
      required: [true, "मुख्य फोटो (Featured Image) अनिवार्य है"],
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
    isFeatured: {
      type: Boolean,
      default: false,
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

ArticleSchema.index({ category: 1, createdAt: -1 });
ArticleSchema.index({ city: 1, createdAt: -1 });

export default mongoose.models.Article || mongoose.model("Article", ArticleSchema);
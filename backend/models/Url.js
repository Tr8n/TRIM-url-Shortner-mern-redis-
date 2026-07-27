import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: [true, "Original URL is required"],
      trim: true,
    },
    shortUrl: {
      type: String,
      required: [true, "Short URL is required"],
      unique: true,
      trim: true,
    },
    urlCode: {
      type: String,
      required: [true, "URL code is required"],
      unique: true,
      trim: true,
    },
    clicks: {
      type: Number,
      required: true,
      default: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Url = mongoose.model("Url", UrlSchema);
export default Url;

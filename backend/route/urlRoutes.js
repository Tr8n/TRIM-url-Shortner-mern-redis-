import express from "express";
import { shortenUrl, redirectUrl, getUserUrls, getUrlStats } from "../controller/urlController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// ROUTE STRUCTURE FOR URL SHORTENER
// ==========================================

// Route: POST /api/url/shorten
// Description: Shorten a URL (Authenticated)
// Payload: { originalUrl, customCode, tags: ["work", "social"] }
// (Authenticated)
router.post("/shorten", protect, shortenUrl);

// Route: GET /api/url/my-urls
// Description: Get all URLs created by current user (Authenticated)
// Query params: ?tag=work (optional)
router.get("/my-urls", protect, getUserUrls);

// Route: GET /api/url/stats
// Description: Get URL statistics (new vs. old clicks cached in Redis)
router.get("/stats", protect, getUrlStats);

// Route: GET /api/url/:code
// Description: Public endpoint to redirect short URL to original destination (Redis Cache check)
router.get("/:code", redirectUrl);

export default router;

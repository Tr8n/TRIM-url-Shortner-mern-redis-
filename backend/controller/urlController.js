import Url from "../models/Url.js";
import redisClient from "../config/redis.js";

// Helper function to generate a random 6-character short code
const generateRandomCode = (length = 6) => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// ==========================================
// 1. SHORTEN URL CONTROLLER
// ==========================================
export const shortenUrl = async (req, res) => {
  try {
    const { originalUrl, customCode, tags } = req.body;

    // Check if originalUrl is provided
    if (!originalUrl) {
      return res.status(400).json({ message: "Original URL is required" });
    }

    let urlCode;

    // Custom URL Code logic
    if (customCode) {
      const trimmedCode = customCode.trim();
      
      // Ensure custom code has no spaces or special characters for URL safety
      if (!/^[a-zA-Z0-9-_]+$/.test(trimmedCode)) {
        return res.status(400).json({
          message: "Custom code can only contain alphanumeric characters, hyphens, and underscores",
        });
      }

      // Check if custom URL code already exists in DB
      const existingUrl = await Url.findOne({ urlCode: trimmedCode });
      if (existingUrl) {
        return res.status(400).json({ message: "Custom URL code is already taken" });
      }
      urlCode = trimmedCode;
    } else {
      // Generate a unique random code
      let isUnique = false;
      while (!isUnique) {
        urlCode = generateRandomCode();
        const codeCheck = await Url.findOne({ urlCode });
        if (!codeCheck) isUnique = true;
      }
    }

    // Build the shortUrl string
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
    const shortUrl = `${baseUrl}/api/url/${urlCode}`;

    // Create and save to MongoDB (associating with authenticated user and storing tags)
    const newUrl = await Url.create({
      originalUrl,
      shortUrl,
      urlCode,
      tags: tags || [],
      createdBy: req.user?.id, // Populated by authMiddleware
    });

    // Cache the URL mapping in Redis immediately for 24 hours to speed up initial visits
    await redisClient.set(
      `url:${urlCode}`,
      JSON.stringify(newUrl),
      { EX: 86400 } // Expires in 24 hours
    );

    res.status(201).json({
      message: "URL shortened successfully",
      data: newUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Error shortening URL", error: error.message });
  }
};

// ==========================================
// 2. REDIRECT URL CONTROLLER (WITH REDIS CACHING)
// ==========================================
export const redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;

    // STEP A: Try to fetch the URL code from Redis cache
    const cachedData = await redisClient.get(`url:${code}`);

    if (cachedData) {
      console.log("Redis Cache Hit!");
      const urlDoc = JSON.parse(cachedData);

      // Increment click count in MongoDB in background (non-blocking)
      Url.updateOne({ urlCode: code }, { $inc: { clicks: 1 } }).catch((err) =>
        console.error("Error updating clicks async:", err)
      );

      // Track age-based clicks in Redis
      const isNew = (Date.now() - new Date(urlDoc.createdAt).getTime()) < 24 * 60 * 60 * 1000;
      const statsKey = isNew ? "stats:clicks:new" : "stats:clicks:old";
      redisClient.incr(statsKey).catch((err) => console.error("Redis stats error:", err));

      // Redirect immediately to the original destination
      return res.redirect(urlDoc.originalUrl);
    }

    // STEP B: Redis Cache Miss - Query MongoDB
    console.log("Redis Cache Miss! Fetching from MongoDB...");
    const urlDoc = await Url.findOne({ urlCode: code });

    if (!urlDoc) {
      return res.status(404).send("<h1>Error 404: URL not found</h1>");
    }

    // Cache the URL document in Redis for future hits (expires in 24 hours)
    await redisClient.set(`url:${code}`, JSON.stringify(urlDoc), { EX: 86400 });

    // Update click count in MongoDB
    urlDoc.clicks += 1;
    await urlDoc.save();

    // Track age-based clicks in Redis
    const isNew = (Date.now() - new Date(urlDoc.createdAt).getTime()) < 24 * 60 * 60 * 1000;
    const statsKey = isNew ? "stats:clicks:new" : "stats:clicks:old";
    await redisClient.incr(statsKey).catch((err) => console.error("Redis stats error:", err));

    // Redirect to original URL
    return res.redirect(urlDoc.originalUrl);
  } catch (error) {
    res.status(500).send(`<h1>Server Error</h1><p>${error.message}</p>`);
  }
};

// ==========================================
// 3. USER STORAGE & TAG RETRIEVAL CONTROLLER
// ==========================================
export const getUserUrls = async (req, res) => {
  try {
    // Query URLs created by the currently logged-in user
    const query = { createdBy: req.user.id };

    // Tag filtering function (e.g. GET /api/url/my-urls?tag=work)
    if (req.query.tag) {
      query.tags = req.query.tag.trim();
    }

    const urls = await Url.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      message: "User URLs retrieved successfully",
      count: urls.length,
      data: urls,
    });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving user URLs", error: error.message });
  }
};

// ==========================================
// 4. GET URL CLICK STATISTICS
// ==========================================
export const getUrlStats = async (req, res) => {
  try {
    let newClicks = await redisClient.get("stats:clicks:new");
    let oldClicks = await redisClient.get("stats:clicks:old");

    if (newClicks === null || oldClicks === null) {
      console.log("Redis stats cache empty! Rebuilding stats from MongoDB...");
      const urls = await Url.find({});
      let newCount = 0;
      let oldCount = 0;
      
      const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
      urls.forEach((url) => {
        const isNew = new Date(url.createdAt).getTime() > oneDayAgo;
        if (isNew) {
          newCount += url.clicks;
        } else {
          oldCount += url.clicks;
        }
      });

      await redisClient.set("stats:clicks:new", newCount.toString());
      await redisClient.set("stats:clicks:old", oldCount.toString());
      newClicks = newCount;
      oldClicks = oldCount;
    } else {
      newClicks = parseInt(newClicks, 10);
      oldClicks = parseInt(oldClicks, 10);
    }

    res.status(200).json({
      message: "Statistics retrieved successfully",
      data: {
        newClicks,
        oldClicks,
        totalClicks: newClicks + oldClicks,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving statistics", error: error.message });
  }
};

import jwt from "jsonwebtoken";

// ===================================================
// MIDDLEWARE: VERIFY JWT TOKEN
// ===================================================
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check if authorization header exists and starts with "Bearer"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Extract token from header (e.g., "Bearer eyJhbGciOi...")
      token = req.headers.authorization.split(" ")[1];
    }

    // If there is no token, deny access
    if (!token) {
      return res.status(401).json({ message: "Access Denied: No Token Provided" });
    }

    // Verify token validity using JWT_SECRET
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback_secret"
    );

    // Attach decoded user info (usually contains user id) to the request object
    req.user = decoded;

    // Proceed to the next middleware or controller function
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or Expired Token", error: error.message });
  }
};

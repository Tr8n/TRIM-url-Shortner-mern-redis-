import express from "express";
import { signup, login } from "../controller/authController.js";

const router = express.Router();

// ==========================================
// ROUTE STRUCTURE FOR USER AUTHENTICATION
// ==========================================
 
// Route: POST /api/auth/signup
// Description: Register a new user
router.post("/signup", signup);

// Route: POST /api/auth/login
// Description: Authenticate user and return token
router.post("/login", login);

export default router;

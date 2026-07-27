import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ==========================================
// 1. SIGNUP CONTROLLER
// ==========================================
export const signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Check if both email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Check if the user already exists in the database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Hash the password securely before saving (10 rounds of salt)
    const saltRounds = Number(process.env.saltRounds) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Save the new user into the database
    const now = new Date();
    const newUser = await User.create({
      email,
      password: hashedPassword,
      name,
      lastLogin: now,
      loginStreak: 1,
      loginHistory: [now],
    });

    // Generate a JWT Token containing user ID
    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET || "fallback_secret",
      { expiresIn: "7d" } // Token expires in 7 days
    );

    // Send success response with token and user info (excluding password)
    res.status(201).json({
      message: "User signed up successfully",
      token,
      user: {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name,
        loginStreak: newUser.loginStreak,
        lastLogin: newUser.lastLogin,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error in signup", error: error.message });
  }
};

// ==========================================
// 2. LOGIN CONTROLLER
// ==========================================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if both email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find the user by their email address
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare the provided password with the hashed password stored in the database
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compute and update login streak
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!user.lastLogin) {
      user.loginStreak = 1;
    } else {
      const last = new Date(user.lastLogin);
      const lastLoginDate = new Date(last.getFullYear(), last.getMonth(), last.getDate());
      const diffTime = today.getTime() - lastLoginDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        user.loginStreak += 1;
      } else if (diffDays > 1) {
        user.loginStreak = 1;
      }
      // If diffDays === 0, keep current streak
    }
    user.lastLogin = now;
    user.loginHistory.push(now);
    await user.save();

    // Generate a JWT Token containing user ID
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "fallback_secret",
      { expiresIn: "7d" }
    );

    // Send success response with token and user info (excluding password)
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        loginStreak: user.loginStreak,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error in login", error: error.message });
  }
};

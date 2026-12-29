
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getProfile,
    sendResetOTP,
    resetPassword
} = require("../controllers/authController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Registration and Login
router.post("/register", register);
router.post("/login", login);

// User Profile
router.get("/profile", protect, getProfile);

// Forgot Password OTP
router.post("/forgot-password", sendResetOTP);
router.post("/reset-password", resetPassword);

// Admin Route
router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.json({ message: "Welcome Admin Dashboard" });
    }
);

module.exports = router;

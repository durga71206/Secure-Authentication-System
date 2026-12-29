
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// Gmail transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Register User
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Register error:", error);
        res.status(500).json({ message: "Registration failed" });
    }
};

// Login User
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Login failed" });
    }
};

// Get Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password -otp -otpExpiry");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Profile fetched successfully",
            user
        });
    } catch (error) {
        console.error("Profile error:", error);
        res.status(500).json({
            message: "Unable to fetch profile"
        });
    }
};

// Send Password Reset OTP
exports.sendResetOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(404).json({
                message: "No account found with this email"
            });
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        user.otp = await bcrypt.hash(otp, 10);
        user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
        await user.save();

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "SecureAuth - Password Reset OTP",
                text: `Your password reset OTP is ${otp}. It expires in 5 minutes. Do not share this OTP.`
            });
        } catch (mailError) {
            console.error("Email error:", mailError);

            user.otp = null;
            user.otpExpiry = null;
            await user.save();

            return res.status(500).json({
                message: "Email could not be sent. Check Gmail configuration."
            });
        }

        res.json({
            message: "OTP sent successfully. Check your email."
        });
    } catch (error) {
        console.error("OTP error:", error);
        res.status(500).json({
            message: "Unable to send OTP"
        });
    }
};

// Reset Password
exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.status(400).json({
                message: "Email, OTP and new password are required"
            });
        }

        if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                message: "Enter a valid 6-digit OTP"
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user || !user.otp || !user.otpExpiry) {
            return res.status(400).json({
                message: "Invalid or expired OTP"
            });
        }

        if (user.otpExpiry < new Date()) {
            user.otp = null;
            user.otpExpiry = null;
            await user.save();

            return res.status(400).json({
                message: "OTP expired. Request a new OTP."
            });
        }

        const isOTPValid = await bcrypt.compare(otp, user.otp);

        if (!isOTPValid) {
            return res.status(400).json({
                message: "Incorrect OTP"
            });
        }

        user.password = await bcrypt.hash(newPassword, 12);
        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        res.json({
            message: "Password reset successful. Please login."
        });
    } catch (error) {
        console.error("Reset password error:", error);
        res.status(500).json({
            message: "Password reset failed"
        });
    }
};

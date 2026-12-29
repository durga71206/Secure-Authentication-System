
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";
import axios from "axios";
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  LogOut
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api/auth";

// Reusable authentication layout
function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo">
          <ShieldCheck size={35} />
        </div>
        <h2>SecureAuth</h2>
        {children}
        <div className="security-note">
          <ShieldCheck size={16} />
          Your account security is our priority.
        </div>
      </div>
    </div>
  );
}

// Login Page
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API}/login`, {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1>Welcome Back</h1>
      <p className="subtitle">Login to your account</p>

      <form onSubmit={handleLogin}>
        <label>Email Address</label>
        <div className="input-wrap">
          <Mail size={18} />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label>Password</label>
        <div className="input-wrap">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="forgot-link">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      <p className="bottom-text">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </AuthLayout>
  );
}

// Register Page
function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API}/register`, {
        name,
        email,
        password
      });

      setMessage(res.data.message || "Registration successful!");
      setTimeout(() => navigate("/"), 1200);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1>Create Account</h1>
      <p className="subtitle">Register to get started</p>

      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <div className="input-wrap">
          <User size={18} />
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <label>Email Address</label>
        <div className="input-wrap">
          <Mail size={18} />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <label>Password</label>
        <div className="input-wrap">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Minimum 8 characters"
            minLength="8"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      <p className="bottom-text">
        Already have an account? <Link to="/">Login</Link>
      </p>
    </AuthLayout>
  );
}

// Forgot Password Page
function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API}/forgot-password`, {
        email
      });

      setMessage(
        res.data.message || "OTP request submitted. Check your email."
      );
      setOtpSent(true);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to send OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API}/reset-password`, {
        email,
        otp,
        newPassword
      });

      setMessage(res.data.message || "Password reset successful!");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Password reset failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1>Forgot Password?</h1>
      <p className="subtitle">
        Reset your account password securely
      </p>

      {!otpSent ? (
        <form onSubmit={sendOTP}>
          <label>Email Address</label>
          <div className="input-wrap">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={resetPassword}>
          <label>Email Address</label>
          <input type="email" value={email} readOnly />

          <label>Enter OTP</label>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            maxLength="6"
            pattern="[0-9]{6}"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            required
          />

          <label>New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            minLength="8"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Reset Password"}
          </button>
        </form>
      )}

      {message && <p className="message">{message}</p>}

      <p className="bottom-text">
        <Link to="/">Back to Login</Link>
      </p>
    </AuthLayout>
  );
}

// Dashboard Page
function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("Loading profile...");

  React.useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get(`${API}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => {
        setUser(res.data.user || res.data);
        setMessage("");
      })
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <h2><ShieldCheck size={25} /> SecureAuth</h2>
        <button onClick={logout}>
          <LogOut size={17} /> Logout
        </button>
      </nav>

      <div className="dashboard-card">
        <ShieldCheck size={50} />
        <h1>Welcome to Dashboard!</h1>
        {message && <p>{message}</p>}

        {user && (
          <div className="profile-details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        )}

        <p>Your account is protected by SecureAuth.</p>
      </div>
    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

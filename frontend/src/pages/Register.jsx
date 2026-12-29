
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ShieldCheck, User, Mail, Lock } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Password strength checker
  const passwordStrength =
    form.password.length === 0
      ? ""
      : form.password.length < 8
      ? "Weak"
      : form.password.length >= 12 &&
        /[A-Z]/.test(form.password) &&
        /[a-z]/.test(form.password) &&
        /[0-9]/.test(form.password) &&
        /[^A-Za-z0-9]/.test(form.password)
      ? "Strong"
      : "Medium";

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.password.length < 8) {
      setMessage("Password must contain at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      setMessage(response.data.message || "Registration successful!");

      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="brand-icon">
          <ShieldCheck size={32} />
        </div>

        <h1>Create Account</h1>
        <p className="subtitle">Register for secure access</p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>
          <div className="input-wrap">
            <User size={18} />
            <input
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="input-wrap">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="input-wrap">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </div>

          {/* Password Strength Checker */}
          {form.password && (
            <div
              className={`password-strength ${passwordStrength.toLowerCase()}`}
            >
              Password Strength: <strong>{passwordStrength}</strong>
              <div className="strength-track">
                <div
                  className={`strength-fill ${passwordStrength.toLowerCase()}`}
                ></div>
              </div>
            </div>
          )}

          <button className="primary-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        {message && <p className="message">{message}</p>}

        <p className="switch-text">
          Already have an account? <Link to="/">Login</Link>
        </p>

        <div className="security-note">
          🔐 Your password is securely hashed
        </div>

      </div>
    </div>
  );
}

export default Register;

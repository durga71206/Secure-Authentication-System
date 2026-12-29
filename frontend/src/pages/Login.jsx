
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ShieldCheck, Mail, Lock, Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-icon"><ShieldCheck size={32} /></div>
        <h1>Welcome Back</h1>
        <p className="subtitle">Login to your secure account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <div className="input-wrap">
            <Mail size={18} />
            <input type="email" placeholder="Enter email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <label>Password</label>
          <div className="input-wrap">
            <Lock size={18} />
            <input type={show ? "text" : "password"} placeholder="Enter password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" className="eye-btn" onClick={() => setShow(!show)}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="forgot-row">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button className="primary-btn">Login Securely</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="switch-text">
          Don't have an account? <Link to="/register">Create Account</Link>
        </p>
        <div className="security-note">🔒 Your account is protected</div>
      </div>
    </div>
  );
}

export default Login;

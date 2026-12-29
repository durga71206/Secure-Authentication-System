
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Mail, ArrowLeft } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      "Password reset service is not connected yet. OTP backend setup is required."
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-icon">
          <ShieldCheck size={32} />
        </div>

        <h1>Forgot Password?</h1>
        <p className="subtitle">
          Enter your registered email address
        </p>

        <form onSubmit={handleSubmit}>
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

          <button className="primary-btn">
            Continue
          </button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="switch-text">
          <Link to="/">
            <ArrowLeft size={15} /> Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ShieldCheck, User, Mail, Lock, CheckCircle, Clock
} from "lucide-react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, [navigate]);

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-content">
        <div className="welcome-section">
          <span className="welcome-icon">
            <ShieldCheck size={32} />
          </span>
          <h1>Welcome, {user?.name || "User"}!</h1>
          <p>Your secure account dashboard</p>
        </div>

        {user ? (
          <>
            <div className="profile-card">
              <h2>Account Information</h2>

              <div className="profile-item">
                <User />
                <div>
                  <small>Full Name</small>
                  <strong>{user.name}</strong>
                </div>
              </div>

              <div className="profile-item">
                <Mail />
                <div>
                  <small>Email Address</small>
                  <strong>{user.email}</strong>
                </div>
              </div>

              <div className="profile-item">
                <Lock />
                <div>
                  <small>Account Role</small>
                  <strong>{user.role}</strong>
                </div>
              </div>

              <div className="profile-item">
                <CheckCircle />
                <div>
                  <small>Verification Status</small>
                  <strong>{user.isVerified ? "Verified" : "Pending"}</strong>
                </div>
              </div>
            </div>

            <div className="security-card">
              <ShieldCheck size={28} />
              <div>
                <h3>Security Status</h3>
                <p>JWT protected account session</p>
              </div>
            </div>
          </>
        ) : (
          <p className="loading-text">
            <Clock size={18} /> Loading your profile...
          </p>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

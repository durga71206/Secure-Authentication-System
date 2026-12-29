
import { useNavigate } from "react-router-dom";
import { ShieldCheck, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <ShieldCheck size={26} />
        SecureAuth
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={17} />
        Logout
      </button>
    </nav>
  );
}

export default Navbar;

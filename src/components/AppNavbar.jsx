import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="dash-nav">
      <Link to="/dashboard" className="dash-logo" style={{ textDecoration: "none" }}>TenantTrails</Link>

      <div className="dash-search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="dash-search"
          type="text"
          placeholder="Search apartments by address or neighbourhood..."
          readOnly
        />
      </div>

      <div className="dash-user">
        <Link to="/profile" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div className="user-avatar">{initials}</div>
          <span className="user-name">{user?.name}</span>
        </Link>
        <button className="btn-signout" onClick={handleLogout}>Sign out</button>
      </div>
    </header>
  );
}

export default AppNavbar;

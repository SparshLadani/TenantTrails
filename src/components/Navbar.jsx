import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">TenantTrails</div>
      <div className="navbar-actions">
        <Link to="/login" className="navbar-link">Sign In</Link>
        <Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link>
      </div>
    </nav>
  );
}

export default Navbar;

import "./Dashboard.css";
import { apartments, neighbourhoods } from "../data/mockData";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function StarRating({ rating }) {
  return (
    <div className="star-rating" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= Math.floor(rating)
              ? "star star-full"
              : star - rating < 1
              ? "star star-half"
              : "star star-empty"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ApartmentCard({ apartment }) {
  return (
    <div className="apt-card">
      <div
        className="apt-card-image"
        style={apartment.image ? {
          backgroundImage: `url(${apartment.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        } : {}}
      >
        <span className="apt-rating-badge">
          <span className="badge-star">★</span>
          {apartment.rating.toFixed(1)}
        </span>
      </div>
      <div className="apt-card-body">
        <h3 className="apt-name">{apartment.name}</h3>
        <p className="apt-address">
          <span className="pin-icon">📍</span>
          {apartment.address} · {apartment.neighbourhood}
        </p>
        <div className="apt-tags">
          {apartment.tags.map((tag) => (
            <span key={tag} className="apt-tag">{tag}</span>
          ))}
        </div>
        <div className="apt-card-footer">
          <span className="apt-review-count">{apartment.reviewCount} reviews</span>
          <StarRating rating={apartment.rating} />
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const {user, logout} = useAuth();
  const navigate = useNavigate();

  const [search, setSearch ] = useState("");
  const [selectedNeighbourhood, setNeighbourhood ] = useState("All Neighbourhoods");
  const [sortBy, setSortBy ] = useState("Highest Rated");

  const initials = user?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  let filtered = apartments.filter(apt => {
    const matchSearch = apt.name.toLowerCase().includes(search.toLowerCase()) ||
                        apt.address.toLowerCase().includes(search.toLowerCase());
    const matchNeighbourhood = selectedNeighbourhood === "All Neighbourhoods" ||
                                apt.neighbourhood === selectedNeighbourhood;
    return matchSearch && matchNeighbourhood;
  });

  if (sortBy === "Highest Rated") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sortBy === "Most Reviews")  filtered = [...filtered].sort((a, b) => b.reviewCount - a.reviewCount);
  if (sortBy === "A-Z")           filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="dashboard">
      {/* ── Dashboard Navbar ── */}
      <header className="dash-nav">
        <span className="dash-logo">TenantTrails</span>

        <div className="dash-search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="dash-search"
            type="text"
            placeholder="Search apartments by address or neighbourhood..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="dash-user">
          <Link to="/profile" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <div className="user-avatar">{initials}</div>
            <span className="user-name">{user.name}</span>
          </Link>
          <button className="btn-signout" onClick={handleLogout}>Sign out</button>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="dash-main">
        <div className="dash-hero">
          <h1 className="dash-heading">Apartments in Halifax</h1>
          <p className="dash-subheading">Honest reviews from real tenants. Read before you rent.</p>

          <div className="dash-stats">
            <span className="stat-pill">{apartments.length} apartments</span>
            <span className="stat-pill">
              {apartments.reduce((sum, a) => sum + a.reviewCount, 0)} reviews
            </span>
            <span className="stat-pill">{neighbourhoods.length} neighbourhoods</span>
          </div>
        </div>

        {/* ── Filters ── */}
        <div className="dash-filters">
          <select 
          className="filter-select" 
          value={selectedNeighbourhood}
          onChange={(e) => setNeighbourhood(e.target.value)}
          >
            <option value="All Neighbourhoods">All Neighbourhoods</option>
            {neighbourhoods.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>

          <select 
          className="filter-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}>
            <option value="Highest Rated">Highest Rated</option>
            <option value="Most Reviews">Most Reviews</option>
            <option value="A-Z">A–Z</option>
          </select>
        </div>

        {/* ── Apartment grid ── */}
        <div className="apt-grid">
          {filtered.map((apt) => (
            <Link key={apt.id} to={`/apartment/${apt.id}`} style={{ textDecoration: "none" }}>
              <ApartmentCard apartment={apt} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

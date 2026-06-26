import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppNavbar from "../components/AppNavbar";
import ApartmentHeader from "../components/ApartmentHeader";
import AISummary from "../components/AISummary";
import ReviewCard from "../components/ReviewCard";
import ReviewDialog from "../components/ReviewDialog";
import "./ApartmentDetail.css";

const API = import.meta.env.VITE_API_URL;

function optimized(url) {
  return url.replace("/upload/", "/upload/f_auto,q_auto,w_500/");
}

function ApartmentDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [apartment, setApartment] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showReview, setShowReview] = useState(false);

  function loadReviews() {
    fetch(`${API}/api/apartments/${id}/reviews`, { credentials: "include" })
      .then((r) => r.json())
      .then(setReviews);
  }

  useEffect(() => {
    fetch(`${API}/api/apartments/${id}`, { credentials: "include" })
      .then((r) => r.json())
      .then(setApartment);
    loadReviews();
  }, [id]);

  async function handleSubmit({ rating, body }) {
    await fetch(`${API}/api/apartments/${id}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ rating, body }),
    });
    loadReviews();
    setShowReview(false);
  }

  if (!apartment) return <p style={{ padding: "2rem" }}>Loading...</p>;

  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="detail-page">
      <AppNavbar />
      <main className="detail-main">
        <Link to="/dashboard" className="detail-back">← Back to all apartments</Link>

        <div className="detail-layout">
          {/* ── Left column ── */}
          <div className="detail-col-main">
            <ApartmentHeader apartment={apartment} />
            {apartment.image && (
              <img
                src={optimized(apartment.image)}
                alt={apartment.name}
                loading="lazy"
                style={{ width: "100%", borderRadius: "8px", marginBottom: "1rem" }}
              />
            )}

            {apartment.ai_summary && (
              <AISummary summary={apartment.ai_summary} issues={apartment.ai_issues} />
            )}

            <div className="detail-reviews-header">
              <h2>Reviews ({reviews.length})</h2>
              <button className="btn-write-review" onClick={() => setShowReview(true)}>
                + Write a Review
              </button>
            </div>

            <div className="reviews-list">
              {reviews.length === 0 && (
                <p className="no-reviews">No reviews yet. Be the first!</p>
              )}
              {reviews.map((r) => (
                <ReviewCard
                  key={r.id}
                  rating={r.rating}
                  body={r.body}
                  date={r.date}
                  author={r.author}
                />
              ))}
            </div>
          </div>

          {/* ── Right sidebar ── */}
          <aside className="detail-sidebar">
            <div className="sidebar-card">
              <h3 className="sidebar-heading">Property Info</h3>
              <div className="property-info-list">
                <div className="property-info-row">
                  <span className="property-info-label">Landlord</span>
                  <span className="property-info-value">{apartment.landlord}</span>
                </div>
                <div className="property-info-row">
                  <span className="property-info-label">Units</span>
                  <span className="property-info-value">{apartment.units}</span>
                </div>
                <div className="property-info-row">
                  <span className="property-info-label">Year built</span>
                  <span className="property-info-value">{apartment.built}</span>
                </div>
                <div className="property-info-row">
                  <span className="property-info-label">Neighbourhood</span>
                  <span className="property-info-value">{apartment.neighbourhood}</span>
                </div>
              </div>
            </div>

            <div className="sidebar-card">
              <h3 className="sidebar-heading">Rating Breakdown</h3>
              <div className="rating-breakdown">
                {breakdown.map(({ star, count }) => (
                  <div key={star} className="rating-bar-row">
                    <span className="rating-bar-label">{star} ★</span>
                    <div className="rating-bar-track">
                      <div
                        className="rating-bar-fill"
                        style={{
                          width: reviews.length
                            ? `${(count / reviews.length) * 100}%`
                            : "0%",
                        }}
                      />
                    </div>
                    <span className="rating-bar-count">{count}</span>
                  </div>
                ))}
              </div>
              <button className="btn-write-review-sidebar" onClick={() => setShowReview(true)}>
                Write a Review
              </button>
            </div>
          </aside>
        </div>

        {showReview && (
          <div className="modal-overlay" onClick={() => setShowReview(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <ReviewDialog
                onClose={() => setShowReview(false)}
                onSubmit={handleSubmit}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default ApartmentDetail;

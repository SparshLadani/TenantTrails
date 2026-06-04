import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apartments, reviews } from "../data/mockData";
import AppNavbar from "../components/AppNavbar";
import ApartmentHeader from "../components/ApartmentHeader";
import AISummary from "../components/AISummary";
import ReviewCard from "../components/ReviewCard";
import ReviewDialog from "../components/ReviewDialog";
import "./ApartmentDetail.css";

function ApartmentDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const apartment = apartments.find((a) => a.id === Number(id));
  const [localReviews, setLocalReviews] = useState(
    reviews.filter((r) => r.aptId === apartment.id)
  );
  const [showReview, setShowReview] = useState(false);

  function handleSubmit({ rating, body }) {
    const newReview = {
      id: Date.now(),
      aptId: apartment.id,
      userId: user?.name || "You",
      rating,
      body,
      date: new Date().toISOString().split("T")[0],
    };
    setLocalReviews((prev) => [newReview, ...prev]);
  }

  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: localReviews.filter((r) => Math.round(r.rating) === star).length,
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

            {apartment.aiSummary && (
              <AISummary summary={apartment.aiSummary} issues={apartment.aiIssues} />
            )}

            <div className="detail-reviews-header">
              <h2>Reviews ({localReviews.length})</h2>
              <button className="btn-write-review" onClick={() => setShowReview(true)}>
                + Write a Review
              </button>
            </div>

            <div className="reviews-list">
              {localReviews.length === 0 && (
                <p className="no-reviews">No reviews yet. Be the first!</p>
              )}
              {localReviews.map((r) => (
                <ReviewCard
                  key={r.id}
                  rating={r.rating}
                  body={r.body}
                  date={r.date}
                  author={r.userId}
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
                  <span className="property-info-value">{apartment.yearBuilt}</span>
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
                          width: localReviews.length
                            ? `${(count / localReviews.length) * 100}%`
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
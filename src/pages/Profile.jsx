import { useAuth } from "../context/AuthContext";
import { reviews, apartments } from "../data/mockData";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import ReviewCard from "../components/ReviewCard";
import EditDialog from "../components/EditDialog";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myReviews, setMyReviews] = useState(
    reviews.filter((r) => r.userId === user.id)
  );
  const [editingReview, setEditingReview] = useState(null);

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  function handleDelete(reviewId) {
    setMyReviews((prev) => prev.filter((r) => r.id !== reviewId));
  }

  function handleSave(updated) {
    setMyReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }

  function getAptName(aptId) {
    return apartments.find((a) => a.id === aptId)?.name || "Unknown";
  }

  return (
    <div className="profile-page">
      <AppNavbar />
      <main className="profile-main">
        <Link to="/dashboard" className="detail-back">← Back to apartments</Link>

        <div className="profile-header-card">
          <div className="profile-header-left">
            <div className="profile-avatar">{initials}</div>
            <div>
              <h1>{user.name}</h1>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="profile-header-stats">
            <div className="profile-stat">
              <span className="profile-stat-number">{myReviews.length}</span>
              <span className="profile-stat-label">REVIEWS</span>
            </div>
          </div>
        </div>

        <h2 className="profile-reviews-heading">Your Reviews</h2>

        <div className="profile-reviews-list">
          {myReviews.length === 0 && (
            <p className="no-reviews">You haven't written any reviews yet.</p>
          )}
          {myReviews.map((r) => (
            <ReviewCard
              key={r.id}
              rating={r.rating}
              body={r.body}
              date={r.date}
              author={r.userId}
              aptName={getAptName(r.aptId)}
              onView={() => navigate(`/apartment/${r.aptId}`)}
              onEdit={() => setEditingReview(r)}
              onDelete={() => handleDelete(r.id)}
            />
          ))}
        </div>
      </main>

      {editingReview && (
        <div className="modal-overlay" onClick={() => setEditingReview(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <EditDialog
              review={editingReview}
              onClose={() => setEditingReview(null)}
              onSave={handleSave}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
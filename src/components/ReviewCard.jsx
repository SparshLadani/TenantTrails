import "./ReviewCard.css";
import StarRating from "./StarRating";

function ReviewCard({ rating, body, date, author, aptName, onDelete, onEdit, onView }) {
  const initials = author ? author.slice(0, 2).toUpperCase() : "?";
  const isProfileMode = !!aptName;

  if (isProfileMode) {
    return (
      <div className="review-card review-card--profile">
        <div className="review-card-profile-left">
          <span className="review-apt-name">{aptName}</span>
          <StarRating rating={rating} />
          <p className="review-body-truncated">{body}</p>
        </div>
        <div className="review-card-profile-actions">
          {onView && <button className="btn-action btn-view" onClick={onView}>View</button>}
          {onEdit && <button className="btn-action btn-edit" onClick={onEdit}>Edit</button>}
          {onDelete && <button className="btn-action btn-delete" onClick={onDelete}>Delete</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="review-card">
      <div className="review-card-top">
        <div className="review-avatar">{initials}</div>
        <div className="review-meta">
          <span className="review-author">{author}</span>
          <span className="review-date">{date}</span>
        </div>
        <div className="review-stars">
          <StarRating rating={rating} />
        </div>
      </div>
      <p className="review-body">{body}</p>
    </div>
  );
}

export default ReviewCard;
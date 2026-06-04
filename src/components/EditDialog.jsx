import { useState } from "react";
import "./ReviewDialog.css";

function EditDialog({ review, onClose, onSave }) {
  const [rating, setRating] = useState(review.rating);
  const [body, setBody] = useState(review.body);
  const [error, setError] = useState("");

  function handleSave() {
    if (rating === 0 || !body.trim()) {
      setError("Please select a rating and write a review.");
      return;
    }
    onSave({ ...review, rating, body });
    onClose();
  }

  return (
    <div className="review-dialog">
      <h2>Edit Review</h2>

      <p className="dialog-field-label">Your rating</p>
      <div className="star-input">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={n <= rating ? "filled" : ""}
            onClick={() => setRating(n)}
          >
            ★
          </span>
        ))}
      </div>
      <p className="dialog-star-count">{rating} of 5</p>

      <p className="dialog-field-label">Your review</p>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      {error && <p className="dialog-error">{error}</p>}

      <div className="dialog-actions">
        <button className="btn-cancel" onClick={onClose}>Cancel</button>
        <button className="btn-submit" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}

export default EditDialog;

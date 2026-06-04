import { useState } from "react";
import "./ReviewDialog.css";

function ReviewDialog({ onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (rating === 0 || !body.trim()) {
      setError("Please select a star rating and write a review.");
      return;
    }
    onSubmit({ rating, body });
    onClose();
  }

  return (
    <div className="review-dialog">
      <h2>Write a Review</h2>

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

      <textarea
        placeholder="Share your experience..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      {error && <p className="dialog-error">{error}</p>}

      <div className="dialog-actions">
        <button className="btn-cancel" onClick={onClose}>Cancel</button>
        <button className="btn-submit" onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default ReviewDialog;
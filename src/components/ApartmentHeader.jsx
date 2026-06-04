import "./ApartmentHeader.css";
import StarRating from "./StarRating";

function ApartmentHeader({ apartment }) {
  return (
    <div className="apt-header-card">
      <div className="apt-header-left">
        <h1 className="apt-header-name">{apartment.name}</h1>
        <p className="apt-header-address">
          📍 {apartment.address} · {apartment.neighbourhood}
        </p>
        {apartment.description && (
          <p className="apt-header-description">{apartment.description}</p>
        )}
      </div>
      <div className="apt-header-right">
        <span className="apt-header-score">{apartment.rating.toFixed(1)}</span>
        <StarRating rating={apartment.rating} />
        <span className="apt-header-review-count">{apartment.reviewCount} reviews</span>
      </div>
    </div>
  );
}

export default ApartmentHeader;
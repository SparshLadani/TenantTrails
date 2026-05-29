import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <span className="hero-badge">Launching in Halifax, Nova Scotia</span>
      <h1 className="hero-heading">
        Know what you're<br />
        signing before<br />
        you sign it.
      </h1>
      <p className="hero-subtitle">
        Read honest reviews from past tenants. See AI-generated summaries. Make informed decisions about where you live.
      </p>
      <div className="hero-buttons">
        <Link to="/signup" className="btn btn-primary">Create Free Account</Link>
        <Link to="/login" className="btn btn-outline">Sign In</Link>
      </div>
    </section>
  );
}

export default Hero;

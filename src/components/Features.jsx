import "./Features.css";

const features = [
  {
    icon: "⭐",
    title: "Verified Reviews",
    description: "Real ratings with photos and videos from past tenants.",
  },
  {
    icon: "🤖",
    title: "AI Summaries",
    description: "Key issues and sentiment extracted from every review.",
  },
  {
    icon: "💬",
    title: "Ask Questions",
    description: "Comment on reviews and get answers from past tenants.",
  },
];

function Features() {
  return (
    <section className="features">
      {features.map((feature, index) => (
        <div className="feature-card" key={index}>
          <span className="feature-icon">{feature.icon}</span>
          <h3 className="feature-title">{feature.title}</h3>
          <p className="feature-description">{feature.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Features;

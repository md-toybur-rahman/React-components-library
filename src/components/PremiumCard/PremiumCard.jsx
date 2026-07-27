import { useRef } from "react";
import "./PremiumCard.css";

const PremiumCard = () => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.02)
    `;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
  };

  return (
    <div className="premium-card-wrapper">
      <div
        ref={cardRef}
        className="premium-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="card-border"></div>

        <div className="card-glow"></div>

        <div className="card-shine"></div>

        <div className="card-content">

          <span className="card-badge">
            PREMIUM UI
          </span>

          <h2>
            Aurora Card
          </h2>

          <p>
            Build elegant modern interfaces with React,
            CSS and smooth interactions.
          </p>

          <button className="premium-btn">
            Explore →
          </button>

        </div>

        <span className="dot dot1"></span>
        <span className="dot dot2"></span>
        <span className="dot dot3"></span>
        <span className="dot dot4"></span>

      </div>
    </div>
  );
};

export default PremiumCard;
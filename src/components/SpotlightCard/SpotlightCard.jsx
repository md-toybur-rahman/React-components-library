import { useRef } from "react";
import "./SpotlightCard.css";

const SpotlightCard = () => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = ((centerY - y) / centerY) * 10;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    card.style.transform = `
      perspective(900px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.02)
    `;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--x", "50%");
    card.style.setProperty("--y", "50%");

    card.style.transform = `
      perspective(900px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div className="spotlight-wrapper">
      <div
        ref={cardRef}
        className="spotlight-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Mouse Spotlight */}
        <div className="spotlight-overlay"></div>

        {/* Animated Border */}
        <div className="animated-border"></div>

        {/* Glass Reflection */}
        <div className="glass-reflection"></div>

        {/* Content */}
        <div className="spotlight-content">
          <span className="badge">
            PREMIUM UI
          </span>

          <h2>
            Spotlight Card
          </h2>

          <p>
            Build beautiful interactive interfaces
            using React and modern CSS.
          </p>

          <button className="card-btn">
            Get Started
          </button>
        </div>

        {/* Floating Particles */}
        <span className="particle p1"></span>
        <span className="particle p2"></span>
        <span className="particle p3"></span>
        <span className="particle p4"></span>
        <span className="particle p5"></span>
      </div>
    </div>
  );
};

export default SpotlightCard;
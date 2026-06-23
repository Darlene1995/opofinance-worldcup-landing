import React from "react";
import "./FeatureCard.css";

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      {icon ? (
        <div className="feature-card__icon">
          <img src={icon} alt="" />
        </div>
      ) : null}
      <h3 className="feature-card__title">{title}</h3>
      {description ? (
        <p className="feature-card__description">{description}</p>
      ) : null}
    </div>
  );
}

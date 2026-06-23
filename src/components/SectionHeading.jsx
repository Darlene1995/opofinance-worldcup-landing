import React from "react";
import "./SectionHeading.css";

export default function SectionHeading({
  title,
  subtitle,
  muted = false,
  className = "",
  id,
}) {
  return (
    <div className={`section-heading ${className}`}>
      <h2
        id={id}
        className={
          muted ? "section-heading__title section-heading__title--muted" : "section-heading__title"
        }
      >
        {title}
      </h2>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </div>
  );
}

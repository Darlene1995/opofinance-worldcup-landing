import React from "react";
import "./Button.css";

/**
 * Reusable CTA button.
 *
 * variant:
 *  - "primary" -> white/grey gradient pill (main CTAs)
 *  - "accent"  -> solid blue pill (navbar CTA)
 *
 * size:
 *  - "lg" (default) | "md"
 */
export default function Button({
  children,
  variant = "primary",
  size = "lg",
  icon = null,
  as = "button",
  href,
  className = "",
  ...rest
}) {
  const Tag = as === "a" ? "a" : "button";
  const classes = ["btn", `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      className={classes}
      href={as === "a" ? href : undefined}
      type={as === "button" ? rest.type || "button" : undefined}
      {...rest}
    >
      <span className="btn__label">{children}</span>
      {icon ? <span className="btn__icon">{icon}</span> : null}
    </Tag>
  );
}

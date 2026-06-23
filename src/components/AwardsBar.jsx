import React from "react";
import "./AwardsBar.css";

const awards = [
  { year: "2025", label: "أفضل وسيط مبتكر في عالم الفوركس" },
  { year: "2024", label: "أفضل وسيط فوركس في مجال التكنولوجيا المالية" },
  { year: "2024", label: "أفضل وسيط فوركس في جميع أنحاء العالم" },
  { year: "2023", label: "وسيط الفوركس الأكثر ابتكارً" },
  { year: "2022", label: "أفضل وسيط فوركس" },
];

export default function AwardsBar() {
  return (
    <section className="awards" aria-labelledby="awards-heading">
      <h2 id="awards-heading" className="awards__title">
        جوائز إكسبو دبي
      </h2>

      <ul className="awards__list">
        {awards.map((award, index) => (
          <li key={`${award.year}-${index}`} className="awards__item">
            <span className="awards__label">{award.label}</span>
            <span className="awards__year">{award.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

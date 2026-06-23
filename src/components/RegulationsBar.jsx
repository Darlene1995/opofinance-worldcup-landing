import React from "react";
import { images } from "../assets";
import "./RegulationsBar.css";

const regulations = [
  { id: "asic", label: "مرخص من هيئة ASIC", icon: images.asic },
  {
    id: "fc",
    label: "عضو في اللجنة المالية الدولية",
    icon: images.financialCommission,
  },
  { id: "fsa", label: "مرخص من هيئة FSA", icon: images.fsa },
  { id: "fsca", label: "مرخص من هيئة FSCA", icon: images.fsca },
  {
    id: "tv",
    label: "وسيط مدرج في TradingView",
    icon: images.tradingview,
  },
];

export default function RegulationsBar() {
  return (
    <section className="regulations" aria-labelledby="regulations-heading">
      <h2 id="regulations-heading" className="regulations__title">
        التراخيص العالمية
      </h2>

      <ul className="regulations__list">
        {regulations.map((reg) => (
          <li key={reg.id} className="regulations__item">
            <span className="regulations__label">{reg.label}</span>
            <img
              className="regulations__icon"
              src={reg.icon}
              alt={reg.label}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

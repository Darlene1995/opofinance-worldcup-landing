import React from "react";
import { images } from "../assets";
import "./OfferSection.css";

const conditions = [
  { id: "new-deposits", label: "متاح للإيداعات الجديدة فقط" },
  { id: "limited-time", label: "فترة محدودة خلال الحملة" },
  { id: "target-countries", label: "في الدول المستهدفة فقط" },
];

export default function OfferSection() {
  return (
    <section className="offer" aria-labelledby="offer-heading">
      <div className="offer__inner">
        <div className="offer__coupon" aria-hidden="true">
          <img src={images.coupon} alt="" />
        </div>

        <div className="offer__content">
          <div className="offer__heading-group">
            <p className="offer__eyebrow">عرض حصري</p>
            <h2 id="offer-heading" className="offer__title">
              عرض الإيداع الأول:
              <br />
              <span className="offer__title-highlight">30% بونص</span> على
              أول إيداع لك
            </h2>
          </div>

          <ul className="offer__conditions">
            {conditions.map((condition) => (
              <li key={condition.id} className="offer__condition">
                <span>{condition.label}</span>
                <img
                  className="offer__condition-icon"
                  src={images.chevronIcon}
                  alt=""
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>

          <p className="offer__disclaimer">
            هذه المكافأة ليست وعداً بالربح ولا تقلل من مخاطر التداول.
            <br />
            التداول ينطوي على مخاطر، وقد يؤدي إلى خسارة جزء من رأس المال أو
            كامل رأس المال. يجب على كل عميل التداول وفقاً لمعرفته، خبرته،
            وقدرته على تحمل المخاطر
          </p>
        </div>
      </div>
    </section>
  );
}

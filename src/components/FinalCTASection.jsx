import React from "react";
import Button from "./Button";
import { images } from "../assets";
import "./FinalCTASection.css";

export default function FinalCTASection() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      <div className="final-cta__bg" aria-hidden="true">
        <img src={images.finalCtaBg} alt="" />
      </div>

      <div className="final-cta__content">
        <h2 id="final-cta-heading" className="final-cta__title">
          فرصتك تبدأ قبل نهاية كأس العالم
        </h2>
        <p className="final-cta__subtitle">
          سجّل الآن للحصول على وصول مجاني لمدة 30 يوماً إلى سلسلة سيكولوجية
          التداول
        </p>

        <div className="final-cta__badges">
          <span className="final-cta__badge">19/07/2026</span>
          <span className="final-cta__badge">30% بونــــص</span>
        </div>

        <Button variant="primary">احجز مقعدك بدون رسوم</Button>

        <p className="final-cta__disclaimer">
          محتوى تعليمي فقط — لا توجد توصيات تداول أو وعود بالربح — التداول
          ينطوي على مخاطر.
        </p>
      </div>
    </section>
  );
}

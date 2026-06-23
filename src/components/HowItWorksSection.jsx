import React from "react";
import "./HowItWorksSection.css";

const steps = [
  {
    number: 1,
    title: "تسجيل الدخول",
    description:
      "سجّل الآن للحصول على فرصة وصول حصري. التسجيل متاح لمدة أسبوع فقط، لذا اضغط على رابط التسجيل وكن من أوائل المسجلين.",
  },
  {
    number: 2,
    title: "وصول مجاني لمدة 30 يوماً",
    description:
      "سجّلوا الآن و استفيدوا من وصول مجاني إلى السلسلة لمدة 30 يوم.",
  },
  {
    number: 3,
    title: "بونص 30%",
    description:
      "سجّلوا في الدورة واحصلوا على بونص 30% على الإيداعات الجديدة. العرض ساري لفترة محدودة.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="how-it-works__title">
        <h2 id="how-it-works-heading">آلية التسجيل</h2>
        <p>عملية بسيطة من 3 خطوات للوصول إلى سلسلة سيكولوجية التداول.</p>
      </div>

      <ol className="how-it-works__steps">
        {steps.map((step) => (
          <li key={step.number} className="step-card">
            <div className="step-card__header">
              <p className="step-card__title">{step.title}</p>
              <span className="step-card__number" aria-hidden="true">
                {step.number}
              </span>
            </div>
            <p className="step-card__description">{step.description}</p>
          </li>
        ))}
      </ol>

      <p className="how-it-works__footnote">
        <span className="how-it-works__footnote-highlight">
          سجّل الآن واستفد من أولوية الاطلاع
        </span>{" "}
        على أحدث الدورات، والمحتوى التعليمي والعروض الحصرية.
      </p>
    </section>
  );
}

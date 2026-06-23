import React, { useState } from "react";
import { images } from "../assets";
import "./FAQSection.css";

const faqs = [
  {
    id: "faq-signals",
    icon: images.faqIconOpen,
    question: "هل تتضمن هذه السلسلة توصيات وإشارات تداول ؟",
    answer:
      "لا... هذه سلسلة تعليمية خاصة عن سيكولوجية التداول. تركز السلسلة على طريقة التفكير واتخاذ القرار تحت الضغط، وليس على التوصيات أو الإشارات.",
  },
  {
    id: "faq-learn",
    icon: images.faqIcon2,
    question: "ماذا سأتعلم من هذه السلسلة؟",
    answer:
      "ستتعلم كيف يفكر المتداولون المحترفون عند مواجهة الضغط، وكيف يتخذون قراراتهم بانضباط بدلاً من الانفعال.",
  },
  {
    id: "faq-experience",
    icon: images.faqIcon3,
    question: "هل أحتاج إلى خبرة سابقة في التداول؟",
    answer:
      "لا، السلسلة مصممة لتناسب المتداولين بمختلف مستويات الخبرة، من المبتدئين إلى المتقدمين.",
  },
  {
    id: "faq-benefit",
    icon: images.faqIcon4,
    question: "ما الاستفادة التي سأجنيها من تسجيلي الآن؟",
    answer:
      "التسجيل المبكر يمنحك وصولاً حصرياً لمدة 30 يوماً، وأولوية في الاطلاع على المحتوى والعروض القادمة.",
  },
  {
    id: "faq-deposit",
    icon: images.faqIcon5,
    question: "هل يجب أن أودع أموالاَ لمشاهدة السلسلة؟",
    answer:
      "لا، التسجيل في السلسلة التعليمية مجاني تماماً ولا يتطلب أي إيداع.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="faq__title">
        الأسئلة الأكثر شيوعاً
      </h2>

      <ul className="faq__list">
        {faqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <li key={item.id} className="faq-item">
              <button
                type="button"
                className="faq-item__trigger"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel`}
                id={`${item.id}-trigger`}
                onClick={() => toggle(item.id)}
              >
                <span className="faq-item__icon" aria-hidden="true">
                  <img src={item.icon} alt="" />
                </span>
                <span className="faq-item__question">{item.question}</span>
                <span
                  className={
                    isOpen
                      ? "faq-item__chevron faq-item__chevron--open"
                      : "faq-item__chevron"
                  }
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div
                  className="faq-item__panel"
                  id={`${item.id}-panel`}
                  role="region"
                  aria-labelledby={`${item.id}-trigger`}
                >
                  <hr className="faq-item__divider" />
                  <p className="faq-item__answer">{item.answer}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

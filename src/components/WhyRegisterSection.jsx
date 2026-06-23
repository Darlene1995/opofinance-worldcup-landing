import React from "react";
import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { images } from "../assets";
import "./WhyRegisterSection.css";

const items = [
  {
    id: "trusted",
    icon: images.whyRegister4,
    title: "سلسلة موثوقة",
    description:
      "السلسلة مستمدة من مصادر معتمدة في علم النفس و سيكولوجية التداول مع تركيز عملي على التطبيق و التنفيذ",
  },
  {
    id: "free",
    icon: images.whyRegister3,
    title: "بدون تكاليف",
    description:
      "التسجيل يمنحك فرصة حضور سلسلة تعليمية تخصصية بدون تكاليف او رسوم مالية",
  },
  {
    id: "exclusive",
    icon: images.whyRegister2,
    title: "وصول حصري",
    description:
      "ستحصل على وصول حصري لمدة 30 يوم لمشاهدة حلقات السلسلة حتى اخر ايام بطولة كأس العالم",
  },
  {
    id: "lessons",
    icon: images.whyRegister1,
    title: "10 دروس",
    description: "منهج متكامل لدراسة الجانب النفسي في التداول مع تمارين عملية",
  },
];

export default function WhyRegisterSection() {
  return (
    <section className="why-register" aria-labelledby="why-register-heading">
      <SectionHeading
        id="why-register-heading"
        title="ما الذي ستحصل عليه من التسجيل"
        className="why-register__heading"
      />

      <div className="why-register__grid">
        {items.map((item) => (
          <FeatureCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>

      <div className="why-register__banner">
        <p>وسيط مدرج في TradingView</p>
      </div>
    </section>
  );
}

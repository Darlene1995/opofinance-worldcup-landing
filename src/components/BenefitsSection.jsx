import React from "react";
import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";
import { images } from "../assets";
import "./BenefitsSection.css";

const benefits = [
  {
    id: "commitment",
    icon: images.benefit2,
    title: "لماذا يصعب الالتزام بالخطة؟",
  },
  {
    id: "losses",
    icon: images.benefit1,
    title: "فهم أسباب الخسارة",
  },
  {
    id: "mistakes",
    icon: images.benefit4,
    title: "ماذا يمكن أن نتعلم من أخطاءنا؟",
  },
  {
    id: "loss-impact",
    icon: images.benefit3,
    title: "لماذا تؤثر الخسارة أكثر من الربح؟",
  },
];

export default function BenefitsSection() {
  return (
    <section className="benefits" aria-labelledby="benefits-heading">
      <SectionHeading
        id="benefits-heading"
        title="ما الذي ستتعلمه من هذه الدورة؟"
        subtitle="دورة سيكولوجية التداول: بوابتك لفهم قراراتك في التداول"
      />

      <div className="benefits__grid">
        {benefits.map((item) => (
          <FeatureCard key={item.id} icon={item.icon} title={item.title} />
        ))}
      </div>
    </section>
  );
}

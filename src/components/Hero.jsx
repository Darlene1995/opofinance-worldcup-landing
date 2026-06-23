import React from "react";
import Button from "./Button";
import { images } from "../assets";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <div className="hero__visual" aria-hidden="true">
          <img src={images.heroSection} alt="" />
        </div>

        <div className="hero__content">
          <div className="hero__badges">
            <img src={images.heroBadges} alt="كأس العالم 2026" />
          </div>

          <h1 id="hero-heading" className="hero__title">
            كيف يتصرف عباقرة التداول ؟
          </h1>

          <p className="hero__description">
            سلسلة تعليمية و توعوية, الهدف أن تفهم كيف يتصرف كبار المتداولين
            عندما يتحرك السوق ضدهم ، والطرق التي يعتمدون عليها في السيطرة
            والانضباط.
          </p>

          <Button variant="primary">احجز مقعدك بدون رسوم</Button>

          <p className="hero__note">التسجيل متاح لمدة اسبوع فقط</p>
        </div>
      </div>
    </section>
  );
}

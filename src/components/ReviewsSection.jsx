import React, { useState } from "react";
import { images } from "../assets";
import "./ReviewsSection.css";

const reviews = [
  {
    id: "review-1",
    author: "shamskondori",
    date: "12 June 2026",
    rating: 5,
    text: `من حوالي 3 أشهر عم جرّب حساب الـ ECN على الذهب واليورو/دولار.
التنفيذ فعلاً ممتاز وسريع جداً، وما لاحظت أي تأخير بالتنفيذ.
السبريد ظل منخفض حتى خلال افتتاح جلسة نيويورك.
وكمان ربط الحساب مع TradingView سهّل عليّ الشغل بشكل كبير وخلى إدارة تداولاتي أسلس بكتير.`,
  },
];

export default function ReviewsSection() {
  const [activeReview, setActiveReview] = useState(0);

  const goPrev = () =>
    setActiveReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  const goNext = () =>
    setActiveReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));

  const current = reviews[activeReview];

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="reviews__heading">
        <h2 id="reviews-heading" className="reviews__title">
          تعرف على فريق opo
        </h2>
        <p className="reviews__subtitle">
          بناءً على تقييمات وتجارب العملاء عبر منصة TradingView الموثوقة.
        </p>
      </div>

      <div className="reviews__rating-card">
        <div className="reviews__rating-badge">
          <img src={images.starIcon} alt="" aria-hidden="true" />
          <span>3.9</span>
          <img src={images.checkIcon} alt="" aria-hidden="true" />
        </div>
        <p className="reviews__rating-text">
          ثقة العملاء لا تُبنى بالوعود… بل بالتجربة اليومية.
        </p>
        <div className="reviews__logo" aria-hidden="true">
          <img src={images.logoBase} alt="" />
        </div>
      </div>

      <div className="reviews__content">
        <div className="reviews__carousel">
          <article className="review-card">
            <header className="review-card__header">
              <div className="review-card__rating">
                <img src={images.fiveStars} alt={`${current.rating} من 5 نجوم`} />
                <span>{current.rating}</span>
              </div>
              <div className="review-card__meta">
                <p className="review-card__author">{current.author}</p>
                <p className="review-card__date">{current.date}</p>
              </div>
            </header>
            <p className="review-card__text">
              {current.text.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < current.text.split("\n").length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </article>

          <div className="reviews__controls">
            <button
              type="button"
              className="reviews__nav-btn"
              onClick={goPrev}
              aria-label="التقييم السابق"
            >
              <img src={images.chevronLeft} alt="" aria-hidden="true" />
            </button>

            <div className="reviews__indicators" role="tablist" aria-label="التقييمات">
              {reviews.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeReview}
                  aria-label={`تقييم ${index + 1}`}
                  className={
                    index === activeReview
                      ? "reviews__indicator reviews__indicator--active"
                      : "reviews__indicator"
                  }
                  onClick={() => setActiveReview(index)}
                />
              ))}
            </div>

            <button
              type="button"
              className="reviews__nav-btn"
              onClick={goNext}
              aria-label="التقييم التالي"
            >
              <img src={images.chevronRight} alt="" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="reviews__video">
          <button
            type="button"
            className="reviews__video-frame"
            aria-label="تشغيل فيديو فعاليات إكسبو دبي"
          >
            <img
              className="reviews__video-thumb"
              src={images.videoThumb}
              alt=""
            />
            <span className="reviews__play-button">
              <img src={images.playIcon} alt="" aria-hidden="true" />
            </span>
          </button>
          <p className="reviews__video-caption">
            لقطات من فعاليات اكسبو دبي ، حيث التقت خبراتنا مع تطلعات العملاء و
            الطامحين بمجال التداول ، مع جائزة جديدة لخزانة انجازاتنا كوسيط
            مالي قائم على الابتكار و الشفافية
          </p>
        </div>
      </div>
    </section>
  );
}

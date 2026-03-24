"use client";

import { useState, useEffect, useCallback } from "react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    text: "Egész életemben féltem a fogorvostól, de a DentArt csapata teljesen megváltoztatta a hozzáállásomat. Fájdalommentes kezelés, kedves személyzet – nem is tudtam, hogy ilyen is létezik!",
    name: "Kovács Anna",
    role: "Páciens 3 éve",
    initials: "KA",
    stars: 5,
  },
  {
    text: "Az implantátum beültetés simán és gyorsan ment. Dr. Nagy Ferenc rendkívül precíz munkát végzett. Mostanra teljesen olyan, mintha a sajátom lenne. Csak ajánlani tudom!",
    name: "Szabó Péter",
    role: "Páciens 5 éve",
    initials: "SP",
    stars: 5,
  },
  {
    text: "A fogfehérítés eredménye lenyűgöző volt – 6 árnyalattal fehérebb mosoly egyetlen alkalom alatt! A rendelő modern és barátságos, az egész élmény fantasztikus volt.",
    name: "Tóth Eszter",
    role: "Páciens 2 éve",
    initials: "TE",
    stars: 5,
  },
  {
    text: "Gyerekkorom óta ide járok. A családias hangulat és a magas szakmai színvonal egyszerre van jelen. A gyerekeimet is ide hozom, ők is imádják!",
    name: "Molnár László",
    role: "Páciens 10 éve",
    initials: "ML",
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  return (
    <section className="testimonials section-padding" id="velemenyek">
      <div className="container">
        <AnimatedSection className="text-center">
          <h2 className="section-title">Pácienseink Véleménye</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Büszkék vagyunk arra, hogy pácienseink elégedetten távoznak és
            szívesen ajánlanak minket.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div
            className="testimonials-wrapper"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div
              className="testimonials-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, index) => (
                <div className="testimonial-card" key={index}>
                  <div className="testimonial-quote-icon">&ldquo;</div>
                  <div className="testimonial-stars">
                    {"★".repeat(t.stars)}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.initials}</div>
                    <div className="testimonial-author-info">
                      <div className="testimonial-author-name">{t.name}</div>
                      <div className="testimonial-author-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-nav">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot ${index === current ? "active" : ""}`}
                onClick={() => {
                  setCurrent(index);
                  setIsAutoPlaying(false);
                  setTimeout(() => setIsAutoPlaying(true), 8000);
                }}
                aria-label={`Vélemény ${index + 1}`}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

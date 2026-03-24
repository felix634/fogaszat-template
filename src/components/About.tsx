"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div ref={ref} className="about-stat-number">
      {count.toLocaleString("hu-HU")}
      {suffix}
    </div>
  );
}

export default function About() {
  return (
    <section className="section-padding" id="rolunk">
      <div className="container">
        <div className="about-grid">
          <AnimatedSection direction="left">
            <div className="about-image-container">
              <div className="about-image">
                <Image
                  src="/images/hero.png"
                  alt="Modern fogászati rendelő"
                  width={600}
                  height={450}
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                />
              </div>
              <div className="about-image-accent" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="about-tag">🏥 Rólunk</div>
            <h2 className="about-title">
              Több mint 15 éve a páciensek szolgálatában
            </h2>
            <p className="about-text">
              A DentArt Fogászat 2009 óta nyújt prémium fogászati
              szolgáltatásokat Budapest szívében. Rendelőnkben a legmodernebb
              eszközökkel és anyagokkal dolgozunk, hogy pácienseink a lehető
              legjobb ellátásban részesüljenek.
            </p>

            <div className="about-features">
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                Fájdalommentes kezelés
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                Garancia minden munkára
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                Rugalmas fizetési lehetőségek
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                Ingyenes konzultáció
              </div>
            </div>

            <div className="about-stats">
              <div className="about-stat">
                <AnimatedCounter target={15} suffix="+" />
                <div className="about-stat-label">Év tapasztalat</div>
              </div>
              <div className="about-stat">
                <AnimatedCounter target={10000} suffix="+" />
                <div className="about-stat-label">Elégedett páciens</div>
              </div>
              <div className="about-stat">
                <AnimatedCounter target={25000} suffix="+" />
                <div className="about-stat-label">Elvégzett kezelés</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

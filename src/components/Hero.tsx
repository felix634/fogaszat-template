"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
}

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 10,
        duration: Math.random() * 10 + 10,
      }))
    );
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <Image
          src="/images/hero.png"
          alt="Modern fogászati rendelő"
          fill
          className="hero-bg-image"
          priority
        />
      </div>
      <div className="hero-overlay" />

      <div className="hero-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="hero-particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="hero-badge-dot" />
            Prémium fogászati ellátás
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Mosolyogjon
            <br />
            <span className="hero-title-accent">magabiztosan.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            A legmodernebb technológiával és több évtizedes tapasztalattal
            gondoskodunk mosolya szépségéről és egészségéről.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <a href="#kapcsolat" className="btn-primary">
              Időpontfoglalás →
            </a>
            <a href="#szolgaltatasok" className="btn-secondary">
              Szolgáltatásaink
            </a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <div>
              <div className="hero-stat-number">15+</div>
              <div className="hero-stat-label">Év tapasztalat</div>
            </div>
            <div>
              <div className="hero-stat-number">10K+</div>
              <div className="hero-stat-label">Elégedett páciens</div>
            </div>
            <div>
              <div className="hero-stat-number">98%</div>
              <div className="hero-stat-label">Elégedettség</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="hero-image-wrapper">
            <Image
              src="/images/hero.png"
              alt="Modern fogászati rendelő"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className="hero-image-decoration" />
          </div>

          <motion.div
            className="hero-floating-card card-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            <span className="floating-card-icon">⭐</span>
            <div>
              <div className="floating-card-text">4.9/5 Értékelés</div>
              <div className="floating-card-subtext">Google Reviews</div>
            </div>
          </motion.div>

          <motion.div
            className="hero-floating-card card-2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <span className="floating-card-icon">🏆</span>
            <div>
              <div className="floating-card-text">Az Év Rendelője</div>
              <div className="floating-card-subtext">2024 díjnyertes</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Görgessen</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

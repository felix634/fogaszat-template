"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleMouseDown = useCallback(() => {
    isDragging.current = true;
  }, []);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current) return;
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging.current) return;
      updatePosition(e.touches[0].clientX);
    },
    [updatePosition]
  );

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <section className="before-after section-padding" id="eredmenyek">
      <div className="container">
        <AnimatedSection className="text-center">
          <h2 className="section-title">Eredményeink</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Húzza a csúszkát és láthatja a kezelés előtti és utáni
            különbséget.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div
            className="ba-container"
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            <div className="ba-image ba-before">
              <Image
                src="/images/before.png"
                alt="Kezelés előtt"
                fill
                style={{ objectFit: "cover" }}
                draggable={false}
              />
            </div>

            <div
              className="ba-image ba-after"
              style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
            >
              <Image
                src="/images/after.png"
                alt="Kezelés után"
                fill
                style={{ objectFit: "cover" }}
                draggable={false}
              />
            </div>

            <div
              className="ba-slider"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="ba-slider-handle">⟷</div>
            </div>

            <div className="ba-label ba-label-before">Előtte</div>
            <div className="ba-label ba-label-after">Utána</div>
          </div>

          <div className="ba-instruction">
            ← Húzza a csúszkát jobbra-balra →
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

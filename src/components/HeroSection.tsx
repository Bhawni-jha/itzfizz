"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CarSVG from "@/components/CarSVG";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "98%", label: "Customer Satisfaction" },
  { value: "4.2s", label: "0–100 km/h" },
  { value: "620+", label: "Horsepower" },
  { value: "40+", label: "Years of Legacy" },
];

const HEADLINE = "W E L C O M E  I T Z F I Z Z";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── Scroll Progress Bar ───
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // ─── Intro Timeline ───
      const tl = gsap.timeline({ delay: 0.2 });

      // Headline letters stagger
      const letters = headlineRef.current?.querySelectorAll(".headline-letter");
      if (letters) {
        tl.to(letters, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.04,
          ease: "power3.out",
        });
      }

      // Sub-headline
      tl.to(
        subRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.3"
      );

      // Stats stagger
      const statItems = statsRef.current?.querySelectorAll(".stat-item");
      if (statItems) {
        tl.to(
          statItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.2"
        );
      }

      // Car entrance from below
      tl.from(
        carRef.current,
        { y: 120, opacity: 0, duration: 1.2, ease: "power3.out" },
        "-=0.8"
      );

      // ─── Scroll-based Car Animation ───
      gsap.to(carRef.current, {
        y: -80,
        x: 60,
        rotate: -3,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Glow parallax
      gsap.to(glowRef.current, {
        y: -40,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });

      // Headline parallax (slightly different speed)
      gsap.to(headlineRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div ref={progressRef} className="scroll-progress" />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* ─── Navigation ─── */}
      <nav className="nav-bar">
        <span
          style={{
            fontFamily: "var(--font-geist-sans)",
            letterSpacing: "0.25em",
            fontSize: "0.8rem",
            color: "#c9a96e",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          ITZFIZZ
        </span>
        <div className="flex gap-8">
          {["Models", "Performance", "Heritage", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.55)",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLAnchorElement).style.color = "#c9a96e")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLAnchorElement).style.color =
                  "rgba(255,255,255,0.55)")
              }
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ─── Hero Section ─── */}
      <section ref={sectionRef} className="hero-section">
        {/* Grid lines */}
        <div className="grid-lines" />

        {/* Glow */}
        <div ref={glowRef} className="hero-glow" />

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "0 1.5rem",
            width: "100%",
          }}
        >
          {/* Small label above headline */}
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.45em",
              color: "#c9a96e",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
              opacity: 0.85,
            }}
          >
            Est. 1984 &nbsp;·&nbsp; Luxury Performance
          </p>

          {/* ─── Main Headline ─── */}
          <h1
            ref={headlineRef}
            style={{
              fontSize: "clamp(1.6rem, 5.5vw, 5.2rem)",
              fontWeight: 300,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#f5f5f5",
              lineHeight: 1.1,
              marginBottom: "1.2rem",
              fontFamily: "var(--font-geist-sans)",
            }}
          >
            {HEADLINE.split("").map((char, i) => (
              <span
                key={i}
                className="headline-letter"
                style={{ display: "inline-block" }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          {/* Sub-headline */}
          <p
            ref={subRef}
            style={{
              fontSize: "clamp(0.75rem, 1.8vw, 1rem)",
              letterSpacing: "0.18em",
              color: "rgba(245,245,245,0.4)",
              textTransform: "uppercase",
              marginBottom: "3.5rem",
              opacity: 0,
              transform: "translateY(20px)",
            }}
          >
            Redefining the Road &nbsp;—&nbsp; One Drive at a Time
          </p>

          {/* ─── Stats ─── */}
          <div
            ref={statsRef}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "clamp(1.5rem, 4vw, 4rem)",
              flexWrap: "wrap",
            }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="stat-item"
                style={{ textAlign: "center", minWidth: "90px" }}
              >
                <div
                  style={{
                    fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
                    fontWeight: 700,
                    color: "#c9a96e",
                    letterSpacing: "0.04em",
                    lineHeight: 1,
                    marginBottom: "0.5rem",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "rgba(245,245,245,0.4)",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Car Visual ─── */}
        <div ref={carRef} className="car-wrapper" style={{ zIndex: 5 }}>
          <CarSVG />
        </div>
      </section>
    </>
  );
}

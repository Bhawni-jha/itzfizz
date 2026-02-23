"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: "⚡",
    title: "Electric Powertrain",
    desc: "Dual-motor all-wheel drive delivering instantaneous torque and breathtaking acceleration from 0 to 100 km/h in 4.2 seconds.",
  },
  {
    icon: "🛡️",
    title: "Adaptive Chassis",
    desc: "Active air suspension with real-time road scanning adjusts damping hundreds of times per second for a flawlessly smooth ride.",
  },
  {
    icon: "✦",
    title: "Artisan Interior",
    desc: "Hand-stitched Nappa leather, open-pore walnut trim, and a panoramic constellation roof create an environment unlike any other.",
  },
  {
    icon: "◉",
    title: "Autopilot Suite",
    desc: "12 ultrasonic sensors, 8 cameras, and onboard neural processing power level-3 autonomous driving capabilities.",
  },
];

export default function ContentSections() {
  const featuresRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section heading
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate feature cards
      const cards = featuresRef.current?.querySelectorAll(".feature-card");
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 60,
          duration: 0.75,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // CTA fade
      gsap.from(ctaRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ─── Features Section ─── */}
      <section className="content-section" style={{ background: "#0d0d0d" }}>
        <div style={{ maxWidth: "1100px", width: "100%", padding: "0 2rem" }}>
          {/* Section heading */}
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.4em",
                color: "#c9a96e",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Engineering Excellence
            </p>
            <h2
              ref={headingRef}
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
                fontWeight: 300,
                letterSpacing: "0.12em",
                color: "#f5f5f5",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              Built Different
            </h2>
            <div className="gold-divider" />
          </div>

          {/* Feature grid */}
          <div
            ref={featuresRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-card">
                <div
                  style={{
                    fontSize: "1.8rem",
                    marginBottom: "1.2rem",
                    lineHeight: 1,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontSize: "0.85rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#c9a96e",
                    marginBottom: "0.8rem",
                    fontWeight: 600,
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.82rem",
                    lineHeight: 1.75,
                    color: "rgba(245,245,245,0.45)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA / Quote Section ─── */}
      <section
        className="content-section"
        style={{
          background: "#0a0a0a",
          borderTop: "1px solid rgba(201,169,110,0.1)",
          minHeight: "60vh",
        }}
      >
        <div
          ref={ctaRef}
          style={{
            maxWidth: "700px",
            textAlign: "center",
            padding: "0 2rem",
          }}
        >
          <div className="gold-divider" style={{ marginBottom: "2.5rem" }} />
          <blockquote
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
              fontWeight: 300,
              letterSpacing: "0.08em",
              color: "rgba(245,245,245,0.75)",
              lineHeight: 1.8,
              fontStyle: "italic",
              marginBottom: "2.5rem",
            }}
          >
            &ldquo;We do not build cars. We craft moving sculpture —
            <br />
            art that breathes, accelerates, and endures.&rdquo;
          </blockquote>
          <p
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.35em",
              color: "#c9a96e",
              textTransform: "uppercase",
              marginBottom: "3rem",
            }}
          >
            — ITZFIZZ Founder, 1984
          </p>
          <div className="gold-divider" style={{ marginBottom: "3rem" }} />
          <a
            href="#"
            style={{
              display: "inline-block",
              padding: "0.9rem 3rem",
              border: "1px solid #c9a96e",
              color: "#c9a96e",
              fontSize: "0.7rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.3s ease, color 0.3s ease",
              borderRadius: "2px",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#c9a96e";
              el.style.color = "#0a0a0a";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "transparent";
              el.style.color = "#c9a96e";
            }}
          >
            Discover Our Models
          </a>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer
        style={{
          background: "#080808",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "2.5rem 3rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <span
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            color: "#c9a96e",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          ITZFIZZ
        </span>
        <span
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          © {new Date().getFullYear()} ITZFIZZ. All rights reserved.
        </span>
      </footer>
    </>
  );
}

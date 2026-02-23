"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = "WELCOME ITZFIZZ".split("");

const STATS = [
  { num: "58%", label: "Increase in pick up point use",    color: "#a3e635" },
  { num: "23%", label: "Decrease in customer phone calls", color: "#38bdf8" },
  { num: "27%", label: "Growth in fleet partnerships",     color: "#fb923c" },
  { num: "40%", label: "Faster delivery turnaround",       color: "#f472b6" },
];

export default function Home() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const carRef      = useRef<HTMLDivElement>(null);
  const trailRef    = useRef<HTMLDivElement>(null);
  const lettersRef  = useRef<(HTMLSpanElement | null)[]>([]);
  const statRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef    = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const carEl   = carRef.current;
    const trailEl = trailRef.current;
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!carEl || !trailEl) return;

    // ── Intro animations ──
    gsap.from(titleRef.current, {
      opacity: 0, y: -20, duration: 1, ease: "power3.out", delay: 0.2,
    });
    gsap.from(subtitleRef.current, {
      opacity: 0, y: -12, duration: 0.9, ease: "power3.out", delay: 0.5,
    });

    requestAnimationFrame(() => {
      const carWidth  = carEl.offsetWidth;
      const roadWidth = window.innerWidth;
      const endX      = roadWidth - carWidth;

      const letterCenters = letters.map(
        (l) => l.getBoundingClientRect().left + l.offsetWidth / 2
      );

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        pin: stickyRef.current,
        onUpdate(self) {
          const progress = self.progress;
          const carX = progress * endX;
          gsap.set(carEl, { x: carX });

          const trailW = carX + carWidth * 0.55;
          gsap.set(trailEl, { width: Math.max(0, trailW) });

          const carFront = carX + carWidth;
          letters.forEach((letter, i) => {
            const reached = carFront >= letterCenters[i];
            if (reached) {
              letter.style.opacity = "1";
              letter.style.color = "#ffffff";
              letter.style.textShadow = i >= 8
                ? "0 0 20px rgba(163,230,53,0.6), 0 0 40px rgba(163,230,53,0.3)"
                : "0 0 20px rgba(255,255,255,0.3)";
              letter.style.transform = "translateY(0px) scale(1)";
            } else {
              letter.style.opacity = "0";
              letter.style.textShadow = "none";
              letter.style.transform = "translateY(8px) scale(0.85)";
            }
          });

          const thresholds = [0.15, 0.35, 0.55, 0.72];
          statRefs.current.forEach((el, i) => {
            if (!el) return;
            const t = thresholds[i];
            const localP = Math.max(0, Math.min(1, (progress - t) / 0.12));
            el.style.opacity = String(localP);
            el.style.transform = `translateY(${(1 - localP) * 22}px)`;
          });
        },
      });

      return () => st.kill();
    });
  }, []);

  return (
    <div ref={sectionRef} style={{ height: "320vh", background: "#0b0b0b" }}>

      <div
        ref={stickyRef}
        style={{
          height: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0b0b0b",
          overflow: "hidden",
        }}
      >

        {/* ═══ HEADER BAR ═══ */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.6rem 2.8rem",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          flexShrink: 0,
        }}>
          <div ref={titleRef}>
            <span style={{
              fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "0.06em",
              fontFamily: "sans-serif",
            }}>ITZFIZZ</span>
          </div>
          <p ref={subtitleRef} style={{
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
          }}>
            Scroll to reveal
          </p>
        </div>

        {/* ═══ STATS GRID ═══ */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1rem",
          padding: "1.4rem 2.8rem",
          flex: 1,
          alignContent: "center",
        }}>
          {STATS.map((s, i) => (
            <div
              key={i}
              ref={(el) => { statRefs.current[i] = el; }}
              style={{
                opacity: 0,
                transform: "translateY(22px)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "1.8rem 1.6rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute",
                top: -30, right: -30,
                width: 80, height: 80,
                borderRadius: "50%",
                background: s.color,
                opacity: 0.07,
                filter: "blur(20px)",
                pointerEvents: "none",
              }} />
              <span style={{
                fontSize: "clamp(2rem, 3.2vw, 3rem)",
                fontWeight: 800,
                color: s.color,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                fontFamily: "sans-serif",
              }}>
                {s.num}
              </span>
              <span style={{
                fontSize: "clamp(0.7rem, 1vw, 0.82rem)",
                color: "rgba(255,255,255,0.38)",
                lineHeight: 1.55,
                fontFamily: "sans-serif",
              }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* ═══ ROAD ═══ */}
        <div style={{
          height: "40vh",
          flexShrink: 0,
          position: "relative",
          overflow: "hidden",
          background: "#161616",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}>

          {/* Road texture */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.015) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          {/* Lane lines */}
          <div style={{
            position: "absolute", top: "10%", left: 0, right: 0, height: "1px",
            background: "rgba(255,255,255,0.06)",
          }} />
          <div style={{
            position: "absolute", bottom: "10%", left: 0, right: 0, height: "1px",
            background: "rgba(255,255,255,0.06)",
          }} />

          {/* Centre dashes */}
          <div style={{
            position: "absolute", top: "50%", left: 0, right: 0, height: "2px",
            backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 44px, transparent 44px, transparent 88px)",
            transform: "translateY(-50%)",
          }} />

          {/* Green trail */}
          <div ref={trailRef} style={{
            position: "absolute",
            inset: 0,
            width: 0,
            background: "linear-gradient(90deg, rgba(163,230,53,0.0) 0%, rgba(163,230,53,0.10) 70%, rgba(163,230,53,0.16) 100%)",
            borderRight: "2px solid rgba(163,230,53,0.5)",
            zIndex: 1,
          }} />

          {/* Letters */}
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(0px, 0.4vw, 6px)",
            padding: "0 2vw",
            zIndex: 3,
            pointerEvents: "none",
          }}>
            {LETTERS.map((char, i) =>
              char === " "
                ? <span key={i} style={{ width: "clamp(6px, 1.2vw, 18px)", flexShrink: 0, display: "inline-block" }} />
                : (
                  <span
                    key={i}
                    ref={(el) => { lettersRef.current[i] = el; }}
                    style={{
                      display: "inline-block",
                      fontSize: "clamp(1.8rem, 5vw, 5.5rem)",
                      fontWeight: 900,
                      fontFamily: "'Arial Black', Arial, sans-serif",
                      color: "#ffffff",
                      opacity: 0,
                      transform: "translateY(8px) scale(0.85)",
                      transition: "opacity 0.18s cubic-bezier(0.16,1,0.3,1), transform 0.18s cubic-bezier(0.16,1,0.3,1), text-shadow 0.18s ease",
                      userSelect: "none",
                      lineHeight: 1,
                      flexShrink: 0,
                    }}
                  >
                    {char}
                  </span>
                )
            )}
          </div>

          {/* ═══ CAR ═══ */}
          <div
            ref={carRef}
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              transform: "translateY(-50%)",
              height: "clamp(100px, 28vh, 200px)",
              width: "auto",
              zIndex: 10,
              willChange: "transform",
              lineHeight: 0,
            }}
          >
            <img
              src="/car-top.png"
              alt="car"
              style={{
                height: "100%",
                width: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </div>

        </div>{/* end road */}
      </div>{/* end sticky */}
    </div>
  );
}

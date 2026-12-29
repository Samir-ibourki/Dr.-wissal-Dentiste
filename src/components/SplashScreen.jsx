import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SplashScreen({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem("wissal_splash_seen") === "1"
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useLayoutEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      document.body.style.overflow = "";
      onCompleteRef.current?.();
    };

    if (done) {
      finish();
      return;
    }

    try {
      sessionStorage.setItem("wissal_splash_seen", "1");
    } catch {
      // Continue safely if storage is blocked
    }

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const smilePath =
        containerRef.current?.querySelector(".splash-smile-arc");
      if (smilePath) {
        const len = smilePath.getTotalLength();
        gsap.set(smilePath, { strokeDasharray: len, strokeDashoffset: len });
      }

      const counter = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          finish();
        },
      });

      // Continuous subtle orbit on the precision ring
      gsap.to(".splash-orbit", {
        rotation: 360,
        duration: 6,
        repeat: -1,
        ease: "none",
      });

      // 1. Emblem glass card pops in gently
      tl.fromTo(
        ".splash-emblem",
        { scale: 0.82, opacity: 0, y: 12 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "back.out(1.4)",
        },
        0.05,
      )
        // 2. Orthodontic smile arc draws itself smoothly
        .to(
          ".splash-smile-arc",
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          0.2,
        )
        // 3. Tabular counter 00 -> 100 + bottom progress hairline
        .to(
          counter,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(counter.value),
                ).padStart(2, "0");
              }
            },
          },
          0.05,
        )
        .to(
          ".splash-progress",
          {
            scaleX: 1,
            duration: 1.25,
            ease: "power2.inOut",
          },
          0.05,
        )
        // 4. Masked typography rises smoothly
        .fromTo(
          ".splash-text-line",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.35,
        )
        // 5. Hold briefly, then gracefully clear centerpiece
        .to(
          ".splash-center",
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          1.42,
        )
        .to(
          ".splash-meta",
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
          },
          1.42,
        )
        // 6. Signature Split Shutter Reveal (Top panel slides UP, Bottom panel slides DOWN)
        .to(
          ".splash-shutter-top",
          {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
          },
          1.62,
        )
        .to(
          ".splash-shutter-bottom",
          {
            yPercent: 100,
            duration: 0.8,
            ease: "expo.inOut",
          },
          1.62,
        );
    }, containerRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-100 overflow-hidden"
    >
      {/* Top Split Shutter Panel */}
      <div className="splash-shutter-top absolute inset-x-0 top-0 h-[50.5%] bg-linear-to-b from-[#E8ECFF] to-surface-soft" />

      {/* Bottom Split Shutter Panel */}
      <div className="splash-shutter-bottom absolute inset-x-0 bottom-0 h-[50.5%] bg-linear-to-t from-[#E5EAFF] to-surface-soft" />

      {/* Subtle Swiss Architectural Grid Hairlines */}
      <div
        aria-hidden="true"
        className="splash-meta pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(109,132,247,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(109,132,247,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, black 35%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, black 35%, transparent 85%)",
        }}
      />

      {/* Ambient Center Glow */}
      <div className="splash-meta pointer-events-none absolute left-1/2 top-1/2 size-110 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-3xl" />

      {/* Top Meta Bar */}
      <div className="splash-meta absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-7 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#3950C6]/75 sm:px-12 sm:text-xs">
        <span>Agadir &middot; Av. Hassan II</span>
        <span>Cabinet Dentaire</span>
      </div>

      {/* Centerpiece */}
      <div className="splash-center relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Precision Glass Emblem + Orbiting Hairline Ring */}
        <div className="splash-emblem relative flex size-28 items-center justify-center opacity-0 sm:size-32">
          {/* Orbiting hairline precision ring */}
          <div className="splash-orbit absolute -inset-3 rounded-full border border-dashed border-brand/35">
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_10px_rgba(109,132,247,0.7)]" />
          </div>

          {/* Frosted white squircle holding the real logo */}
          <div className="flex size-full items-center justify-center rounded-3xl border border-white bg-white/95 p-4 shadow-[0_24px_60px_rgba(109,132,247,0.22)]">
            <img
              src="/logo-icon.webp"
              alt=""
              width="80"
              height="80"
              className="size-full object-contain"
            />
          </div>
        </div>

        {/* Animated Orthodontic Smile Arc */}
        <svg viewBox="0 0 180 28" fill="none" className="mt-6 h-6 w-36 sm:w-44">
          <defs>
            <linearGradient
              id="splash-smile-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#3950C6" />
              <stop offset="100%" stopColor="#6D84F7" />
            </linearGradient>
          </defs>
          <path
            className="splash-smile-arc"
            d="M 12 6 C 52 26, 128 26, 168 6"
            stroke="url(#splash-smile-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Kinetic Mixed Typography matching Hero.jsx */}
        <div className="mt-3 overflow-hidden">
          <p className="splash-text-line text-3xl font-light italic tracking-[-0.03em] text-[#1B2350] opacity-0 sm:text-5xl">
            Dr Wissal{" "}
            <span className="bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold text-transparent">
              Qafli
            </span>
          </p>
        </div>

        <div className="mt-2.5 overflow-hidden">
          <p className="splash-text-line text-[10px] font-semibold uppercase tracking-[0.26em] text-ink-secondary opacity-0 sm:text-xs">
            Chirurgie Dentaire &middot; Orthodontie
          </p>
        </div>
      </div>

      {/* Bottom Progress Line & Tabular Counter */}
      <div className="splash-meta absolute inset-x-0 bottom-0 z-10 flex items-center gap-6 px-6 py-7 sm:px-12">
        <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-brand/15">
          <div className="splash-progress h-full w-full origin-left scale-x-0 rounded-full bg-linear-to-r from-[#3950C6] to-[#6D84F7]" />
        </div>

        <div className="flex items-baseline gap-0.5 font-semibold tabular-nums text-[#3950C6]">
          <span ref={counterRef} className="text-xl sm:text-2xl">
            00
          </span>
          <span className="text-[11px] opacity-70">%</span>
        </div>
      </div>
    </div>
  );
}

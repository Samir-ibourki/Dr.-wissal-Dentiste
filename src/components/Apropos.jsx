import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_PILLARS, ABOUT_VISION } from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

const VISION_SLIDES = [
  { label: "Notre Vision", text: ABOUT_VISION },
  { label: ABOUT_PILLARS[0].title, text: ABOUT_PILLARS[0].desc },
  { label: ABOUT_PILLARS[2].title, text: ABOUT_PILLARS[2].desc },
];

export default function Apropos() {
  const sectionRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});

  const markLoaded = (key) => {
    setLoadedMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Top row: left enters from left, right enters from right simultaneously
        const topTl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        topTl
          .from(".apropos-head-left", {
            x: -36,
            opacity: 0,
            duration: 0.7,
            clearProps: "all",
          })
          .from(
            ".apropos-head-right",
            {
              x: 36,
              opacity: 0,
              duration: 0.7,
              stagger: 0.06,
              clearProps: "all",
            },
            "<",
          );

        // Collage: left half enters from left, right half enters from right simultaneously
        const collageTl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
          scrollTrigger: {
            trigger: ".apropos-collage",
            start: "top 82%",
            once: true,
          },
        });

        collageTl
          .from(".apropos-left-item", {
            x: -48,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            clearProps: "all",
          })
          .from(
            ".apropos-right-item",
            {
              x: 48,
              opacity: 0,
              duration: 0.8,
              stagger: 0.09,
              clearProps: "all",
            },
            "<",
          );
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  const renderPhoto = (key, src, alt, className, sideClass) => {
    const isLoaded = Boolean(loadedMap[key]);
    return (
      <div
        className={`${sideClass} relative overflow-hidden rounded-3xl bg-surface-soft shadow-[0_12px_32px_rgba(17,19,24,0.06)] ${className}`}
      >
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-[#E6EAFF]"
          />
        )}
        <img
          ref={(el) => {
            if (el?.complete) markLoaded(key);
          }}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => markLoaded(key)}
          onError={() => markLoaded(key)}
          className={`size-full object-cover object-center transition-[transform,opacity] duration-700 hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    );
  };

  const currentSlide = VISION_SLIDES[activeSlide];

  return (
    <section
      ref={sectionRef}
      id="apropos"
      className="relative overflow-hidden bg-[#FAFAFC] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-14">
        {/* top rox: 2column split  */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="apropos-head-left text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-ink-muted sm:text-5xl">
              À propos de
              <span className="mt-1 block bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold italic text-transparent">
                Dre Wissal Qafli
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="apropos-head-right text-xs font-semibold uppercase tracking-wider text-brand">
              {currentSlide.label}
            </p>
            <p className="apropos-head-right mt-2.5 min-h-20 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {currentSlide.text}
            </p>

            {/* 3 Interactive Indicator Dots */}
            <div className="apropos-head-right mt-4 flex items-center gap-1.5">
              {VISION_SLIDES.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={slide.label}
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                    activeSlide === idx
                      ? "w-5 bg-brand"
                      : "w-1.5 bg-brand/30 hover:bg-brand/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* cards */}
        <div className="apropos-collage mt-12 grid grid-cols-1 gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {/* left */}
          <div className="flex flex-col gap-4 lg:col-span-6 lg:gap-5">
            {renderPhoto(
              "about-1",
              "/about-1.webp",
              "Espace moderne du cabinet dentaire Dr Wissal Qafli à Agadir",
              "h-52 w-full sm:h-60 lg:h-64",
              "apropos-left-item",
            )}

            <div className="grid grid-cols-12 items-stretch gap-4">
              <div className="col-span-4 flex flex-col items-end justify-between py-1 sm:col-span-5">
                <span className="apropos-left-item inline-flex rounded-full bg-[#E5EAFF] px-4 py-2 text-[11px] font-medium text-[#3950C6] shadow-2xs sm:text-xs">
                  Soins Dentaires
                </span>

                <span className="apropos-left-item inline-flex rounded-full bg-surface-soft px-2.5 py-4 text-[11px] font-medium text-ink-secondary shadow-2xs [writing-mode:vertical-rl] rotate-180 sm:text-xs">
                  Esthétique
                </span>
              </div>

              <div className="col-span-8 sm:col-span-7">
                {renderPhoto(
                  "about-2",
                  "/about-2.webp",
                  "Patiente satisfaite — soins attentifs et sourire confiant",
                  "aspect-square w-full sm:h-64 lg:h-72",
                  "apropos-left-item",
                )}
              </div>
            </div>
          </div>

          {/* right*/}
          <div className="flex flex-col gap-4 lg:col-span-6 lg:gap-5">
            <div className="grid grid-cols-12 items-stretch gap-4">
              <div className="col-span-8 sm:col-span-7">
                {renderPhoto(
                  "about-3",
                  "/about-3.webp",
                  "Accueil chaleureux et suivi orthodontique à Agadir",
                  "aspect-square w-full sm:h-64 lg:h-72",
                  "apropos-right-item",
                )}
              </div>

              <div className="col-span-4 flex flex-col items-start justify-between py-1 sm:col-span-5">
                <span className="apropos-right-item inline-flex rounded-full bg-surface-soft px-2.5 py-4 text-[11px] font-medium text-ink-secondary shadow-2xs [writing-mode:vertical-rl] rotate-180 sm:text-xs">
                  Prothèses
                </span>

                <span className="apropos-right-item inline-flex rounded-full bg-[#E5EAFF] px-4 py-2 text-[11px] font-medium text-[#3950C6] shadow-2xs sm:text-xs">
                  Orthodontie
                </span>
              </div>
            </div>

            {renderPhoto(
              "about-4",
              "/about-4.webp",
              "Salle de soins équipée — Cabinet Dr Wissal Qafli",
              "h-52 w-full sm:h-60 lg:h-64",
              "apropos-right-item",
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

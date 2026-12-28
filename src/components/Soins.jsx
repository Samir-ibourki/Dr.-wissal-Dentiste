import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  PHONE_LABEL,
  PHONE_TEL,
  SOINS,
  WHATSAPP_MSG,
  WHATSAPP_NUMBER,
} from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function getFanMetrics() {
  if (typeof window === "undefined") {
    return { spreadX: 255, spreadY: 24, rotStep: 6.5 };
  }
  const w = window.innerWidth;
  if (w >= 1024) return { spreadX: 255, spreadY: 24, rotStep: 6.5 };
  if (w >= 640) return { spreadX: 195, spreadY: 18, rotStep: 5.5 };
  return { spreadX: 112, spreadY: 14, rotStep: 4.5 };
}

function getCardTarget(idx, activeIndex, total, metrics) {
  const offset = getCircularOffset(idx, activeIndex, total);
  const abs = Math.abs(offset);
  const isHiddenBack = abs > 2;

  return {
    x: offset * metrics.spreadX,
    y: abs === 0 ? 0 : abs === 1 ? metrics.spreadY : metrics.spreadY * 2.8,
    rotation: offset * metrics.rotStep,
    scale: abs === 0 ? 1 : abs === 1 ? 0.91 : abs === 2 ? 0.82 : 0.72,
    zIndex: 30 - abs * 10,
    opacity: isHiddenBack ? 0 : abs === 2 ? 0.92 : 1,
    pointerEvents: isHiddenBack ? "none" : "auto",
  };
}

function buildWhatsAppUrl(soinTitle) {
  const text = `${WHATSAPP_MSG} (Concernant : ${soinTitle})`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function Soins() {
  const sectionRef = useRef(null);
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const modalRef = useRef(null);
  const touchStartX = useRef(null);
  const hasEnteredRef = useRef(false);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSoin, setSelectedSoin] = useState(null);
  const [loadedMap, setLoadedMap] = useState({});

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const markLoaded = (id) => {
    setLoadedMap((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // 1. Initial Scroll Entrance: Center stack rises first -> then fans out left & right
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const cards = cardRefs.current.filter(Boolean);

        // Start ALL cards stacked neatly at the center (hidden)
        cards.forEach((el, idx) => {
          const offset = Math.abs(
            getCircularOffset(idx, activeIndexRef.current, SOINS.length),
          );
          gsap.set(el, {
            x: 0,
            y: 36,
            rotation: 0,
            scale: offset === 0 ? 0.9 : 0.84,
            zIndex: 30 - offset * 10,
            opacity: 0,
            force3D: true,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onComplete: () => {
            hasEnteredRef.current = true;
          },
        });

        // Header reveal
        tl.from(".soins-head", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
          clearProps: "all",
        })
          // Step A: Center stack appears first
          .to(
            cards,
            {
              y: 0,
              scale: (idx) => (idx === activeIndexRef.current ? 1 : 0.88),
              opacity: (idx) => {
                const abs = Math.abs(
                  getCircularOffset(idx, activeIndexRef.current, SOINS.length),
                );
                return abs > 2 ? 0 : 1;
              },
              duration: 0.45,
              ease: "power3.out",
              force3D: true,
            },
            "-=0.35",
          )
          // Step B: Cards fan out from the center to left & right
          .to(
            cards,
            {
              duration: 0.8,
              ease: "power3.out",
              force3D: true,
              x: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).x,
              y: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).y,
              rotation: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).rotation,
              scale: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).scale,
              zIndex: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).zIndex,
              opacity: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).opacity,
              pointerEvents: (idx) =>
                getCardTarget(
                  idx,
                  activeIndexRef.current,
                  SOINS.length,
                  getFanMetrics(),
                ).pointerEvents,
            },
            "+=0.08",
          );
      },
      sectionRef,
    );

    // Fallback for prefers-reduced-motion: place fanned immediately
    mm.add(
      "(prefers-reduced-motion: reduce)",
      () => {
        hasEnteredRef.current = true;
        const metrics = getFanMetrics();
        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.set(
            el,
            getCardTarget(idx, activeIndexRef.current, SOINS.length, metrics),
          );
        });
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  // 2. Interactive Fan Update on click / prev / next / resize
  useLayoutEffect(() => {
    const applyLayout = (animate) => {
      if (!hasEnteredRef.current) return;
      const metrics = getFanMetrics();

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const props = getCardTarget(idx, activeIndex, SOINS.length, metrics);

        if (animate) {
          gsap.to(el, {
            ...props,
            force3D: true,
            duration: 0.6,
            ease: "power3.out",
          });
        } else {
          gsap.set(el, { ...props, force3D: true });
        }
      });
    };

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    applyLayout(!reduce);

    const onResize = () => applyLayout(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex]);

  // Modal keyboard Esc & GSAP open
  useEffect(() => {
    if (!selectedSoin) return;

    if (
      modalRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.95, y: 12, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.28, ease: "power3.out" },
      );
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedSoin(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSoin]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SOINS.length) % SOINS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SOINS.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 45) handlePrev();
    if (diff < -45) handleNext();
    touchStartX.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id="soins"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-14">
        {/* Centered Header matching reference maquette */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="soins-head inline-flex items-center rounded-full bg-surface-soft px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3950C6]">
            Traitements
          </span>

          <h2 className="soins-head mt-4 text-3xl font-medium tracking-[-0.03em] text-[#1B2350] sm:text-5xl">
            Quel soin vous amène{" "}
            <span className="bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold italic text-transparent">
              ici aujourd&apos;hui ?
            </span>
          </h2>

          {/* Pager controls */}
          <div className="soins-head mt-6 inline-flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Soin précédent"
              className="inline-flex size-8 items-center justify-center rounded-full bg-[#ECEEF4] text-ink transition-colors duration-200 hover:bg-brand hover:text-white"
            >
              <ChevronLeft className="size-4" strokeWidth={2} />
            </button>

            <span className="min-w-14 text-xs font-medium tabular-nums text-ink-secondary">
              {activeIndex + 1} sur {SOINS.length}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Soin suivant"
              className="inline-flex size-8 items-center justify-center rounded-full bg-[#ECEEF4] text-ink transition-colors duration-200 hover:bg-brand hover:text-white"
            >
              <ChevronRight className="size-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Interactive Fanned 3D Card Deck (larger cards) */}
        <div
          ref={deckRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto mt-12 flex h-105 w-full items-center justify-center sm:h-122.5 lg:mt-14 lg:h-135"
        >
          {SOINS.map((soin, idx) => {
            const isCenter = idx === activeIndex;
            const isLoaded = Boolean(loadedMap[soin.id]);

            return (
              <div
                key={soin.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (isCenter) {
                    setSelectedSoin(soin);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) setSelectedSoin(soin);
                    else setActiveIndex(idx);
                  }
                }}
                aria-label={`${soin.title} — ${isCenter ? "Voir les détails" : "Afficher au centre"}`}
                className={`group absolute h-90 w-65 cursor-pointer select-none overflow-hidden rounded-3xl border border-white/60 bg-[#3B4656] shadow-[0_24px_52px_rgba(17,19,24,0.16)] sm:h-105 sm:w-77.5 lg:h-116.25 lg:w-86.25 ${
                  isCenter ? "ring-1 ring-ink/10" : ""
                }`}
              >
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse bg-[#475365]"
                  />
                )}

                <img
                  ref={(el) => {
                    if (el?.complete) markLoaded(soin.id);
                  }}
                  src={soin.image}
                  alt={soin.title}
                  loading="lazy"
                  onLoad={() => markLoaded(soin.id)}
                  onError={() => markLoaded(soin.id)}
                  className={`size-full object-cover object-center transition-[transform,opacity] duration-500 ${
                    isCenter ? "group-hover:scale-105" : ""
                  } ${isLoaded ? "opacity-100" : "opacity-0"}`}
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[56%] bg-linear-to-b from-[#252D3A]/90 via-[#354050]/45 to-transparent"
                />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                      {soin.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 max-w-47.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                      {soin.short}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform duration-300 group-hover:scale-105"
                  >
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom quick hint / CTA */}
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setSelectedSoin(SOINS[activeIndex])}
            className="text-xs font-medium text-ink-secondary underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
          >
            Découvrir les détails de : {SOINS[activeIndex].title}
          </button>
        </div>
      </div>

      {/* Treatment Detail Modal */}
      {selectedSoin && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSoin.title}
          onClick={() => setSelectedSoin(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedSoin(null)}
              aria-label="Fermer"
              className="absolute right-4 top-4 z-20 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-xs transition-colors hover:bg-surface-soft"
            >
              <X className="size-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="relative h-56 bg-[#3B4656] sm:col-span-5 sm:h-auto">
                <img
                  src={selectedSoin.image}
                  alt={selectedSoin.title}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#252D3A]/60 to-transparent sm:hidden" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                <div>
                  <span className="inline-flex rounded-full bg-surface-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand">
                    {selectedSoin.badge}
                  </span>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                    {selectedSoin.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {selectedSoin.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {selectedSoin.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 text-sm font-medium text-ink"
                      >
                        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-soft text-brand">
                          <Check className="size-3" strokeWidth={2.5} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-ink/8 pt-5">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-brand-hover"
                  >
                    <Phone className="size-3.5" />
                    <span>{PHONE_LABEL}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(selectedSoin.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-ink/12 bg-surface px-4 text-xs font-medium text-ink transition-colors hover:bg-surface-soft"
                  >
                    <MessageCircle className="size-3.5 text-brand" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

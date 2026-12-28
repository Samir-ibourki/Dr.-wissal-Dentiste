import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Star } from "lucide-react";
import {
  DABADOC_URL,
  GOOGLE_MAPS_REVIEWS_URL,
  REVIEW_HIGHLIGHTS,
  REVIEWS_SUMMARY,
} from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function ReviewCard({ item }) {
  const initial = item.name.trim().charAt(0).toUpperCase();
  const isArabic = /[\u0600-\u06FF]/.test(item.quote);

  return (
    <article className="flex w-75 shrink-0 flex-col justify-between rounded-2xl border border-ink/6 bg-[#FAFAFC] p-6 shadow-[0_6px_24px_rgba(17,19,24,0.03)] sm:w-87.5">
      <div>
        {/* 5priwinkle stars */}
        <div className="flex items-center gap-1" aria-label="5 sur 5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-4 fill-brand text-brand"
              aria-hidden="true"
            />
          ))}
        </div>

        <p
          dir={isArabic ? "rtl" : "ltr"}
          className="mt-4 text-sm leading-relaxed text-ink-secondary"
        >
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 pt-2">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-soft text-xs font-semibold text-[#3950C6]">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-ink">{item.name}</p>
          <p className="truncate text-[11px] text-ink-muted">{item.context}</p>
        </div>
      </div>
    </article>
  );
}

export default function Avis() {
  const sectionRef = useRef(null);
  const row1TweenRef = useRef(null);
  const row2TweenRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".avis-head", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Row 1
        row1TweenRef.current = gsap.fromTo(
          ".avis-track-1",
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 50,
            repeat: -1,
            ease: "none",
            force3D: true,
          },
        );

        // Row
        row2TweenRef.current = gsap.fromTo(
          ".avis-track-2",
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 54,
            repeat: -1,
            ease: "none",
            force3D: true,
          },
        );
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  const half = Math.ceil(REVIEW_HIGHLIGHTS.length / 2);
  const row1Items = REVIEW_HIGHLIGHTS.slice(0, half);
  const row2Items = REVIEW_HIGHLIGHTS.slice(half);

  return (
    <section
      ref={sectionRef}
      id="avis"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      {/* header */}
      <div className="mx-auto max-w-2xl px-6 text-center">
        <span className="avis-head inline-flex items-center rounded-full bg-surface-soft px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3950C6]">
          Témoignages
        </span>

        <h2 className="avis-head mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#1B2350] sm:text-5xl">
          L&apos;écoute au cœur du soin,
          <span className="block bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold italic text-transparent">
            la confiance en retour.
          </span>
        </h2>

        {/* Verified Score Pill */}
        <div className="avis-head mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-ink/8 bg-[#FAFAFC] px-4 py-2 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1 font-semibold text-ink">
            <Star className="size-3.5 fill-brand text-brand" />
            {REVIEWS_SUMMARY.rating} / 5
          </span>
          <span className="text-ink/25">&bull;</span>
          <span>{REVIEWS_SUMMARY.count}</span>
          <span className="text-ink/25">&bull;</span>
          <a
            href={GOOGLE_MAPS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-brand hover:underline"
          >
            Google
            <ArrowUpRight className="size-3" />
          </a>
          <span className="text-ink/25">/</span>
          <a
            href={DABADOC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-brand hover:underline"
          >
            DabaDoc
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>

      {/* 2-Row Opposing Marquee with Soft Left & Right Edge Fades */}
      <div className="relative mt-12 space-y-5 sm:mt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-white via-white/80 to-transparent sm:w-28 lg:w-44"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-white via-white/80 to-transparent sm:w-28 lg:w-44"
        />

        {/* row 1 */}
        <div
          onMouseEnter={() => row1TweenRef.current?.pause()}
          onMouseLeave={() => row1TweenRef.current?.play()}
          className="overflow-hidden"
        >
          <div className="avis-track-1 flex w-max gap-5 pr-5">
            {[...row1Items, ...row1Items].map((item, idx) => (
              <ReviewCard key={`r1-${idx}-${item.name}`} item={item} />
            ))}
          </div>
        </div>

        {/* row2 */}
        <div
          onMouseEnter={() => row2TweenRef.current?.pause()}
          onMouseLeave={() => row2TweenRef.current?.play()}
          className="overflow-hidden"
        >
          <div className="avis-track-2 flex w-max gap-5 pr-5">
            {[...row2Items, ...row2Items].map((item, idx) => (
              <ReviewCard key={`r2-${idx}-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

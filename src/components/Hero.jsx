import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { PHONE_TEL } from "../utils/utils";

const HERO_TAGS_ROW_1 = ["Personnalisé", "Confiance", "Confort"];
const HERO_TAGS_ROW_2 = ["Précision", "Écoute"];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-tooth", {
          y: 24,
          opacity: 0,
          duration: 0.95,
          clearProps: "all",
        })
          .from(
            ".hero-left-el",
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              stagger: 0.09,
              clearProps: "all",
            },
            "-=0.7",
          )
          .from(
            ".hero-trust",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "all",
            },
            "-=0.55",
          )
          .from(
            ".hero-callout",
            {
              x: -12,
              opacity: 0,
              duration: 0.6,
              stagger: 0.14,
              clearProps: "all",
            },
            "-=0.4",
          )
          .from(
            ".hero-tag-pill",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.05,
              clearProps: "all",
            },
            "-=0.4",
          )
          .from(
            ".hero-bottom-strip",
            {
              y: 10,
              opacity: 0,
              duration: 0.5,
              clearProps: "all",
            },
            "-=0.35",
          );
      },
      heroRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="accueil"
      className="relative isolate flex min-h-svh w-full flex-col justify-between overflow-hidden bg-white pt-24 sm:pt-28"
    >
      {/* BOTTOM-66% 3D DENTAL VISUAL (exact vertical position of maquette: crown at ~43% height) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[70%] sm:h-[72%] lg:h-[87%]">
        <img
          src="/hero-tooth.webp"
          alt="Modélisation dentaire — Cabinet Dentaire Dr Wissal Qafli Agadir"
          fetchPriority="high"
          className="hero-tooth size-full object-cover object-[50%_38%]"
        />
        {/* Smooth top white fade so top edge blends seamlessly into pure white canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-white via-white/75 to-transparent"
        />
      </div>

      {/* Left-side subtle white protection on mobile & narrow screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-linear-to-r from-white/80 via-white/25 to-transparent lg:w-1/3 lg:from-white/55 lg:via-transparent"
      />

      {/* SIGNATURE BOTTOM PERIWINKLE AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-linear-to-t from-[#6D84F7]/38 via-[#8EA2FA]/15 to-transparent sm:h-48"
      />

      {/* CALLOUT POINTERS (positioned accurately on desktop relative to tooth crown & collar) */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-360 lg:block">
        {/* Callout 1: Upper-right of crown (in clean white air) */}
        <div className="hero-callout absolute left-[63%] top-[28%] flex items-end">
          <svg
            viewBox="0 0 180 48"
            fill="none"
            className="h-12 w-44 text-[#9AA0AE]"
            aria-hidden="true"
          >
            <path
              d="M 2 44 L 38 8 L 174 8"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="174" cy="8" r="2.2" fill="#111318" />
          </svg>
          <div className="-ml-32 mt-3.5 text-left">
            <p className="text-xs font-medium leading-tight text-ink">
              Orthodontie Ciblée
            </p>
            <p className="text-[11px] leading-tight text-ink-secondary">
              Adultes &amp; Enfants
            </p>
          </div>
        </div>

        {/* Callout 2: Middle-right of collar */}
        <div className="hero-callout absolute left-[59%] top-[55%] flex items-end">
          <svg
            viewBox="0 0 175 40"
            fill="none"
            className="h-10 w-44 text-[#9AA0AE]"
            aria-hidden="true"
          >
            <path
              d="M 2 6 L 34 32 L 169 32"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="169" cy="32" r="2.2" fill="#111318" />
          </svg>
          <div className="-ml-33 mb-3.5 text-left">
            <p className="text-xs font-medium leading-tight text-ink">
              Prothèses &amp; Esthétique
            </p>
            <p className="text-[11px] leading-tight text-ink-secondary">
              Finition Naturelle
            </p>
          </div>
        </div>
      </div>

      {/* MAIN FOREGROUND CONTAINER */}
      <div className="relative z-20 mx-auto flex w-full max-w-360 flex-1 flex-col justify-between px-6 sm:px-10 lg:px-14">
        {/* TOP ROW: Left H1/Subtitle/CTA + Right Social Proof */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT: 3-Line Crisp H1 + Subtitle + Split-Pill CTA */}
          <div className="lg:col-span-5 lg:pt-2">
            <h1 className="hero-left-el text-5xl font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
              Des Soins
              <span className="block">Dentaires en</span>
              <span className="block">Toute Confiance</span>
            </h1>

            <p className="hero-left-el mt-6 max-w-72.5 text-[13px] leading-relaxed text-ink-secondary sm:text-sm">
              Des soins personnalisés pensés autour de votre confort, de votre
              sourire et de votre santé bucco-dentaire à Agadir.
            </p>

            {/* Detached Split-Pill CTA */}
            <div className="hero-left-el mt-6">
              <a
                href={`tel:${PHONE_TEL}`}
                className="group inline-flex items-center gap-1.5"
              >
                <span className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-xs font-medium text-white shadow-md shadow-brand/25 transition-colors duration-200 group-hover:bg-brand-hover">
                  Prendre RDV
                </span>
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand text-white shadow-md shadow-brand/25 transition-colors duration-200 group-hover:bg-brand-hover">
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
              </a>
            </div>
          </div>

          {/* TOP-RIGHT: 3 Avatars + Verified Rating Text */}
          <div className="hero-trust flex flex-col items-start lg:col-span-7 lg:items-end lg:pt-2 lg:text-right">
            <div className="flex -space-x-2">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#6D84F7] text-[11px] font-semibold text-white ring-2 ring-white">
                S
              </span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#3950C6] text-[11px] font-semibold text-white ring-2 ring-white">
                K
              </span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white ring-2 ring-white">
                4,6
              </span>
            </div>

            <p className="mt-2.5 max-w-48.75 text-xs leading-snug text-ink-secondary">
              Approuvé par nos patients (41 avis Google) pour des soins
              attentifs et doux.
            </p>
          </div>
        </div>

        {/* BOTTOM SECTION: Pill Cloud (Right above hairline) + Hairline Strip */}
        <div className="mt-auto pt-8">
          {/* Pill Cloud positioned cleanly bottom-right */}
          <div className="mb-5 flex flex-col items-center gap-2 lg:items-end">
            <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {HERO_TAGS_ROW_1.map((tag) => (
                <span
                  key={tag}
                  className="hero-tag-pill rounded-full border border-ink/6 bg-white/95 px-3.5 py-1.5 text-[11px] font-medium text-ink-secondary shadow-[0_4px_16px_rgba(17,19,24,0.06)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {HERO_TAGS_ROW_2.map((tag) => (
                <span
                  key={tag}
                  className="hero-tag-pill rounded-full border border-ink/6 bg-white/95 px-3.5 py-1.5 text-[11px] font-medium text-ink-secondary shadow-[0_4px_16px_rgba(17,19,24,0.06)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* BOTTOM HAIRLINE STRIP (exact 3-label footer strip inside Hero) */}
          <div className="hero-bottom-strip grid grid-cols-2 gap-4 border-t border-ink/10 pb-6 pt-4 text-[11px] leading-snug text-ink-secondary sm:grid-cols-12 sm:text-xs">
            <div className="sm:col-span-3">
              <p>Le confort</p>
              <p>avant tout</p>
            </div>
            <div className="sm:col-span-5">
              <p>Approche douce</p>
              <p>et rigoureuse</p>
            </div>
            <div className="col-span-2 text-left sm:col-span-4 sm:text-right">
              <p>Des soins pensés</p>
              <p>pour vous</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

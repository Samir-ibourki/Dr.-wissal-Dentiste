import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const HERO_TAGS_ROW_1 = ["Personnalisé", "Confiance", "Confort"];
const HERO_TAGS_ROW_2 = ["Précision", "Écoute"];
const TAG_CLASS =
  "hero-tag-pill rounded-full border border-ink/6 bg-white/95 px-3.5 py-1.5 text-[11px] font-medium text-ink-secondary shadow-[0_4px_16px_rgba(17,19,24,0.06)]";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
        });

        // Left content enters from left (before first paint -> zero flash!)
        tl.from(
          ".hero-left-el",
          {
            x: -36,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            clearProps: "all",
          },
          0.08,
        )
          // Right content enters from right at the EXACT same time ("<")
          .from(
            ".hero-trust",
            {
              x: 36,
              opacity: 0,
              duration: 0.65,
              clearProps: "all",
            },
            "<",
          )
          .from(
            ".hero-callout",
            {
              x: 28,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "all",
            },
            "<0.05",
          )
          .from(
            ".hero-tag-pill",
            {
              x: 28,
              opacity: 0,
              duration: 0.55,
              stagger: 0.04,
              clearProps: "all",
            },
            "<0.05",
          )
          .from(
            ".hero-bottom-strip",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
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
      {/* bg hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[56%] sm:h-[66%] lg:h-[87%]">
        <img
          src="/hero-tooth.webp"
          alt="Modélisation dentaire — Cabinet Dentaire Dr Wissal Qafli Agadir"
          fetchPriority="high"
          className="hero-tooth size-full object-cover object-[50%_22%] lg:object-[50%_38%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-white via-white/70 to-transparent lg:h-28 lg:via-white/75"
        />
      </div>

      {/* Left-side white protection (Desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-1/3 bg-linear-to-r from-white/55 via-transparent to-transparent lg:block"
      />

      {/* Bottom periwinkle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-52 bg-linear-to-t from-[#E8ECFF]/95 via-[#EEF1FF]/75 to-transparent lg:h-48 lg:from-[#6D84F7]/38 lg:via-[#8EA2FA]/15"
      />

      {/* callout pointers*/}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-360 lg:block">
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

      {/* main content */}
      <div className="relative z-20 mx-auto flex w-full max-w-360 flex-1 flex-col justify-between px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative text-center lg:col-span-5 lg:pt-2 lg:text-left">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-10 -z-10 hidden h-104 w-136 rounded-full bg-white/70 blur-2xl lg:block"
            />

            <h1 className="hero-left-el text-[clamp(2.35rem,7.5vw,3.5rem)] italic leading-[1.08] tracking-[-0.03em] text-[#1B2350] lg:text-[clamp(2.5rem,3.1vw,3.5rem)]">
              <span className="block">Des soins</span>
              <span className="block">dentaires en</span>
              <span className="mx-auto block w-fit bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text pb-1 font-semibold text-transparent lg:mx-0">
                toute confiance
              </span>
            </h1>

            <p className="hero-left-el mx-auto mt-4 max-w-xs text-[13px] leading-relaxed text-[#4A5170] sm:text-sm lg:mx-0 lg:mt-5 lg:max-w-72.5">
              Des soins personnalisés pensés autour de votre confort, de votre
              sourire et de votre santé bucco-dentaire à Agadir.
            </p>
          </div>

          <div className="hero-trust flex flex-col items-center text-center lg:col-span-7 lg:items-end lg:pt-2 lg:text-right">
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

            <p className="mt-2.5 max-w-56 text-xs leading-snug text-ink-secondary lg:max-w-48.75">
              Approuvé par nos patients (41 avis Google) pour des soins
              attentifs et doux.
            </p>
          </div>
        </div>

        {/* bottom pills */}
        <div className="mt-auto pt-8">
          <div className="mb-5 flex flex-col items-center gap-2 lg:items-end">
            {[HERO_TAGS_ROW_1, HERO_TAGS_ROW_2].map((row) => (
              <div
                key={row[0]}
                className="flex flex-wrap justify-center gap-2 lg:justify-end"
              >
                {row.map((tag) => (
                  <span key={tag} className={TAG_CLASS}>
                    {tag}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="hero-bottom-strip grid grid-cols-3 gap-2 border-t border-ink/10 pb-6 pt-4 text-center text-[11px] leading-snug text-ink sm:grid-cols-12 sm:text-left sm:text-xs sm:text-ink-secondary">
            <div className="sm:col-span-3">
              <p>Le confort</p>
              <p>avant tout</p>
            </div>
            <div className="sm:col-span-5">
              <p>Approche douce</p>
              <p>et rigoureuse</p>
            </div>
            <div className="sm:col-span-4 sm:text-right">
              <p>Des soins pensés</p>
              <p>pour vous</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

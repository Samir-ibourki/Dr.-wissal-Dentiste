import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".faq-head", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "all",
        })
          .from(
            ".faq-card",
            {
              y: 20,
              opacity: 0,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "all",
            },
            "-=0.4",
          )
          .from(
            ".faq-banner",
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              clearProps: "all",
            },
            "-=0.3",
          );
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative overflow-hidden bg-[#FAFAFC] py-20 sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="relative z-10 mx-auto max-w-2xl">
          {/* centered header */}
          <div className="text-center">
            <span className="faq-head inline-flex items-center rounded-full border border-ink/8 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3950C6] shadow-2xs">
              FAQ
            </span>

            <h2 className="faq-head mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#1B2350] sm:text-5xl">
              Questions{" "}
              <span className="bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold italic text-transparent">
                fréquentes
              </span>
            </h2>

            <p className="faq-head mx-auto mt-3.5 max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
              Les réponses essentielles pour préparer votre visite au cabinet à
              Agadir.
            </p>
          </div>

          {/* list */}
          <div className="mt-10 space-y-3 sm:mt-12">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.q}
                  className={`faq-card rounded-2xl border bg-white/95 transition-[border-color,box-shadow] duration-300 ${
                    isOpen
                      ? "border-brand/25 shadow-[0_10px_28px_rgba(109,132,247,0.08)]"
                      : "border-ink/6 shadow-[0_4px_18px_rgba(17,19,24,0.03)] hover:border-brand/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-4.5"
                  >
                    <span className="text-sm font-medium text-ink sm:text-[15px]">
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 ${
                        isOpen
                          ? "rotate-180 bg-brand text-white"
                          : "bg-surface-soft text-brand"
                      }`}
                    >
                      <ChevronDown className="size-4" strokeWidth={2.2} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pt-0.5 text-xs leading-relaxed text-ink-secondary sm:px-6 sm:text-sm">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* still have questions */}
          <div className="faq-banner mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-brand/15 bg-linear-to-r from-[#EEF1FF] via-[#F4F6FF] to-[#E5EAFF] p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-ink">
                Vous avez d&apos;autres questions ?
              </h3>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-ink-secondary">
                Vous ne trouvez pas votre réponse ? Contactez directement le
                secrétariat et nous vous répondrons rapidement.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex h-10 shrink-0 items-center justify-center self-start rounded-full bg-white px-5 text-xs font-semibold text-ink shadow-xs transition-colors duration-200 hover:bg-brand hover:text-white sm:self-center"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

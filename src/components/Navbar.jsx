import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, PHONE_TEL } from "../utils/utils";
import { useLayoutEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(navLinks[0]?.id);

  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const prevOpenRef = useRef(false);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
        });

        tl.from(
          ".nav-logo",
          {
            x: -36,
            opacity: 0,
            duration: 0.6,
            clearProps: "all",
          },
          0.08,
        )
          .from(
            ".nav-right",
            {
              x: 36,
              opacity: 0,
              duration: 0.6,
              clearProps: "all",
            },
            "<",
          )
          .from(
            ".nav-link",
            {
              y: -10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.04,
              clearProps: "all",
            },
            "<0.04",
          );
      },
      headerRef,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const menuEl = mobileMenuRef.current;
    if (!menuEl) return;

    if (prevOpenRef.current === open) return;
    prevOpenRef.current = open;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(menuEl, { display: open ? "block" : "none", opacity: 1 });
      return;
    }

    gsap.killTweensOf(menuEl);
    if (open) {
      gsap.set(menuEl, { display: "block" });
      gsap.fromTo(
        menuEl,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25, ease: "power3.out" },
      );
    } else {
      gsap.to(menuEl, {
        y: -8,
        opacity: 0,
        duration: 0.18,
        ease: "power2.in",
        onComplete: () => gsap.set(menuEl, { display: "none" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 overflow-x-clip transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-b border-ink/6 bg-white/90 shadow-[0_6px_24px_rgba(17,19,24,0.04)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-360 items-center justify-between gap-4 px-6 sm:px-10 lg:px-14">
        {/* left logo */}
        <a
          href="#accueil"
          className="nav-logo flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-ink"
        >
          <span className="inline-flex size-7.5 items-center justify-center rounded-lg bg-surface-soft text-brand shadow-2xs">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M7.5 4C5.4 4 4 5.8 4 8.3c0 2.5 1 4.2 1.8 6.8.7 2.2 1.1 4.4 2.3 4.4 1.1 0 1.4-2.1 2.1-3.7.5-1 1-1.3 1.8-1.3s1.3.3 1.8 1.3c.7 1.6 1 3.7 2.1 3.7 1.2 0 1.6-2.2 2.3-4.4.8-2.6 1.8-4.3 1.8-6.8C20 5.8 18.6 4 16.5 4c-1.3 0-2.3.6-3.3 1-.8.3-1.6.3-2.4 0C9.8 4.6 8.8 4 7.5 4Z" />
            </svg>
          </span>
          <span>Dr Wissal Qafli</span>
        </a>

        {/* Center navig */}
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="nav-link">
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-[16px] transition-colors duration-200 ${
                      isActive
                        ? "font-medium text-ink"
                        : "font-normal text-ink-secondary hover:text-brand"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* right */}
        <div className="nav-right flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="group hidden items-center gap-1.5 sm:inline-flex"
          >
            <span className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-xs font-medium text-white shadow-sm shadow-brand/25 transition-colors duration-200 group-hover:bg-brand-hover">
              Prendre RDV
            </span>
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand text-white shadow-sm shadow-brand/25 transition-[background-color,transform] duration-200 group-hover:bg-brand-hover">
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex size-10 items-center justify-center rounded-full bg-surface-soft text-ink lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      <nav
        ref={mobileMenuRef}
        style={{ display: "none" }}
        aria-label="Navigation mobile"
        aria-hidden={!open}
        className="border-t border-ink/6 bg-white px-6 pb-6 pt-3 shadow-lg lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`flex h-11 items-center rounded-xl px-3 text-sm transition-colors ${
                  active === link.id
                    ? "bg-surface-soft font-medium text-brand"
                    : "text-ink-secondary hover:bg-surface"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`tel:${PHONE_TEL}`}
          onClick={() => setOpen(false)}
          className="mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-xs font-medium text-white"
        >
          <span>Prendre rendez-vous</span>
          <ArrowUpRight className="size-4" />
        </a>
      </nav>
    </header>
  );
}

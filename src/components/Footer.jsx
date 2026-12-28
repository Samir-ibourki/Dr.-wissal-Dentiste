import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import {
  ADDRESS_LINES,
  DABADOC_URL,
  GOOGLE_MAPS_REVIEWS_URL,
  HOURS,
  INSTAGRAM_URL,
  MAPS_DIRECTIONS,
  navLinks,
  PHONE_LABEL,
  PHONE_TEL,
  WHATSAPP_MSG,
  WHATSAPP_NUMBER,
} from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function WhatsAppIcon({ className = "size-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2.5 22l5.08-1.06A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.01.63.64-2.94-.2-.31A8.17 8.17 0 1 1 12.04 20.1Zm4.48-6.12c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.14.16-.24.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.04 0 1.21.88 2.38 1 2.54.13.16 1.73 2.64 4.2 3.7.59.25 1.05.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.65-1.16.21-.57.21-1.06.15-1.16-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function InstagramIcon({ className = "size-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".footer-el", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          force3D: true,
          clearProps: "all",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            once: true,
          },
        });
      },
      footerRef,
    );

    return () => mm.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#161A26] text-white"
    >
      <div className="mx-auto max-w-360 px-6 pb-10 pt-14 sm:px-10 sm:pt-16 lg:px-14">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Clinic Summary + Social/Quick Icons */}
          <div className="footer-el lg:col-span-4">
            <a href="#accueil" className="inline-flex items-center gap-3.5">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-sm">
                <img
                  src="/logo-icon.webp"
                  alt="Logo Cabinet Dentaire Dr Wissal Qafli"
                  width="40"
                  height="40"
                  className="size-full object-contain"
                />
              </span>
              <div className="leading-tight">
                <span className="block text-lg font-semibold tracking-tight text-white">
                  Dr Wissal Qafli
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#8FA2FA]">
                  Dentiste &bull; Orthodontie
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/65 sm:text-sm">
              Cabinet de chirurgie dentaire et d&apos;orthodontie pour adultes
              et enfants au centre d&apos;Agadir (en face de Daily&apos;s).
            </p>

            {/* Circular Quick Action & Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={`tel:${PHONE_TEL}`}
                aria-label="Appeler le cabinet"
                className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand"
              >
                <Phone className="size-4" />
              </a>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand"
              >
                <WhatsAppIcon className="size-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram du cabinet"
                className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand"
              >
                <InstagramIcon className="size-4" />
              </a>

              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Itinéraire Google Maps"
                className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand"
              >
                <MapPin className="size-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-el lg:col-span-2">
            <h4 className="text-sm font-semibold text-white">Navigation</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-xs text-white/65 transition-colors duration-200 hover:text-white sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-el lg:col-span-3">
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-xs text-white/70 sm:text-sm">
              <li>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-[#8FA2FA]" />
                  <span>{PHONE_LABEL}</span>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#8FA2FA]" />
                <span>{ADDRESS_LINES.join(", ")}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-[#8FA2FA]" />
                <div>
                  <p>{HOURS[0].time}</p>
                  <p className="text-white/50">Sam : {HOURS[1].time}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Patient Trust & DabaDoc Pill */}
          <div className="footer-el lg:col-span-3">
            <h4 className="text-sm font-semibold text-white">
              Avis &amp; Réservation
            </h4>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white ring-2 ring-[#161A26]">
                  Y
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#3950C6] text-[11px] font-semibold text-white ring-2 ring-[#161A26]">
                  K
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#161A26] ring-2 ring-[#161A26]">
                  4,6
                </span>
              </div>
              <a
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/75 hover:text-white"
              >
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <Star className="size-3.5 fill-brand text-brand" />
                  4,6/5
                </span>{" "}
                · 41 avis Google
              </a>
            </div>

            <a
              href={DABADOC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex h-10 w-full items-center justify-between rounded-full border border-white/15 bg-white/8 px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-brand hover:bg-brand"
            >
              <span>Prendre RDV sur DabaDoc</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/15">
                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright + Scroll to Top Button */}
        <div className="footer-el mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/50 sm:flex-row">
          <p>
            Copyright &copy; {new Date().getFullYear()} Cabinet Dentaire Dr
            Wissal Qafli &middot; Agadir. Tous droits réservés.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Retour en haut de la page"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-white transition-colors duration-200 hover:bg-brand"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

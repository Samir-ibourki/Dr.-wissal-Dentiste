import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import {
  ADDRESS_LINES,
  HOURS,
  MAPS_DIRECTIONS,
  MAPS_EMBED_SRC,
  PHONE_LABEL,
  PHONE_TEL,
  SOINS,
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

export default function Contact() {
  const sectionRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    soin: "",
    message: "",
  });

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // header
        gsap.from(".contact-head", {
          y: 22,
          opacity: 0,
          duration: 0.65,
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

        // left card
        const rowTl = gsap.timeline({
          defaults: { ease: "power3.out", force3D: true },
          scrollTrigger: {
            trigger: ".contact-row",
            start: "top 82%",
            once: true,
          },
        });

        rowTl
          .from(".contact-info-card", {
            x: -40,
            opacity: 0,
            duration: 0.75,
            clearProps: "all",
          })
          .from(
            ".contact-form-card",
            {
              x: 40,
              opacity: 0,
              duration: 0.75,
              clearProps: "all",
            },
            "<",
          );

        // location & Map reveal
        gsap.from(".contact-map-block", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
          clearProps: "all",
          scrollTrigger: {
            trigger: ".contact-map-block",
            start: "top 85%",
            once: true,
          },
        });
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      WHATSAPP_MSG,
      form.name.trim() ? `Nom : ${form.name.trim()}` : null,
      form.phone.trim() ? `Téléphone : ${form.phone.trim()}` : null,
      form.email.trim() ? `Email : ${form.email.trim()}` : null,
      form.soin.trim() ? `Soin souhaité : ${form.soin.trim()}` : null,
      form.message.trim() ? `Message : ${form.message.trim()}` : null,
    ].filter(Boolean);

    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-ink/10 bg-white px-4 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      {/* soft top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-[#EEF1FF]/70 via-[#F5F7FF]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-360 px-6 sm:px-10 lg:px-14">
        {/* centered top header */}
        <div className="mx-auto max-w-xl text-center">
          <span className="contact-head inline-flex items-center rounded-full border border-ink/8 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3950C6] shadow-2xs">
            Contact
          </span>

          <h2 className="contact-head mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#1B2350] sm:text-5xl">
            Prendre{" "}
            <span className="bg-linear-to-r from-[#3950C6] to-[#6D84F7] bg-clip-text font-semibold italic text-transparent">
              rendez-vous
            </span>
          </h2>
        </div>

        {/* info card left + form card right */}
        <div className="contact-row mx-auto mt-12 grid max-w-5xl grid-cols-1 items-stretch gap-7 lg:mt-14 lg:grid-cols-12">
          {/* left: contact card */}
          <div className="contact-info-card flex flex-col justify-between rounded-3xl border border-ink/6 bg-white p-7 shadow-[0_14px_40px_rgba(17,19,24,0.05)] sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-[#1B2350]">
                Informations du cabinet
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Une question ou besoin de fixer un créneau ? Contactez notre
                secrétariat par téléphone ou WhatsApp.
              </p>

              {/* divider */}
              <div className="mt-6 divide-y divide-ink/8">
                {/* phone */}
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="group flex items-start gap-3.5 py-4 first:pt-0"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Phone className="size-4" strokeWidth={1.85} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">Téléphone</p>
                    <p className="mt-0.5 text-sm text-ink-secondary group-hover:text-brand">
                      {PHONE_LABEL}
                    </p>
                  </div>
                </a>

                {/* whatsapp */}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 py-4"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <WhatsAppIcon className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">WhatsApp</p>
                    <p className="mt-0.5 text-sm text-ink-secondary group-hover:text-brand">
                      +212 6 50 51 79 40
                    </p>
                  </div>
                </a>

                {/* opening hours */}
                <div className="flex items-start gap-3.5 py-4">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-brand">
                    <Clock className="size-4" strokeWidth={1.85} />
                  </span>
                  <div className="w-full">
                    <p className="text-xs font-semibold text-ink">
                      Horaires d&apos;ouverture
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-ink-secondary">
                      {HOURS.map((item) => (
                        <li
                          key={item.day}
                          className="flex flex-wrap items-center justify-between gap-x-2"
                        >
                          <span>{item.day}</span>
                          <span className="font-medium text-ink">
                            {item.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* location */}
                <div className="flex items-start gap-3.5 pb-0 pt-4">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-brand">
                    <MapPin className="size-4" strokeWidth={1.85} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Notre adresse
                    </p>
                    <div className="mt-1 space-y-0.5 text-xs leading-relaxed text-ink-secondary">
                      {ADDRESS_LINES.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* right : form card */}
          <div className="contact-form-card flex flex-col justify-between rounded-3xl border border-brand/12 bg-[#F6F8FF] p-7 shadow-[0_14px_40px_rgba(109,132,247,0.06)] sm:p-9 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-white px-3.5 py-1 text-[11px] font-medium text-ink shadow-2xs">
                <span>Rendez-vous rapide</span>
              </span>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1B2350] sm:text-3xl">
                Contactez le cabinet
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Remplissez ce formulaire pour préparer votre demande. Votre
                message s&apos;ouvrira directement sur WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <input
                    name="name"
                    type="text"
                    required
                    aria-label="Nom complet"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nom complet"
                    className={inputClass}
                  />

                  <input
                    name="email"
                    type="email"
                    aria-label="Adresse email (optionnel)"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email (optionnel)"
                    className={inputClass}
                  />

                  <input
                    name="phone"
                    type="tel"
                    required
                    aria-label="Numéro de téléphone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Numéro de téléphone"
                    className={inputClass}
                  />

                  {/* Select Care / Treatment */}
                  <div className="relative">
                    <select
                      name="soin"
                      aria-label="Soin souhaité"
                      value={form.soin}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none pr-10 ${
                        form.soin ? "text-ink" : "text-ink-muted/75"
                      }`}
                    >
                      <option value="">Soin souhaité</option>
                      {SOINS.map((soin) => (
                        <option key={soin.id} value={soin.title}>
                          {soin.title}
                        </option>
                      ))}
                      <option value="Bilan / Autre demande">
                        Bilan / Autre demande
                      </option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
                  </div>
                </div>

                <textarea
                  name="message"
                  rows={4}
                  aria-label="Message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Précisez vos disponibilités ou votre question..."
                  className="w-full resize-none rounded-xl border border-ink/10 bg-white p-4 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                />

                {/* Reference-Style Pill Button with Inner White Arrow Circle */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="group inline-flex h-11 items-center gap-3 rounded-full bg-brand py-1.5 pl-6 pr-1.5 text-xs font-semibold text-white shadow-md shadow-brand/25 transition-colors duration-200 hover:bg-brand-hover"
                  >
                    <span>Envoyer le message</span>
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-white text-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="size-4" strokeWidth={2.2} />
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* location */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="contact-map-block text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-white px-3.5 py-1 text-[11px] font-medium text-ink shadow-2xs">
              <MapPin className="size-3.5 text-brand" />
              <span>Notre Localisation</span>
            </span>

            <h3 className="mx-auto mt-4 max-w-2xl text-2xl font-medium leading-tight tracking-[-0.02em] text-[#1B2350] sm:text-4xl">
              Rendez-nous visite au cœur d&apos;Agadir{" "}
              <span className="block text-base font-normal text-ink-secondary sm:mt-1 sm:text-lg">
                Avenue Hassan II · Immeuble Essaada (en face du restaurant
                Daily&apos;s)
              </span>
            </h3>
          </div>

          <div className="contact-map-block relative mt-8 h-72 w-full overflow-hidden rounded-3xl border border-ink/8 bg-surface-soft shadow-[0_14px_40px_rgba(17,19,24,0.06)] sm:h-96">
            {!mapLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 animate-pulse bg-surface-soft text-ink-secondary"
              >
                <MapPin className="size-7 text-brand" strokeWidth={1.75} />
                <span className="text-xs font-medium">
                  Chargement de la carte…
                </span>
              </div>
            )}

            <iframe
              title="Localisation du Cabinet Dentaire Dr Wissal Qafli à Agadir"
              src={MAPS_EMBED_SRC}
              loading="lazy"
              onLoad={() => setMapLoaded(true)}
              referrerPolicy="no-referrer-when-downgrade"
              className={`size-full border-0 transition-opacity duration-500 ${
                mapLoaded ? "opacity-100" : "opacity-0"
              }`}
            />

            <a
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 top-3 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-[#1B2350] px-4 text-xs font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-brand"
            >
              <Navigation className="size-3.5" strokeWidth={2} />
              <span>Itinéraire Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { PHONE_TEL, WHATSAPP_MSG, WHATSAPP_NUMBER } from "../utils/utils";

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

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show cleanly once user scrolls past top Hero area (prevents overlapping Hero pills)
      const isPastHero = window.scrollY > 320;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 260;

      const next = isPastHero && !nearBottom;
      setVisible((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/90 p-1.5 shadow-[0_12px_36px_rgba(17,19,24,0.14)] backdrop-blur-md transition-[opacity,transform] duration-300 sm:bottom-6 sm:right-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Direct Call */}
      <a
        href={`tel:${PHONE_TEL}`}
        aria-label="Appeler le cabinet"
        className="inline-flex size-10 items-center justify-center rounded-full bg-brand text-white shadow-xs transition-colors duration-200 hover:bg-brand-hover"
      >
        <Phone className="size-4" strokeWidth={2} />
      </a>

      {/* Direct WhatsApp */}
      <a
        href={buildWhatsAppUrl(WHATSAPP_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#1FB857]"
      >
        <WhatsAppIcon className="size-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

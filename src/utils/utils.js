export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "soins", label: "Soins" },
  { id: "apropos", label: "À propos" },
  { id: "avis", label: "Avis" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

// Contact & Localisation
export const PHONE_LABEL = "05 28 38 38 37";
export const PHONE_TEL = "+212528383837";
export const WHATSAPP_NUMBER = "212650517940";
export const INSTAGRAM_URL =
  "https://www.instagram.com/cabinet.dentaire.wissal.qafli/";
export const WHATSAPP_MSG =
  "Bonjour, je souhaite prendre rendez-vous au cabinet dentaire du Dr Wissal Qafli.";

export const DABADOC_URL =
  "https://www.dabadoc.com/ma/dentiste/agadir/wissal-qafli";

export const ADDRESS_LINES = [
  "Avenue Hassan II, Rue des Orangers",
  "Immeuble Essaada, 1er étage, Bureau N° 4",
  "Agadir 80000 (en face du restaurant Daily's)",
];

export const HOURS = [
  { day: "Lundi – Vendredi", time: "08:30 – 12:30 · 15:00 – 19:00" },
  { day: "Samedi", time: "08:30 – 13:00" },
  { day: "Dimanche", time: "Fermé" },
];

export const MAPS_QUERY =
  "Cabinet Dentaire Dr Wissal Qafli, Avenue Hassan II, Immeuble Essaada, Agadir";
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&z=17&output=embed`;
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPS_QUERY)}`;

// Hero
export const HERO_STATS = [
  { value: "4,6/5", label: "Note Google · 41 avis" },
  { value: "06", label: "Pôles de soins dentaires" },
  { value: "FR · AR", label: "Accueil bilingue à Agadir" },
];

export const MARQUEE_ITEMS = [
  "Orthodontie",
  "Esthétique du Sourire",
  "Prothèses Dentaires",
  "Endodontie",
  "Pédodontie",
  "Parodontologie",
];

// À propos
export const ABOUT_VISION =
  "Titulaire d'un doctorat en chirurgie dentaire et spécialiste en orthodontie pour adultes et enfants, la Dre Wissal Qafli allie précision clinique, écoute attentive et explications claires au cœur d'Agadir.";

export const ABOUT_PILLARS = [
  {
    title: "Orthodontie avancée",
    desc: "Prise en charge de l'alignement dentaire chez l'enfant et l'adulte, y compris les cas complexes (canines incluses ou ectopiques).",
  },
  {
    title: "Hygiène & ponctualité",
    desc: "Un cabinet propre, apaisant et une équipe attentive au respect de vos horaires de rendez-vous.",
  },
  {
    title: "Devis clair & détaillé",
    desc: "Chaque plan de traitement orthodontique ou prothétique fait l'objet d'un bilan préalable et d'explications transparentes.",
  },
];

// 6 Soins dentaires
export const SOINS = [
  {
    id: "orthodontie",
    badge: "Spécialité phare",
    title: "Orthodontie",
    short: "Alignement dentaire pour adultes, enfants et cas complexes.",
    description:
      "Correction précise de l'alignement dentaire et des décalages chez l'enfant et l'adulte, incluant les traitements orthodontiques complexes (canines incluses ou ectopiques).",
    points: [
      "Adultes & enfants",
      "Cas complexes & canines",
      "Bilan & devis détaillé",
    ],
    image: "/soin-orthodontie.webp",
  },
  {
    id: "esthetique",
    badge: "Sourire",
    title: "Dentisterie esthétique",
    short: "Éclat naturel du sourire et blanchiment dentaire encadré.",
    description:
      "Soins dédiés à l'harmonie, la forme et la luminosité de votre sourire avec des techniques respectueuses de l'émail.",
    points: ["Blanchiment dentaire", "Esthétique du sourire", "Rendu naturel"],
    image: "/soin-esthetique.webp",
  },
  {
    id: "protheses",
    badge: "Restauration",
    title: "Prothèses dentaires",
    short: "Restaurations fixes ou amovibles sur mesure.",
    description:
      "Remplacement et restauration fonctionnelle et esthétique des dents absentes ou fragilisées pour retrouver confort de mastication et naturel.",
    points: [
      "Prothèses fixes & amovibles",
      "Adaptation précise",
      "Devis personnalisé",
    ],
    image: "/soin-protheses.webp",
  },
  {
    id: "endodontie",
    badge: "Conservation",
    title: "Endodontie",
    short: "Traitement précis de l'intérieur de la dent.",
    description:
      "Soins canalaires rigoureux visant à éliminer l'infection ou la douleur et à préserver durablement vos dents naturelles.",
    points: ["Traitement canalaire", "Soins conservateurs", "Confort optimisé"],
    image: "/soin-endodontie.webp",
  },
  {
    id: "pedodontie",
    badge: "Enfants",
    title: "Pédodontie",
    short: "Soins doux et rassurants pensés pour les enfants.",
    description:
      "Accompagnement bienveillant des plus jeunes : prévention, soins des caries et suivi de la croissance dentaire sans appréhension.",
    points: ["Approche douce", "Prévention précoce", "Suivi de croissance"],
    image: "/soin-pedodontie.webp",
  },
  {
    id: "parodontologie",
    badge: "Gencives",
    title: "Parodontologie",
    short: "Prévention et traitement des maladies des gencives.",
    description:
      "Dépistage, détartrage approfondi et prise en charge des inflammations gingivales pour préserver les tissus de soutien des dents.",
    points: ["Santé des gencives", "Détartrage & soins", "Suivi régulier"],
    image: "/soin-parodontologie.webp",
  },
];

// Avis Patients (basés sur les 41 avis Google & DabaDoc)
export const REVIEWS_SUMMARY = {
  rating: "4,6",
  count: "41 avis vérifiés",
  source: "Google & DabaDoc",
};

export const REVIEW_HIGHLIGHTS = [
  {
    name: "Patient vérifié",
    context: "Hygiène & pédagogie · Google",
    quote:
      "En plus d'une hygiène irréprochable et d'un accueil agréable, elle prend le temps d'expliquer chaque geste, ce qui rassure énormément. Les soins sont délicats, efficaces et le résultat est parfait.",
  },
  {
    name: "Khdija Belfedil",
    context: "Soins dentaires · Google",
    quote:
      "Une dentiste exceptionnelle, douce, compétente et très attentionnée. Son professionnalisme et la qualité de ses soins inspirent confiance. Je la recommande sans hésitation.",
  },
  {
    name: "Yassine Mahrous",
    context: "Orthodontie · Local Guide Google",
    quote:
      "Après un traitement de presque 3 ans (appareil dentaire et autres prestations), Dr Wissal a toujours démontré un haut niveau de professionnalisme, écoute attentive et conseils pertinents. Je recommande 5/5.",
  },
  {
    name: "Nadège Auffret",
    context: "Urgence dentaire · Local Guide Google",
    quote:
      "Une dentiste exceptionnelle qui a tout simplement sauvé nos vacances ! Pris en urgence le matin à Agadir, j'ai été soigné avec une rapidité et une efficacité remarquables.",
  },
  {
    name: "Yassine Saadi",
    context: "Urgence & écoute · Google",
    quote:
      "Je recommande vivement le Cabinet Dentaire Dr Wissal Qafli à Agadir. J'ai été pris en charge en cas d'urgence, avec un grand professionnalisme, beaucoup d'écoute et une efficacité remarquable.",
  },
  {
    name: "Joan Williams",
    context: "Urgence & soins · Local Guide Google",
    quote:
      "Arriving from the UK with severe toothache, I saw Dr Wissal Qafli. She was professional, caring and gentle. The extraction was quick and painless, and she repaired my broken front teeth.",
  },
  {
    name: "Fatima Akharraz",
    context: "Consultation · Google",
    quote:
      "Dès ma première consultation, j'ai été impressionnée par son écoute attentive et son professionnalisme. Elle a su prendre le temps d'expliquer chaque étape du diagnostic.",
  },
  {
    name: "Jean (JP D)",
    context: "Couronnes & soins · Google",
    quote:
      "Je tiens à remercier chaleureusement le Dr Wissal Qafli pour son professionnalisme exceptionnel. J'ai effectué plusieurs soins, dont des extractions et la pose de couronnes, et tout s'est déroulé parfaitement.",
  },
  {
    name: "Hanane Marhom",
    context: "Soins & accueil · Google",
    quote:
      "Très bonne expérience. Une personne très gentille et professionnelle. Service de qualité, je recommande vivement !",
  },
  {
    name: "PPTips",
    context: "Cabinet & délicatesse · Google",
    quote:
      "Professionnelle, accueillante et très à l'écoute. Aimable et empathique, cabinet bien équipé. Les soins et interventions sont faits avec délicatesse et tact.",
  },
  {
    name: "Kin Nam",
    context: "Accueil · Google",
    quote: "شكرا على المعاملة وحسن الاستقبال 😍",
  },
  {
    name: "Mahdi Skalli",
    context: "Soins & accueil · Google",
    quote:
      "Soins au top. Très bon accueil, attentive et professionnelle. Je la recommande.",
  },
  {
    name: "Hakima Erggali",
    context: "Consultation · Google",
    quote:
      "Très accueillante, professionnelle dans son travail et très correcte.",
  },
];

export const GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Cabinet+Dentaire+Dr+Wissal+Qafli+Agadir";

// FAQ
export const FAQS = [
  {
    q: "Comment prendre rendez-vous au cabinet ?",
    a: "Vous pouvez appeler directement le secrétariat au 05 28 38 38 37, écrire sur WhatsApp au 06 50 51 79 40 ou réserver depuis la fiche DabaDoc de la Dre Wissal Qafli.",
  },
  {
    q: "Comment sont établis les tarifs et devis ?",
    a: "Chaque traitement (notamment en orthodontie ou prothèse dentaire) commence par un bilan clinique complet suivi d'un devis clair et détaillé avant le début des soins.",
  },
  {
    q: "Prenez-vous en charge l'orthodontie pour adultes et enfants ?",
    a: "Oui. Le cabinet accompagne aussi bien les enfants (pédodontie et orthodontie précoce) que les adultes, y compris pour des cas orthodontiques complexes.",
  },
  {
    q: "Où se situe exactement le cabinet à Agadir ?",
    a: "Avenue Hassan II, Rue des Orangers, Immeuble Essaada, 1er étage, Bureau N° 4 à Agadir — juste en face du restaurant Daily's.",
  },
  {
    q: "Quelles langues sont parlées au cabinet ?",
    a: "L'équipe vous accueille et vous explique vos soins en français et en arabe.",
  },
];

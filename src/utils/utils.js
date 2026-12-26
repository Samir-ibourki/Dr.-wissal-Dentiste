export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "soins", label: "Soins" },
  { id: "avis", label: "Avis" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

// Contact & Localisation
export const PHONE_LABEL = "05 28 38 38 37";
export const PHONE_TEL = "+212528383837";
export const WHATSAPP_NUMBER = "212650517940";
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
    description:
      "Correction de l'alignement dentaire chez l'enfant et l'adulte, incluant les traitements orthodontiques complexes.",
    points: ["Adultes & enfants", "Cas complexes & canines"],
  },
  {
    id: "esthetique",
    badge: "Sourire",
    title: "Dentisterie esthétique",
    description:
      "Soins dédiés à l'harmonie et à l'éclat naturel de votre sourire, dont le blanchiment dentaire encadré.",
    points: ["Blanchiment dentaire", "Esthétique du sourire"],
  },
  {
    id: "protheses",
    badge: "Restauration",
    title: "Prothèses dentaires",
    description:
      "Remplacement et restauration fonctionnelle et esthétique des dents absentes ou abîmées.",
    points: ["Prothèses fixes & amovibles", "Devis personnalisé"],
  },
  {
    id: "endodontie",
    badge: "Conservation",
    title: "Endodontie",
    description:
      "Traitement précis de l'intérieur de la dent afin de soulager la douleur et préserver vos dents naturelles.",
    points: ["Traitement canalaire", "Soins conservateurs"],
  },
  {
    id: "pedodontie",
    badge: "Enfants",
    title: "Pédodontie",
    description:
      "Soins dentaires doux et adaptés aux plus jeunes pour prévenir les caries et accompagner la croissance.",
    points: ["Approche rassurante", "Suivi préventif"],
  },
  {
    id: "parodontologie",
    badge: "Gencives",
    title: "Parodontologie",
    description:
      "Dépistage et prise en charge des maladies des gencives et des tissus de soutien des dents.",
    points: ["Santé gingivale", "Détartrage & suivi"],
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
    tag: "Compétence & précision",
    quote:
      "Des explications claires à chaque étape du traitement et une vraie maîtrise en orthodontie et soins dentaires.",
    author: "Retours patients · Google",
  },
  {
    tag: "Accueil & ponctualité",
    quote:
      "Une équipe chaleureuse et bienveillante, avec un respect apprécié des horaires de rendez-vous.",
    author: "Retours patients · DabaDoc",
  },
  {
    tag: "Propreté & confort",
    quote:
      "Un cabinet propre, soigné et rassurant en plein centre d'Agadir, facile d'accès en face de Daily's.",
    author: "Retours patients · Google",
  },
];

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

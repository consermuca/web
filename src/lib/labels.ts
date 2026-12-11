import type { Locale } from "../i18n/locales";

export const CATEGORIES: Record<string, { label: string; dot: string; bar: string }> = {
  noticias: { label: "Noticias", dot: "bg-brand-cyan", bar: "border-t-brand-cyan" },
  talento: { label: "Talento Consermuca", dot: "bg-brand-red", bar: "border-t-brand-red" },
  blog: { label: "Blog", dot: "bg-brand-orange", bar: "border-t-brand-orange" },
  eventos: { label: "Eventos", dot: "bg-brand-green", bar: "border-t-brand-green" },
  logros: { label: "Logros", dot: "bg-brand-yellow", bar: "border-t-brand-yellow" },
};

type LabelTable = Record<string, Record<Locale, string>>;

export const AREAS_CATEDRA: Record<string, string> = {
  cuerdas: "Cuerdas",
  vientos: "Vientos",
  percusion: "Percusión",
  teclado: "Teclado",
  canto: "Canto",
  teoria: "Teoría y lenguaje",
  practica: "Práctica colectiva",
  composicion: "Composición",
  otro: "Otros instrumentos",
};

const AREAS_LABELS: LabelTable = {
  cuerdas: { es: "Cuerdas", en: "Strings", fr: "Cordes", de: "Streicher", it: "Archi" },
  vientos: { es: "Vientos", en: "Winds", fr: "Vents", de: "Bläser", it: "Fiati" },
  percusion: { es: "Percusión", en: "Percussion", fr: "Percussion", de: "Schlagzeug", it: "Percussioni" },
  teclado: { es: "Teclado", en: "Keyboard", fr: "Clavier", de: "Tasteninstrumente", it: "Tastiera" },
  canto: { es: "Canto", en: "Voice", fr: "Chant", de: "Gesang", it: "Canto" },
  teoria: {
    es: "Teoría y lenguaje",
    en: "Music theory and language",
    fr: "Théorie et langage",
    de: "Musiktheorie und Sprache",
    it: "Teoria e linguaggio",
  },
  practica: {
    es: "Práctica colectiva",
    en: "Collective practice",
    fr: "Pratique collective",
    de: "Gemeinsames Musizieren",
    it: "Pratica collettiva",
  },
  composicion: { es: "Composición", en: "Composition", fr: "Composition", de: "Komposition", it: "Composizione" },
  otro: {
    es: "Otros instrumentos",
    en: "Other instruments",
    fr: "Autres instruments",
    de: "Weitere Instrumente",
    it: "Altri strumenti",
  },
};

export const PROGRAMAS_CATEDRA: Record<string, string> = {
  ordinario: "Programa Ordinario",
  adulto: "Programa Adulto",
  composicion: "Programa de Composición",
};

const PROGRAMAS_LABELS: LabelTable = {
  ordinario: {
    es: "Programa Ordinario",
    en: "Standard Programme",
    fr: "Programme ordinaire",
    de: "Regelprogramm",
    it: "Programma ordinario",
  },
  adulto: {
    es: "Programa Adulto",
    en: "Adult Programme",
    fr: "Programme adulte",
    de: "Erwachsenenprogramm",
    it: "Programma adulti",
  },
  composicion: {
    es: "Programa de Composición",
    en: "Composition Programme",
    fr: "Programme de composition",
    de: "Kompositionsprogramm",
    it: "Programma di composizione",
  },
};

export const ROLES_PERSONA: Record<string, string> = {
  docente: "Claustro docente",
  administrativo: "Personal administrativo",
  directivo: "Dirección",
  asesor: "Asesoría",
};

const ROLES_LABELS: LabelTable = {
  docente: {
    es: "Claustro docente",
    en: "Faculty",
    fr: "Corps enseignant",
    de: "Lehrkörper",
    it: "Corpo docente",
  },
  administrativo: {
    es: "Personal administrativo",
    en: "Administrative staff",
    fr: "Personnel administratif",
    de: "Verwaltungspersonal",
    it: "Personale amministrativo",
  },
  directivo: { es: "Dirección", en: "Leadership", fr: "Direction", de: "Leitung", it: "Direzione" },
  asesor: { es: "Asesoría", en: "Advisory", fr: "Conseil", de: "Beratung", it: "Consulenza" },
};

export const TIPOS_AGRUPACION: Record<string, string> = {
  orquesta: "Orquesta",
  coro: "Coro",
  ensamble: "Ensamble",
  camara: "Música de cámara",
};

const AGRUPACION_LABELS: LabelTable = {
  orquesta: { es: "Orquesta", en: "Orchestra", fr: "Orchestre", de: "Orchester", it: "Orchestra" },
  coro: { es: "Coro", en: "Choir", fr: "Chœur", de: "Chor", it: "Coro" },
  ensamble: { es: "Ensamble", en: "Ensemble", fr: "Ensemble", de: "Ensemble", it: "Ensemble" },
  camara: {
    es: "Música de cámara",
    en: "Chamber music",
    fr: "Musique de chambre",
    de: "Kammermusik",
    it: "Musica da camera",
  },
};

export const TIPOS_TALLER: Record<string, string> = {
  taller: "Taller",
  masterclass: "Masterclass",
  charla: "Charla",
  curso: "Curso",
};

const TALLER_LABELS: LabelTable = {
  taller: { es: "Taller", en: "Workshop", fr: "Atelier", de: "Werkstatt", it: "Laboratorio" },
  masterclass: { es: "Masterclass", en: "Masterclass", fr: "Masterclass", de: "Meisterklasse", it: "Masterclass" },
  charla: { es: "Charla", en: "Talk", fr: "Conférence", de: "Vortrag", it: "Incontro" },
  curso: { es: "Curso", en: "Course", fr: "Cours", de: "Kurs", it: "Corso" },
};

function labelFrom(table: LabelTable, value: string, lang: Locale) {
  return table[value]?.[lang] ?? table[value]?.es ?? value;
}

export const getAreaLabel = (area: string, lang: Locale = "es") => labelFrom(AREAS_LABELS, area, lang);
export const getProgramaLabel = (programa: string, lang: Locale = "es") => labelFrom(PROGRAMAS_LABELS, programa, lang);
export const getRolLabel = (rol: string, lang: Locale = "es") => labelFrom(ROLES_LABELS, rol, lang);
export const getTipoAgrupacion = (tipo: string, lang: Locale = "es") => labelFrom(AGRUPACION_LABELS, tipo, lang);
export const getTipoTaller = (tipo: string, lang: Locale = "es") => labelFrom(TALLER_LABELS, tipo, lang);

export const EMOJI_AREA: Record<string, string> = {
  cuerdas: "🎻",
  vientos: "🎷",
  percusion: "🥁",
  teclado: "🎹",
  canto: "🎤",
  teoria: "🎼",
  practica: "🎶",
  composicion: "✍️",
  otro: "🪗",
};

const dateFormatters = new Map<string, Intl.DateTimeFormat>();
const dateTimeFormatters = new Map<string, Intl.DateTimeFormat>();

function getDateFormatter(locale: string) {
  const cached = dateFormatters.get(locale);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  dateFormatters.set(locale, formatter);
  return formatter;
}

function getDateTimeFormatter(locale: string) {
  const cached = dateTimeFormatters.get(locale);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  dateTimeFormatters.set(locale, formatter);
  return formatter;
}

export const formatDate = (date: Date, locale = "es-VE") => getDateFormatter(locale).format(date);
export const formatDateTime = (date: Date, locale = "es-VE") => getDateTimeFormatter(locale).format(date);

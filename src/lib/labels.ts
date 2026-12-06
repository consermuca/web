export const CATEGORIES: Record<string, { label: string; dot: string; bar: string }> = {
  noticias: { label: "Noticias", dot: "bg-brand-cyan", bar: "border-t-brand-cyan" },
  talento: { label: "Talento Consermuca", dot: "bg-brand-red", bar: "border-t-brand-red" },
  blog: { label: "Blog", dot: "bg-brand-orange", bar: "border-t-brand-orange" },
  eventos: { label: "Eventos", dot: "bg-brand-green", bar: "border-t-brand-green" },
  logros: { label: "Logros", dot: "bg-brand-yellow", bar: "border-t-brand-yellow" },
};

export const TIPOS_AGRUPACION: Record<string, string> = {
  orquesta: "Orquesta",
  coro: "Coro",
  ensamble: "Ensamble",
  camara: "Música de cámara",
};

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

export const PROGRAMAS_CATEDRA: Record<string, string> = {
  ordinario: "Programa Ordinario",
  adulto: "Programa Adulto",
  composicion: "Programa de Composición",
};

export const ROLES_PERSONA: Record<string, string> = {
  docente: "Claustro docente",
  administrativo: "Personal administrativo",
  directivo: "Dirección",
  asesor: "Asesoría",
};

export const TIPOS_TALLER: Record<string, string> = {
  taller: "Taller",
  masterclass: "Masterclass",
  charla: "Charla",
  curso: "Curso",
};

const dateFormatter = new Intl.DateTimeFormat("es-VE", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-VE", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export const formatDate = (date: Date) => dateFormatter.format(date);
export const formatDateTime = (date: Date) => dateTimeFormatter.format(date);

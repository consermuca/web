import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

const notas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notas" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(["noticias", "talento", "blog", "eventos", "logros"]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    imagen: z.object({ src: image(), alt: z.string() }).optional(),
  }),
});

const agrupaciones = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/agrupaciones" }),
  schema: ({ image }) => z.object({
    nombre: z.string(),
    tipo: z.enum(["orquesta", "coro", "ensamble", "camara"]),
    director: z.string().optional(),
    dotacion: z.string(),
    fotos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    catedras: z.array(reference("catedras")).default([]),
    youtube: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
    orden: z.number().default(99),
  }),
});

const conciertos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/conciertos" }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    lugar: z.string(),
    agrupaciones: z.array(reference("agrupaciones")).default([]),
    catedras: z.array(reference("catedras")).default([]),
    youtube: z.string().url().optional(),
  }),
});

const personas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/personas" }),
  schema: ({ image }) => z.object({
    nombre: z.string(),
    roles: z.array(z.enum(["docente", "administrativo", "directivo", "asesor"])).min(1),
    cargo: z.string().optional(),
    resumen: z.string(),
    fotos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    catedras: z.array(reference("catedras")).default([]),
    redes: z.array(z.object({ etiqueta: z.string(), url: z.string().url() })).default([]),
    videos: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
    orden: z.number().default(99),
  }),
});

const catedras = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/catedras" }),
  schema: ({ image }) => z.object({
    nombre: z.string(),
    area: z.enum(["cuerdas", "vientos", "percusion", "teclado", "canto", "teoria", "practica", "composicion", "otro"]),
    programas: z.array(z.enum(["ordinario", "adulto", "composicion"])).default(["ordinario"]),
    disponible: z.boolean().default(true),
    fotos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    objetivos: z.string(),
    videosInspiracionales: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
    orden: z.number().default(99),
  }),
});

const talleres360 = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/talleres360" }),
  schema: z.object({
    nombre: z.string(),
    tipo: z.enum(["taller", "masterclass", "charla", "curso"]),
    descripcion: z.string(),
    profesor: z.string().optional(),
    orden: z.number().default(99),
  }),
});

const traducciones = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/traducciones" }),
  schema: z.object({
    nombre: z.string().optional(),
    cargo: z.string().optional(),
    resumen: z.string().optional(),
    objetivos: z.string().optional(),
    dotacion: z.string().optional(),
    director: z.string().optional(),
    titulo: z.string().optional(),
    lugar: z.string().optional(),
    descripcion: z.string().optional(),
    profesor: z.string().optional(),
    fotosAlt: z.array(z.string()).optional(),
    redesEtiquetas: z.array(z.string()).optional(),
    youtubeTitulos: z.array(z.string()).optional(),
  }),
});

export const collections = { notas, agrupaciones, conciertos, personas, catedras, talleres360, traducciones };

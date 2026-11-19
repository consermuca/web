import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

const notas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notas" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(["noticias", "talento", "blog", "eventos", "logros"]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const agrupaciones = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/agrupaciones" }),
  schema: z.object({
    nombre: z.string(),
    tipo: z.enum(["orquesta", "coro", "ensamble", "camara"]),
    dotacion: z.string(),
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
  schema: z.object({
    nombre: z.string(),
    rol: z.enum(["docente", "administrativo", "directivo"]),
    resumen: z.string(),
    catedras: z.array(reference("catedras")).default([]),
    redes: z.array(z.object({ etiqueta: z.string(), url: z.string().url() })).default([]),
    videos: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
    orden: z.number().default(99),
  }),
});

const catedras = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/catedras" }),
  schema: z.object({
    nombre: z.string(),
    area: z.enum(["cuerdas", "vientos", "percusion", "teclado", "canto", "teoria", "otro"]),
    objetivos: z.string(),
    videoInspiracional: z.object({ titulo: z.string(), url: z.string().url() }).optional(),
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

export const collections = { notas, agrupaciones, conciertos, personas, catedras, talleres360 };

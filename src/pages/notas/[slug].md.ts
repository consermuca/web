import { getCollection } from "astro:content";
import type { GetStaticPaths, APIRoute } from "astro";

export const getStaticPaths = (async () => {
  const notas = await getCollection("notas", ({ data }) => !data.draft);
  return notas.map((nota) => ({ params: { slug: nota.id }, props: { nota } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { nota } = props;
  const frontmatter = [
    `# ${nota.data.title}`,
    ``,
    `> ${nota.data.description}`,
    ``,
    `- Categoría: ${nota.data.category}`,
    `- Fecha: ${nota.data.date.toISOString().slice(0, 10)}`,
    `- Etiquetas: ${nota.data.tags.map((tag: string) => `#${tag}`).join(" ")}`,
    ``,
    `---`,
    ``,
  ].join("\n");

  return new Response(frontmatter + (nota.body ?? ""), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

# Consermuca Web

Starter de sitio institucional para el Conservatorio de Música de Carabobo.

## Stack

- Astro (sitio estático por defecto, sin runtime de framework en el cliente)
- Bun
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- Componentes `.astro` propios
- Lucide Astro (`@lucide/astro`)
- Docker Compose para desarrollo

## Requisitos

- Docker + Docker Compose, o Bun instalado localmente.

## Iniciar con Docker

```bash
docker compose up --build
```

Abrir http://localhost:4321

## Iniciar con Bun local

```bash
bun install
bun run dev
```

## Comandos

```bash
bun run dev      # servidor local
bun run check    # validación Astro/TypeScript
bun run build    # build de producción
bun run preview  # previsualizar build
```

## Estructura

```text
src/
├── components/
│   ├── SectionHeading.astro
│   └── SiteHeader.astro
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
└── styles/
    └── global.css
```

## Antes de publicar

1. Reemplazar el monograma provisional del header por el logotipo oficial entregado por el Conservatorio. No reconstruir ni alterar el logo.
2. Confirmar correo, teléfono, dirección, redes sociales y enlaces institucionales. El correo del CTA es provisional.
3. Sustituir los textos de ejemplo por información institucional validada.
4. Añadir fotografías autorizadas de clases, docentes, estudiantes, instrumentos, ensambles y conciertos.
5. Confirmar oferta académica, edades, requisitos, calendario y proceso de admisión.
6. Añadir páginas interiores (institución, oferta académica, admisiones, noticias/agenda, contacto).
7. Revisar contraste, navegación por teclado, textos alternativos, formularios y políticas de privacidad.
8. Ejecutar `bun run check` y `bun run build`.

## Notas

- El diseño inicial es una base visual y técnica, no una publicación final.
- Los textos de programas académicos, actividades y contacto son placeholders y deben verificarse.
- Se evita React y otras islas interactivas mientras no sean necesarias. La navegación móvil usa JavaScript nativo.
- `latest` facilita el primer bootstrap; para builds reproducibles, conservar `bun.lock` en el repositorio y actualizar dependencias de forma controlada.

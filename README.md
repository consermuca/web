# Consermuca Web

Starter de sitio institucional para el Conservatorio de Música de Carabobo.

## Stack

- Astro (sitio estático por defecto, sin runtime de framework en el cliente)
- Bun
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- Componentes `.astro` propios
- Lucide Astro (`@lucide/astro`)
- Isla Solid (`@astrojs/solid-js`) solo para el dictado de notas
- i18n estático con detección de idioma en cliente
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
bun test tests/note-dictation.test.ts  # pruebas del dictado
```

## Idiomas

- Español por defecto en `/`.
- Inglés, francés, alemán e italiano en `/en/`, `/fr/`, `/de/`, `/it/`.
- Detección del idioma del navegador en cliente y selector manual en header, menú móvil y footer.
- El dominio configurado para canonical, hreflang y sitemap es `https://www.consermuca.edu.ve`.
- Las páginas sin traducción oficial muestran el contenido español con un aviso visible.
- El alcance actual traduce la UI global, el inicio, el 404, Conservatorio, Formación, Admisión, Consermuca 360, Dictado, Nuestra Gente y Vida Musical, incluido el contenido de `personas`, `catedras`, `agrupaciones`, `conciertos` y `talleres360`. Notas permanece en español.
- Las traducciones viven en `src/content/traducciones/<coleccion>/<locale>/<slug>.md` y se resuelven con `src/i18n/content.ts`. Son provisionales hasta su validación institucional; si falta una traducción, se usa el español canónico.
- La fuente de verdad del contenido nuevo es el español: se escribe primero el original y de él se derivan las demás lenguas, salvo que se declare explícitamente que el original está en otro idioma. Guía: `docs/i18n/GUIA-CONTENIDO.md`.
- Detalles de rutas y fallback en `docs/adr/ADR-0002-i18n-multilenguaje.md`; modelo de contenido traducido en `docs/adr/ADR-0003-traduccion-contenido.md`.

## Solución de problemas con Docker

Si tras editar `src/content.config.ts` (schemas de las colecciones) el dev server sirve datos viejos o da errores 500 aunque `bun run build` pase, el caché de contenido en `.astro/` quedó viejo. Se resetea así:

```bash
docker compose down
docker compose run --rm --no-deps web rm -rf /app/.astro
docker compose up -d
```

## Estructura

```text
src/
├── components/
│   ├── SectionHeading.astro
│   └── SiteHeader.astro
├── i18n/
│   ├── locales.ts
│   ├── ui.ts
│   └── utils.ts
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
└── styles/
    └── global.css
```

## Integración de fotografías

La fuente canónica es `../imagenes/` (fuera del repositorio). `Fotos_CMC/` queda como respaldo sin editar. El script `bun scripts/import-fotos.mjs` ordena, deduplica y copia a `imagenes/_normalizado/`, convierte a WebP y actualiza los bloques `fotos` de personas, cátedras y agrupaciones. Usa `--dry-run` para revisar sin escribir. Requiere `magick`.

Tras ejecutarlo, reinicia el dev server (`docker compose restart web`). Vite puede conservar en caché el estado intermedio y mostrar `NoImageMetadata` aunque las imágenes ya sean válidas.

Convención: `src/content/{personas,catedras,agrupaciones}/fotos/<slug>/NN.webp`, con `01.webp` como imagen principal. Los retratos salen de las carpetas de personas, las fotos de cátedra de `materias_fotos/` y las de agrupaciones de sus carpetas.

## Fotos de personas

Las fotografías del equipo van en `src/content/personas/fotos/<persona-id>/` y se referencian en el frontmatter de cada ficha:

```yaml
fotos:
  - src: "./fotos/maria-vadell/01.webp"
    alt: "Retrato de María Vadell"
```

La primera foto es la principal (tarjetas, cabecera y fila de profesores de la cátedra); las demás forman la galería al final de la ficha. En la ficha de la persona, el retrato principal se puede ampliar en un lightbox accesible (clic, Enter o Espacio; se cierra con Escape, el botón de cierre o clic fuera). Mientras no haya fotografía oficial, la web muestra un placeholder provisional que no abre el lightbox.

El campo `roles` es una lista: una misma persona puede ser docente y además directiva, asesora o administrativa (por ejemplo, `roles: ["docente", "directivo"]`). Cada persona tiene un solo perfil y aparecerá en todas las secciones de Nuestra Gente que correspondan a sus roles.

## Cátedras

El pensum vive en `src/content/catedras/`. Campos propios del frontmatter:

- `area`: agrupa las tarjetas en la página de Formación (`teoria`, `cuerdas`, `vientos`, `teclado`, `percusion`, `canto`, `practica`, `composicion`, `otro`).
- `programas`: lista con `ordinario`, `adulto` y/o `composicion`; la página de Formación agrupa por programa.
- `disponible: false`: muestra el aviso "No disponible" (p. ej. Arpa Clásica y Canto Lírico, según el pensum publicado).
- `videosInspiracionales`: lista de videos curados (`titulo` + `url`) que se muestran en la ficha de la cátedra.
- `fotos`: lista de imágenes en `src/content/catedras/fotos/<catedra-id>/` con `src` y `alt`. La primera imagen aparece en la tarjeta y, si hay dos o más, la ficha muestra un carrusel bajo el encabezado. Sin fotos, la tarjeta usa un emoji por área.

Las imágenes de cátedra son ilustrativas y no sustituyen el archivo fotográfico oficial.

La asignación docente se hace desde la ficha de cada persona (campo `catedras`); la página de la cátedra lista automáticamente a quienes la imparten.

Las descripciones de los programas Ordinario, Adulto y Composición se editan en `src/pages/formacion/index.astro` y aparecen bajo el título de cada pestaña del pensum.

## Dictado de notas

`/formacion/dictado` es la única isla interactiva del sitio. Usa SolidJS y Web Audio para reproducir notas aisladas y evaluar su identificación por clase de altura, con modo progresivo y modo personalizado. No requiere backend ni samples remotos. La lógica está adaptada de Bingen's Symphonia Music Lab (MIT); ver `THIRD_PARTY_NOTICES.md`. La página incluye una sección de otros recursos de estudio con enlaces a Teoria.com, LANDR y aplicaciones de Google Play. La decisión de integrar Solid está en `docs/adr/ADR-0001-isla-solid-dictado.md`.

El cambio entre programas se anima con un fundido y una transición de altura del contenedor `#pensum-panels`. Los grupos de instrumentos funcionan como acordeón exclusivo (al abrir uno se cierran los demás) con animación de altura y opacidad. Ambas transiciones respetan `prefers-reduced-motion`.

## Agrupaciones

Las fotografías de agrupaciones van en `src/content/agrupaciones/fotos/<agrupacion-id>/` y se referencian en el frontmatter:

```yaml
fotos:
  - src: "./fotos/coro-voces-mixtas/01.webp"
    alt: "Imagen de la agrupación Coro de Voces Mixtas, imagen 1 de 2."
```

La primera foto aparece en la tarjeta de Vida Musical y, si hay dos o más, la ficha muestra un carrusel bajo el encabezado. Las agrupaciones sin foto usan un icono provisional. El campo opcional `director` muestra la dirección artística en la tarjeta y en la ficha.

## Contacto y ubicación

Datos oficiales en `SiteFooter.astro` y en la sección «Ubicación y contacto» de `conservatorio.astro`:

- Dirección: Av. 104-B, Urb. Santa Cecilia, casa 121-25, Valencia, Edo. Carabobo, Venezuela.
- Teléfono: +58 424-4042728 · Correo: consermuca@gmail.com.
- Horario: lunes a viernes, 9:00 a 17:00 (según programa y nivel); sábados, 8:00 a 15:00.
- RIF J-307876387 · Registro Ministerio de Educación R-008808.

El botón flotante `WhatsAppButton.astro` aparece en todas las páginas y abre `wa.me/584244042728` con un mensaje precargado. Se desactiva durante el splash del inicio.

El mapa usa `MapEmbed.astro` con las coordenadas exactas `10.2003415, -68.0116296` y carga automáticamente con `loading="lazy"` al acercarse a la vista; el enlace «Abrir en Google Maps» funciona sin JavaScript.

## Redes sociales

El componente `SocialLinks.astro` centraliza los enlaces oficiales y se usa en el footer, la sección de contacto y el menú móvil.

- Facebook: https://www.facebook.com/consermucaoficial.estadocarabobovenezuela
- X: https://twitter.com/consermucacmc
- Instagram: https://www.instagram.com/consermucacmc/
- YouTube: https://www.youtube.com/channel/UCS7shShELPNUtK3ena7mkZQ

## Notas y blog

Las notas viven en `src/content/notas/` (Markdown) y sus imágenes en `src/content/notas/imagenes/<slug>/`. El frontmatter admite `title`, `description`, `date`, `category` (`noticias`, `talento`, `blog`, `eventos`, `logros`), `tags`, `draft` e `imagen` opcional (`src` + `alt`).

El blog oficial se importa con:

```bash
bun scripts/import-notas.mjs
```

Flags: `--dry-run`, `--limit=N`, `--slug=SLUG`, `--no-overwrite`, `--skip-images`. El script consulta la API de WordPress, convierte el HTML a Markdown, genera slugs legibles, mapea la categoría (`talento` si el post está en Talento CONSERMUCA; si no, `noticias`), usa la categoría como etiqueta y descarga la imagen destacada y las inline en WebP (requiere `magick` o `cwebp`). `--skip-images` reutiliza las imágenes ya descargadas al reprocesar texto.

El listado se pagina a 9 notas por página: `/notas` es la página 1 y `/notas/pagina/N` el resto. Las etiquetas se paginan igual: `/notas/tag/<tag>` y `/notas/tag/<tag>/pagina/N`. Las tarjetas usan AVIF/WebP con `srcset`/`sizes` y `content-visibility` para diferir el render fuera de pantalla.

## Pantalla de bienvenida

El home muestra una pantalla inicial (`IntroOverlay.astro`) la primera vez: logo grande, sonido en `public/audio/intro-violin.mp3` y morph del logo hacia el logo del header. El estado se guarda en `localStorage` (`consermuca_intro_seen`), así que no se repite; `?intro=1` fuerza la reproducción y `prefers-reduced-motion` la omite. El audio solo suena tras el clic (política de autoplay del navegador).

## Contraste de color

Objetivo: WCAG 2.2 AA. Texto normal ≥ 4,5:1; texto grande e íconos o controles ≥ 3:1. La accesibilidad prevalece sobre conservar un color de marca (`SKILLS/SKILL.md:108-127`).

Los colores base del pentagrama y los logotipos no se cambiaron. Se añadieron variantes para texto e íconos sobre fondos claros en `src/styles/global.css`:

| Token | Valor | Uso | Ratio comprobado |
| --- | --- | --- | --- |
| `--color-brand-cyan-ink` | `#006d8f` | Texto e íconos sobre papel, superficie y `cyan/10` | 5,86 / 5,32 / 5,30 |
| `--color-brand-orange-ink` | `#a34f00` | Texto sobre papel, superficie y `orange/10` | 5,71 / 5,19 / 5,22 |
| `--color-brand-red-ink` | `#c4161c` | Hover sobre superficie | 5,48 |
| `--color-brand-green-ink` | `#16743f` | Texto sobre papel | 5,83 |

Cambios aplicados:

- Texto secundario del footer: `text-white/40` → `text-white/55` (3,72:1 → 6,24:1 sobre tinta).
- Cian: eyebrows, círculos de íconos, íconos de fecha y lugar, subrayado de la playlist. Antes 2,60–2,88:1; ahora 5,30–5,86:1.
- Naranja: avisos de demostración y eyebrows. Antes 2,39–2,62:1; ahora 5,22–5,71:1.
- Rojo: hover del submenú sobre superficie. Antes 4,32:1; ahora 5,48:1.
- Verde: eyebrow «Normativa». Antes 3,54:1; ahora 5,83:1.
- Botones negros: fondo tinta, texto blanco y `hover:bg-brand-red-ink`; blanco sobre rojo oscuro 6,04:1. Los 3 enlaces sobre superficie usan el mismo hover (5,48:1).
- Botones amarillos: fondo amarillo y texto tinta, 16,04:1.
- Causa del texto negro en botones: `a { color: inherit }` y `button { font: inherit }` estaban fuera de `@layer base`; esas reglas sin capa ganaban a `.text-white` y `.text-sm`. Ahora viven en `@layer base`, así que prevalecen las utilidades.
- Etiquetas de botón: `text-xs` → `text-sm` en el header, el enlace del footer y los filtros de Notas.
- Bordes de botón: `ink/20` → `ink/60` (1,59 → 5,44) y `white/30|35` → `white/50` (5,32 sobre tinta).
- Se conservaron los íconos verdes (3,15:1 o más, suficiente para gráficos) y el amarillo sobre tinta (16,04:1). La hipótesis de amarillo sobre papel se descartó: `notas/index.astro:18` está dentro de una sección `bg-ink`.

Diferido: `--color-line` queda en 1,29:1 sobre papel y 1,17:1 sobre superficie. Las tarjetas no dependen solo del borde para identificarse; si un control futuro usa el borde como único indicador, hay que oscurecer ese token.

Verificación ejecutada:

```bash
docker compose run --rm --no-deps web bun run check
docker compose run --rm --no-deps web bun run build
git diff --check
```

Resultados: `check` con 0 errores y 0 warnings (78 hints ya existentes por deprecaciones), `build` con 120 páginas, `git diff --check` limpio. El CSS compilado contiene los cuatro tokens y sus utilidades, incluidas `hover:text-brand-red-ink`, `hover:bg-brand-red-ink`, `border-ink/60` y `border-white/50`. Los resets de `a` y `button` quedan dentro de `@layer base`.

## Antes de publicar

1. El header y el footer ya usan el logotipo oficial (copias de trabajo en `src/assets/brand/`, con el margen transparente recortado; los originales intactos están en `SKILLS/assets/`). Verificar la legibilidad en los tamaños finales.
2. Datos de contacto ya incorporados (dirección, teléfono, correo, horario, RIF y registro MPPE); confirmar redes sociales y enlaces institucionales restantes.
3. Confirmar la versión oficial definitiva de misión, visión, valores e historia (ya incorporados en `conservatorio.astro`) y sustituir el resto de los textos de ejemplo.
4. Revisar y sustituir las fotografías por el archivo oficial del Conservatorio cuando esté disponible.
5. Confirmar oferta académica, edades, requisitos, calendario y proceso de admisión.
6. Añadir páginas interiores (institución, oferta académica, admisiones, noticias/agenda, contacto).
7. Revisar contraste, navegación por teclado, textos alternativos, formularios y políticas de privacidad.
8. Ejecutar `bun run check` y `bun run build`.

## Notas

- El diseño inicial es una base visual y técnica, no una publicación final.
- Los textos de actividades y otros contenidos de ejemplo deben verificarse; el contacto ya usa datos oficiales.
- Se evita React y otras islas interactivas mientras no sean necesarias. La navegación móvil usa JavaScript nativo. La excepción es el dictado de notas, una isla Solid.
- `latest` facilita el primer bootstrap; para builds reproducibles, conservar `bun.lock` en el repositorio y actualizar dependencias de forma controlada.

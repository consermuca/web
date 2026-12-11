# Guía: contenido y traducciones

## Regla base

La fuente de verdad del contenido nuevo es el español. Primero se escribe el original en español y desde ese original se derivan `en`, `fr`, `de` e `it`.

La excepción es explícita: si el contenido original está en otro idioma, hay que declararlo en la entrada, en un ADR o en la descripción del cambio, y traducir desde ese original declarado. No se asume español cuando la fuente dice lo contrario.

No se traducen nombres propios, el nombre de la institución ni los títulos de videos. Sí se traducen los textos `alt` de las fotos.

## Dónde vive cada cosa

| Contenido | Original en español | Traducción |
|---|---|---|
| Cátedras | `src/content/catedras/<slug>.md` | `src/content/traducciones/catedras/<locale>/<slug>.md` |
| Personas | `src/content/personas/<slug>.md` | `src/content/traducciones/personas/<locale>/<slug>.md` |
| Agrupaciones | `src/content/agrupaciones/<slug>.md` | `src/content/traducciones/agrupaciones/<locale>/<slug>.md` |
| Conciertos | `src/content/conciertos/<slug>.md` | `src/content/traducciones/conciertos/<locale>/<slug>.md` |
| Talleres | `src/content/talleres360/<slug>.md` | `src/content/traducciones/talleres360/<locale>/<slug>.md` |
| Notas | `src/content/notas/<slug>.md` | No se traduce por defecto |
| UI global | Objeto `es` en `src/i18n/ui.ts` | Objetos `en`, `fr`, `de`, `it` en el mismo archivo |
| Copy de página | `.astro` en español | Claves en `src/i18n/ui.ts` + `t()` en la página |
| Etiquetas de área, programa, rol o tipo | `src/lib/labels.ts` | Tablas locale-aware del mismo archivo |

## Agregar una cátedra

1. Crear `src/content/catedras/<slug>.md` en español con el esquema actual.
2. Crear una traducción por idioma en `src/content/traducciones/catedras/<locale>/<slug>.md`.
3. Incluir en la traducción `nombre`, `objetivos`, `fotosAlt` y el cuerpo Markdown traducido.
4. Mantener los encabezados del cuerpo: `### Descripción`, `### Objetivo práctico`, `### Competencias` y las secciones extra si existen.
5. Si la cátedra no tiene `### Objetivo práctico`, no agregarlo en la traducción.
6. Verificar que `src/content.config.ts` no necesite cambios de esquema.

## Agregar una noticia

1. Crear `src/content/notas/<slug>.md` en español.
2. No agregar traducciones salvo pedido explícito.
3. La noticia se muestra en español en todas las rutas y el aviso global lo explica.

## Agregar una persona, agrupación, concierto o taller

1. Crear el original en español en su colección.
2. Crear `src/content/traducciones/<coleccion>/<locale>/<slug>.md` con solo los campos traducibles.
3. Incluir `fotosAlt` por índice cuando haya fotos.
4. Para personas, traducir `cargo` y `resumen`; el nombre propio no se traduce.
5. Para agrupaciones, traducir `nombre`, `dotacion` y el cuerpo; `director` se mantiene.
6. Para conciertos, traducir `titulo` y `lugar`; fechas, referencias y URL no cambian.
7. Para talleres, traducir `nombre`, `descripcion`, `profesor` y el cuerpo.

## Agregar una sección o copy de página

1. Escribir el copy en español directamente en la página `.astro`.
2. Agregar las claves nuevas al objeto `es` de `src/i18n/ui.ts`.
3. Traducir esas claves en `en`, `fr`, `de` e `it`.
4. Consumir el copy con `useTranslations(lang)` y `t("clave")`.
5. Usar `localizePath(lang, "/ruta")` para enlaces internos.
6. Si la página usa contenido de colección, resolverlo con `getLocalizedEntry` o `getLocalizedData`.

## Excepción de idioma original

Si el original no está en español:

1. Declararlo en el cuerpo de la entrada, en un ADR o en la descripción del cambio.
2. Usar ese original como fuente de traducción.
3. No inventar campos de frontmatter que el esquema no admita.
4. No traducir al español por inercia si el original declarado es otro idioma.

## Verificación

Para cambios de contenido o código:

```bash
bun run check
bun run build
git diff --check
```

Para un cambio solo de documentación o reglas, `git diff --check` es suficiente.

## Referencias

- `docs/adr/ADR-0002-i18n-multilenguaje.md`: rutas, fallback y detección de idioma.
- `docs/adr/ADR-0003-traduccion-contenido.md`: modelo de traducción por colección.
- `docs/i18n/progreso-catedras.txt`: registro de la traducción de cuerpos de cátedra.

# ADR-0003: Traducción del contenido por colección

- Estado: aceptado
- Fecha: 2026-12-11

## Contexto

El ADR-0002 dejó la UI global, el inicio y el 404 traducidos, pero el copy de Conservatorio, Formación, Admisión, Consermuca 360, Dictado, Nuestra Gente, Vida Musical y el contenido de sus colecciones seguía en español. Se decidió traducir todo ese alcance y mantener Notas en español.

El contenido de colecciones vive en Markdown con campos validados por `content.config.ts`. Duplicar entradas canónicas por idioma rompería listados, referencias entre colecciones y el fallback de rutas.

## Decisión

- Mantener una sola entrada canónica en español por colección.
- Guardar las traducciones en una colección separada: `src/content/traducciones/<coleccion>/<locale>/<slug>.md`.
- La ruta codifica colección, idioma y entrada; no se añaden campos redundantes al frontmatter.
- Cada archivo de traducción contiene solo campos traducibles (`nombre`, `cargo`, `resumen`, `objetivos`, `dotacion`, `titulo`, `lugar`, `descripcion`, `profesor`, `fotosAlt`, `redesEtiquetas`, `youtubeTitulos`) y, si existe, el cuerpo Markdown traducido.
- `src/i18n/content.ts` resuelve la entrada canónica + la traducción del idioma actual, mezcla los campos y devuelve el `Content` traducido cuando existe.
- Si falta una traducción o un cuerpo, se usa la entrada canónica en español. La página sigue siendo válida.
- Los nombres propios, la institución y los títulos de videos se mantienen en su forma original. Los `alt` de fotos se traducen por índice con `fotosAlt`.
- Las traducciones son provisionales hasta su validación institucional. El ADR-0002 sigue siendo la referencia de rutas y fallback.

## Alcance

Traducido:
- UI global, navegación, footer, inicio, 404;
- Conservatorio, Formación, Admisión, Consermuca 360, Dictado, Nuestra Gente y Vida Musical;
- contenido de `personas`, `catedras`, `agrupaciones`, `conciertos` y `talleres360`.

No traducido:
- Notas (`notas`), sus categorías y sus componentes (`NoteCard`, `NotePagination`, `NoteTagNav`);
- cuerpos largos de cátedras que aún no tienen traducción de cuerpo; caen al español canónico y quedan pendientes.

## Consecuencias

- Los listados y las referencias siguen usando solo entradas canónicas.
- El contenido traducido no genera rutas nuevas: las rutas con prefijo las produce el fallback de Astro y la página elige la traducción con `Astro.currentLocale`.
- Las traducciones se revisan por lote y se marcan como provisionales.

## Verificación

```bash
bun run check
bun run build
```

Comprobar rutas `/en/`, `/fr/`, `/de/` e `/it/` en Conservatorio, Formación, Admisión, Consermuca 360, Dictado, Nuestra Gente y Vida Musical, y confirmar que Notas sigue en español con aviso.

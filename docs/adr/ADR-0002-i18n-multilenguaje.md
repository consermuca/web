# ADR-0002: Multilenguaje con español por defecto

- Estado: aceptado
- Fecha: 2026-12-11

## Contexto

El sitio debe ofrecer español, inglés, francés, alemán e italiano. El español es el idioma por defecto y el contenido institucional largo aún no tiene traducciones oficiales. El sitio es estático, por lo que `Astro.preferredLocale` no está disponible en las páginas prerenderizadas.

## Decisión

- Español en la raíz (`/`) y los demás idiomas con prefijo (`/en/`, `/fr/`, `/de/`, `/it/`).
- Configurar `i18n` en `astro.config.mjs` con `prefixDefaultLocale: false`, fallback a `es` y `fallbackType: "rewrite"`.
- Usar el fallback de Astro para generar todas las rutas en los cinco idiomas a partir de las páginas españolas existentes.
- Centralizar la UI en `src/i18n/ui.ts` y los helpers en `src/i18n/utils.ts`.
- Detectar el idioma del sistema en cliente con un script inline y guardar la elección explícita en `localStorage` (`consermuca_lang`).
- Añadir un selector de idioma en header, menú móvil y footer.
- Mostrar un aviso global en las páginas no españolas mientras el contenido largo siga en español.
- Usar `https://www.consermuca.edu.ve` como dominio para canonical, hreflang y sitemap.

## Consecuencia técnica importante

En las páginas generadas por fallback, `Astro.url.pathname` apunta a la ruta fuente en español, pero `Astro.currentLocale` sí contiene el idioma solicitado. Por eso:

- el idioma se obtiene con `Astro.currentLocale`;
- `getLangFromUrl(Astro.url)` solo se usa como respaldo;
- la ruta canónica se calcula con `localizePath(Astro.currentLocale, stripLocale(Astro.url.pathname))`.

No volver a usar `Astro.url.pathname` como fuente del idioma en páginas con fallback.

## Alcance actual

Traducido:
- navegación, footer, selector de idioma, botones globales y etiquetas accesibles;
- WhatsApp, intro, redes sociales;
- inicio;
- 404.

Pendiente:
- copy específico de Conservatorio, Formación, Admisión, Consermuca 360, Nuestra Gente, Vida Musical y Notas;
- contenido de personas, cátedras, agrupaciones, conciertos, notas y talleres;
- alternates de sitemap para rutas dinámicas generadas por fallback.

El contenido pendiente se muestra en español con aviso visible, según la decisión de producto.

El modelo de contenido traducido por colección se define en `ADR-0003-traduccion-contenido.md`.

## Alternativas descartadas

- SSR con adaptador para detección en servidor: cambia el modelo de despliegue.
- Traducción automática silenciosa del contenido institucional: riesgo de inexactitud.
- Duplicar manualmente todas las páginas por idioma: alto coste de mantenimiento.

## Verificación

```bash
bun run check
bun run build
```

Comprobar `/`, `/en/`, `/fr/`, `/de/`, `/it/`, canonical, hreflang, selector, detección y aviso de fallback.

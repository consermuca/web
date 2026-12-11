# ADR-0001: Isla Solid para el dictado de notas

- Estado: aceptado
- Fecha: 2026-12-11

## Contexto

El sitio es estático, usa Astro y Tailwind 4, y hasta ahora evitaba islas interactivas. Se necesitaba un ejercicio de dictado de notas aisladas por oído. La referencia Bingen's Symphonia Music Lab está escrita en SolidJS y usa DaisyUI, VexFlow, soundfont-player y Tonal.

## Decisión

- Añadir `@astrojs/solid-js@7.1.6` y `solid-js@1.9.20` (Solid 1). No usar la integración v8, que exige Solid 2.
- Crear una sola isla Solid en `/formacion/dictado`, hidratada con `client:load`.
- Reutilizar solo la lógica de generación y progresión; reescribir la interfaz con el sistema visual del Conservatorio.
- Reproducir con Web Audio local, sin soundfont-player ni samples remotos.
- No usar VexFlow: el resultado se comunica con texto y la nota correcta.
- Sin backend, persistencia ni otras islas.
- Añadir una sección estática de recursos de estudio en la misma página.

## Alternativas descartadas

- React: obligaría a reescribir la lógica Solid y añadir más dependencias.
- JavaScript nativo: más código propio y menos reutilización.
- Port completo de Bingen: arrastra dependencias y estética ajenas al sitio.
- VexFlow y soundfont-player: más peso y dependencia de red para una función que no los necesita.

## Consecuencias

- Nuevas dependencias: `@astrojs/solid-js` y `solid-js`.
- Aumento del bundle de la página: aproximadamente 16 KB del componente y 6 KB del cliente Solid.
- Excepción documentada a la regla de evitar islas interactivas.
- Lógica adaptada de Bingen bajo licencia MIT; ver `THIRD_PARTY_NOTICES.md`.
- Pruebas focales del generador con `bun test tests/note-dictation.test.ts`.

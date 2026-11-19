# Responsive, accesibilidad y rendimiento

## Responsive

Adoptar Mobile First. Breakpoints sugeridos, ajustables según el contenido real:

| Rango | Ancho |
|---|---:|
| Móvil pequeño | 360–479 px |
| Móvil grande | 480–767 px |
| Tablet | 768–1023 px |
| Desktop | 1024–1279 px |
| Desktop amplio | 1280 px en adelante |

### Móvil
- Navegación compacta y accesible.
- Una columna cuando sea lo más legible.
- Tipografía y títulos adaptados.
- Controles táctiles cómodos.
- Imágenes con punto focal controlado.
- Sin scroll horizontal no intencional.

### Tablet
- Reorganizar columnas según el espacio.
- Evitar contenido comprimido.
- Mantener jerarquías y separación.

### Escritorio
- Aprovechar el ancho sin extender demasiado las líneas de texto.
- Mantener composiciones equilibradas.
- Conservar consistencia con la versión móvil.

No limitar responsive a reducir tamaños: reorganizar componentes cuando sea necesario.

## Accesibilidad

Objetivo recomendado: WCAG 2.2 nivel AA.

Verificar:
- Contraste de texto normal mínimo 4.5:1.
- Contraste de texto grande mínimo 3:1.
- Contraste de componentes y gráficos relevantes mínimo 3:1.
- Navegación completa por teclado.
- Indicador de foco visible.
- Orden de foco lógico.
- Etiquetas asociadas a campos.
- Encabezados semánticos.
- Landmarks HTML.
- Texto alternativo útil para imágenes informativas.
- Nombres accesibles para controles.
- Mensajes de error comprensibles.
- Compatibilidad con lectores de pantalla.
- Objetivos táctiles adecuados.
- Preferencia `prefers-reduced-motion`.

Los colores institucionales no deben usarse para texto si no alcanzan el contraste requerido. Buscar una combinación accesible sin alterar los colores oficiales del logotipo.

## Movimiento

Transiciones orientativas:
- Hover: 150–200 ms.
- Botones: 150–200 ms.
- Menús: 200–250 ms.
- Modales: 200–300 ms.

Evitar movimiento constante, parallax excesivo, animaciones que retrasen acciones y contenido que parpadee. Respetar `prefers-reduced-motion`.

## Rendimiento

- Preferir AVIF o WebP para fotografías cuando el stack lo permita.
- Usar SVG para recursos vectoriales.
- Dimensionar imágenes según su presentación.
- Aplicar lazy loading a imágenes fuera del primer viewport.
- No diferir la imagen principal si es el recurso LCP.
- Reservar dimensiones o aspect-ratio para evitar CLS.
- Cargar solo pesos y subconjuntos tipográficos necesarios.
- Evitar dependencias y scripts innecesarios.

Objetivos de Core Web Vitals:
- LCP ≤ 2.5 s.
- INP ≤ 200 ms.
- CLS ≤ 0.1.

Validar con mediciones; no afirmar que se cumplen sin pruebas.

---
name: conservatorio-web-design
description: Diseña, implementa, revisa y mejora interfaces web para el Conservatorio de Música de Carabobo siguiendo su identidad visual y este sistema de diseño. Activa esta skill al crear o modificar páginas, componentes, estilos, layouts, navegación, formularios, contenido visual o experiencias responsive del sitio institucional.
---

# Conservatorio de Música de Carabobo — Web Design Skill

## Propósito

Crear experiencias web institucionales que traduzcan la identidad del Conservatorio de Música de Carabobo a una interfaz digital elegante, académica, accesible y contemporánea.

La web no debe parecer una plantilla genérica con colores institucionales aplicados. Cada decisión visual debe reforzar la combinación de:

- **Prestigio académico:** claridad, orden y confianza institucional.
- **Tradición musical:** elegancia editorial y respeto por la cultura musical.
- **Vitalidad artística:** creatividad, diversidad y dinamismo usados con moderación.

## Cuándo aplicar esta skill

Aplicar estas instrucciones cuando se solicite:

- Diseñar o implementar páginas del sitio institucional.
- Crear o modificar componentes UI.
- Construir navegación, header, footer, formularios o llamadas a la acción.
- Adaptar interfaces a móvil, tablet o escritorio.
- Crear estilos, tokens, temas o variantes de componentes.
- Revisar consistencia visual, accesibilidad o calidad de una página existente.

## Fuentes de verdad y prioridad

Consultar primero los archivos de `references/` y `assets/`.

Orden de prioridad:

1. Identidad y restricciones oficiales descritas en `references/brand-identity.md`.
2. Reglas del sistema web en `references/visual-guidelines.md`, `references/ui-components.md` y `references/responsive-accessibility.md`.
3. Tokens compartidos de `assets/design-tokens.css`.
4. Patrones ya establecidos en el código del proyecto.
5. Recomendaciones nuevas, solo cuando no exista una regla previa.

No inventar características del logotipo, datos institucionales, fotografías, programas académicos, eventos ni información de contacto.

Si falta un recurso o dato, usar un placeholder claramente identificable o solicitarlo. No presentar una suposición como información oficial.

## Flujo de trabajo obligatorio

### 1. Inspeccionar antes de modificar

- Revisar la estructura, framework, sistema de estilos y componentes existentes.
- Identificar rutas, layouts, breakpoints y convenciones del proyecto.
- Buscar componentes reutilizables antes de crear otros nuevos.
- Localizar los archivos oficiales del logotipo y usar la variante correcta.
- No introducir dependencias nuevas sin necesidad.

### 2. Definir el objetivo de la interfaz

Antes de implementar, identificar:

- Página o componente que se necesita.
- Público y tarea principal del usuario.
- Contenido disponible y jerarquía de información.
- Acción principal y acciones secundarias.
- Estados necesarios: carga, vacío, error, éxito y deshabilitado, cuando correspondan.

No agregar secciones solo para llenar espacio.

### 3. Aplicar el sistema visual

- Usar Cormorant Garamond para encabezados y tratamiento editorial.
- Usar Plus Jakarta Sans para navegación, cuerpo, controles y contenido funcional.
- Usar negro tinta y blanco como base estructural.
- Reservar los cinco colores del pentagrama para acentos intencionales.
- Aplicar la escala de espaciado y los tokens compartidos.
- Mantener composición sobria, legible y con espacios en blanco.
- Evitar estética SaaS genérica, decoración excesiva y efectos artificiales.

### 4. Implementar componentes coherentes

- Reutilizar componentes existentes.
- Mantener variantes y estados consistentes.
- Preferir HTML semántico y controles nativos accesibles.
- Evitar estilos locales duplicados cuando exista un token.
- Mantener las responsabilidades de presentación y lógica separadas según las convenciones del proyecto.

### 5. Validar todos los tamaños

- Adoptar un enfoque Mobile First.
- Verificar móvil, tablet y escritorio.
- Revisar navegación, imágenes, columnas, tipografía y áreas táctiles.
- Corregir desbordamiento horizontal y contenido cortado.
- No limitarse a escalar elementos: reorganizar layouts cuando sea necesario.

### 6. Revisar calidad antes de entregar

Comprobar:

- Fidelidad de marca.
- Consistencia tipográfica y cromática.
- Estados interactivos.
- Accesibilidad de teclado y foco.
- Contraste.
- Responsive.
- Rendimiento y estabilidad visual.
- Ausencia de contenido institucional inventado.

Al finalizar, resumir qué se modificó, qué decisiones nuevas se tomaron y qué recursos o datos siguen pendientes.

## Reglas no negociables

1. No deformar, reconstruir, recolorear ni separar elementos del logotipo oficial.
2. No invertir ni alterar el orden de los cinco colores del pentagrama.
3. No usar el emblema completo sobre fondos oscuros si compromete su legibilidad; utilizar el isotipo apropiado.
4. No aplicar sombras, brillos, biseles, contornos ni filtros al logotipo.
5. No introducir tipografías decorativas adicionales sin aprobación.
6. No usar colores institucionales como sustitutos automáticos de estados semánticos de error, éxito o advertencia.
7. No sacrificar legibilidad o accesibilidad para conservar un color.
8. No usar sliders automáticos como solución predeterminada del hero.
9. No añadir animaciones constantes, parallax excesivo ni movimiento que distraiga.
10. No crear una página visualmente distinta del resto del sitio sin una razón documentada.

## Cómo resolver reglas ausentes o conflictos

- Si una regla está definida en la identidad oficial, respetarla.
- Si el sistema web ofrece una recomendación, aplicarla salvo que el proyecto tenga un patrón aprobado más específico.
- Si dos reglas entran en conflicto, priorizar accesibilidad, legibilidad y fidelidad de marca; documentar el motivo.
- Si el material no define una decisión, elegir la solución más simple y coherente con la personalidad institucional.
- Registrar las decisiones nuevas para que puedan convertirse en reglas compartidas.

## Referencias internas

Leer los documentos pertinentes antes de realizar cambios:

- `references/brand-identity.md`: identidad, logotipo y paleta oficial.
- `references/visual-guidelines.md`: dirección artística, tipografía, layout y fotografía.
- `references/ui-components.md`: patrones y estados de componentes.
- `references/responsive-accessibility.md`: responsive, accesibilidad y rendimiento.
- `assets/design-tokens.css`: valores iniciales compartidos.

No asumir que una recomendación es una regla oficial de marca. Los documentos distinguen entre **definido por la identidad** y **propuesta para el sistema web**.

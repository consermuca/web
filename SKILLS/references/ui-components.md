# Patrones de componentes UI

Estas especificaciones son una base de implementación. Ajustar a los componentes y convenciones existentes del proyecto, sin romper su consistencia.

## Principios

- Reutilizar antes de crear.
- Definir variantes y estados explícitos.
- Usar tokens compartidos.
- Preferir HTML semántico.
- Mantener jerarquía, legibilidad y áreas de interacción cómodas.
- No agregar adornos sin una función visual o funcional.

## Botones

### Primary
- Fondo negro tinta.
- Texto blanco.
- Acción principal de la vista.

### Secondary
- Fondo blanco.
- Texto negro tinta.
- Borde discreto.
- Acción complementaria.

### Text / Ghost
- Sin superficie sólida.
- Texto negro tinta.
- Acción secundaria o contextual.

Estados: default, hover, focus-visible, active, disabled y loading cuando aplique. Objetivo táctil recomendado: al menos 44 × 44 px.

No comunicar el estado únicamente mediante color.

## Tarjetas

Aplicaciones: programas académicos, noticias, eventos, docentes, galerías e información institucional.

Reglas:
- Padding consistente.
- Imagen con proporción definida.
- Título y descripción jerarquizados.
- Metadatos discretos.
- Acción identificable.
- Variantes coherentes dentro de una misma colección.

No convertir cada bloque de contenido en una tarjeta si una composición editorial simple funciona mejor.

## Formularios

Cada campo debe incluir:
- Etiqueta visible.
- Control asociado correctamente.
- Ayuda contextual si es necesaria.
- Indicador de obligatoriedad cuando aplique.
- Mensaje de error específico.
- Estados disabled y loading cuando correspondan.
- Confirmación de éxito después de completar la acción.

No depender solo del placeholder. Conservar los datos introducidos cuando la validación falle. Los errores deben explicar cómo corregir el problema.

## Navegación

Estados: default, hover, active/current y focus-visible. Enlaces activos distinguibles sin depender solo del color. Los menús desplegables deben poder operarse con teclado y tecnologías de asistencia.

## Otros patrones

Definir comportamiento y estados antes de implementar:
- Breadcrumbs.
- Paginación.
- Tabs.
- Acordeones.
- Modales.
- Alertas.
- Badges.
- Reproductores multimedia.
- Galerías.

## Contenido y semántica

- Un H1 principal por página, salvo una razón técnica justificada.
- Mantener orden lógico de H2 y H3.
- Usar enlaces para navegación y botones para acciones.
- Proporcionar nombres accesibles a controles solo visuales.
- No usar texto de botón ambiguo como “Click aquí” cuando se puede describir la acción.

# Sistema de Diseño Web — Conservatorio de Música de Carabobo

**Documento:** Guía de Estilo y Sistema de Diseño para Desarrollo Web  
**Proyecto:** Sitio web institucional  
**Institución:** Conservatorio de Música de Carabobo  
**Versión:** 1.0

---

# 1. Objetivo del documento

Este documento establece las directrices visuales, estructurales y funcionales para el desarrollo del sitio web oficial del Conservatorio de Música de Carabobo.

Su propósito es trasladar la identidad visual institucional a un entorno digital, garantizando una experiencia de usuario coherente, elegante, accesible, moderna y adaptable a distintos dispositivos.

El sitio web debe transmitir tres valores fundamentales:

- **Prestigio académico:** representar una institución educativa seria, organizada y comprometida con la excelencia musical.
- **Tradición musical:** conservar la elegancia y el carácter clásico asociados a la formación musical.
- **Vitalidad artística:** reflejar creatividad, diversidad, dinamismo y apertura cultural.

El resultado debe encontrar un equilibrio entre una estética institucional clásica y una experiencia digital contemporánea.

## 1.1. Alcance

Estas directrices aplican a:

- Sitio web institucional.
- Página de inicio.
- Secciones informativas.
- Oferta académica.
- Programas de formación.
- Noticias y eventos.
- Galerías multimedia.
- Formularios de contacto e inscripción.
- Navegación y elementos interactivos.
- Componentes reutilizables.
- Versiones móviles y de escritorio.

# 2. Dirección artística y personalidad visual

## 2.1. Concepto visual

La interfaz debe transmitir una combinación de elegancia académica y expresión artística.

La estética general debe inspirarse en el entorno cultural y musical clásico, sin recurrir a diseños anticuados o excesivamente ornamentados.

Se debe priorizar:

- Composiciones limpias y equilibradas.
- Espacios en blanco generosos.
- Jerarquías tipográficas claramente diferenciadas.
- Contrastes visuales bien definidos.
- Fotografías de alta calidad relacionadas con la educación musical.
- Elementos gráficos discretos que aporten personalidad.
- Uso estratégico de los colores institucionales.

## 2.2. Personalidad del diseño

| Atributo | Aplicación visual |
|---|---|
| Elegante | Composiciones limpias y tipografía serif en encabezados. |
| Académico | Jerarquías claras y estructura ordenada. |
| Cultural | Fotografía artística y contenido relacionado con la música. |
| Dinámico | Uso moderado de los cinco colores institucionales. |
| Profesional | Consistencia en componentes, espaciados y alineaciones. |
| Cercano | Navegación intuitiva y contenido comprensible. |

## 2.3. Estilo que se debe evitar

No utilizar:

- Diseños excesivamente corporativos o genéricos.
- Estética de aplicaciones SaaS o dashboards administrativos.
- Interfaces saturadas de colores.
- Degradados intensos sin justificación.
- Sombras exageradas.
- Bordes excesivamente redondeados en todos los componentes.
- Animaciones innecesarias.
- Tipografías decorativas adicionales.
- Elementos visuales que compitan con el contenido institucional.

# 3. Identidad visual institucional

## 3.1. Logotipo principal

El emblema completo es la representación oficial de la institución.

Debe utilizarse preferentemente en:

- Encabezado del sitio web.
- Pie de página institucional.
- Secciones de presentación.
- Documentos y recursos descargables.
- Comunicaciones oficiales.

**Restricciones:**

- Mantener sus proporciones originales.
- No modificar los colores del pentagrama.
- No alterar la composición.
- No aplicar sombras, biseles ni efectos artificiales.
- No recortar ni separar sus elementos.
- No utilizarlo sobre fondos que comprometan su legibilidad.

## 3.2. Isotipo

La versión reducida se utilizará en espacios donde el logotipo completo no pueda conservar una lectura adecuada.

Aplicaciones:

- Favicon.
- Icono de aplicaciones.
- Elementos gráficos secundarios.
- Fondos oscuros o superficies de color sólido.
- Versiones compactas de la identidad institucional.

## 3.3. Reglas de aplicación web

| Contexto | Versión recomendada |
|---|---|
| Header sobre fondo claro | Logotipo principal |
| Footer oscuro | Isotipo |
| Favicon | Isotipo |
| Redes sociales | Isotipo |
| Documentos institucionales | Logotipo principal |
| Pantallas de carga | Isotipo |
| Fondos oscuros | Isotipo |

El logotipo debe utilizarse preferentemente en formato SVG cuando exista una versión vectorial oficial. Si no está disponible, se utilizará una imagen de alta resolución con transparencia.

No se debe reconstruir el logotipo mediante HTML, CSS o texto.

# 4. Sistema cromático

La paleta institucional constituye uno de los elementos más reconocibles de la marca.

El sistema web debe utilizar el negro tinta y el blanco como colores estructurales, mientras que los cinco colores del pentagrama funcionan como acentos visuales.

## 4.1. Colores institucionales

| Nombre | HEX | Función |
|---|---|---|
| Negro Tinta | `#040708` | Texto principal, encabezados y elementos estructurales. |
| Blanco Puro | `#FFFFFF` | Fondos principales y superficies claras. |
| Rojo Carmesí | `#E11E25` | Acentos institucionales. |
| Azul Cian | `#0DA3DD` | Acentos gráficos. |
| Amarillo Brillante | `#F2EB0B` | Detalles visuales destacados. |
| Verde Esmeralda | `#029D4A` | Acentos gráficos. |
| Naranja Ámbar | `#EB8722` | Acentos gráficos. |

## 4.2. Distribución cromática

La interfaz debe mantener una predominancia de colores neutros.

Como orientación inicial, se recomienda:

- 70–80 %: superficies claras y neutras.
- 15–25 %: elementos estructurales, tipografía y superficies oscuras.
- 5 % aproximadamente: acentos cromáticos institucionales.

Estas proporciones son orientativas, no valores obligatorios.

Los cinco colores del pentagrama no deben utilizarse simultáneamente en todos los componentes. Su presencia debe ser estratégica.

## 4.3. Roles semánticos

Se recomienda establecer los siguientes roles para el desarrollo:

| Token | Valor | Uso |
|---|---|---|
| `color-primary` | `#040708` | Color principal de interfaz. |
| `color-background` | `#FFFFFF` | Fondo general. |
| `color-surface` | `#FFFFFF` | Tarjetas y contenedores. |
| `color-text` | `#040708` | Texto principal. |
| `color-text-muted` | `#555B60` | Texto secundario. |
| `color-border` | `#E5E7EB` | Divisores y bordes. |
| `color-accent-red` | `#E11E25` | Acento institucional. |
| `color-accent-blue` | `#0DA3DD` | Acento institucional. |
| `color-accent-yellow` | `#F2EB0B` | Acento institucional. |
| `color-accent-green` | `#029D4A` | Acento institucional. |
| `color-accent-orange` | `#EB8722` | Acento institucional. |

Los colores semánticos de éxito, advertencia y error deben definirse independientemente de la paleta de marca. No se debe asumir que los colores del pentagrama representan estados funcionales.

## 4.4. Reglas de contraste

La fidelidad de marca nunca debe comprometer la legibilidad.

- El negro tinta sobre blanco será la combinación preferida para textos.
- Los colores institucionales pueden utilizarse en iconos, indicadores y elementos decorativos.
- Evitar textos pequeños en amarillo sobre blanco.
- No utilizar combinaciones de colores sin verificar su contraste.
- Los botones deben tener una relación de contraste suficiente entre texto y fondo.

Los contrastes deben verificarse siguiendo WCAG 2.2 nivel AA:

- Texto normal: mínimo 4.5:1.
- Texto grande: mínimo 3:1.
- Componentes gráficos e indicadores relevantes: mínimo 3:1 respecto a los colores adyacentes.

No se debe asumir que todos los colores originales de la marca cumplen automáticamente estos requisitos.

# 5. Sistema tipográfico

La combinación tipográfica institucional debe mantenerse en toda la plataforma.

## 5.1. Tipografía principal: Cormorant Garamond

**Uso:** títulos, encabezados y elementos editoriales destacados.

Características:

- Elegancia clásica.
- Personalidad académica.
- Remates estilizados.
- Asociación visual con la tradición musical.

Aplicaciones:

- Título principal de la página de inicio.
- Encabezados de secciones.
- Títulos de páginas institucionales.
- Frases destacadas.
- Citas y mensajes institucionales.

No utilizar en párrafos extensos, formularios o textos pequeños.

## 5.2. Tipografía secundaria: Plus Jakarta Sans

**Uso:** contenido general e interfaz.

Aplicaciones:

- Párrafos.
- Navegación.
- Botones.
- Formularios.
- Subtítulos.
- Tarjetas.
- Etiquetas.
- Metadatos.
- Mensajes del sistema.

Debe ser la fuente predominante en la interfaz por su legibilidad.

## 5.3. Escala tipográfica recomendada

Los siguientes valores constituyen una propuesta inicial para escritorio.

| Elemento | Tamaño | Tipografía |
|---|---:|---|
| Hero / H1 | 52–64 px | Cormorant Garamond |
| H2 | 40–48 px | Cormorant Garamond |
| H3 | 30–36 px | Cormorant Garamond |
| H4 | 24–28 px | Cormorant Garamond |
| Subtítulos | 18–20 px | Plus Jakarta Sans |
| Texto principal | 16 px | Plus Jakarta Sans |
| Texto secundario | 14 px | Plus Jakarta Sans |
| Etiquetas | 12–13 px | Plus Jakarta Sans |
| Botones | 14–16 px | Plus Jakarta Sans |

Los títulos deben utilizar interlineados compactos, mientras que los párrafos deben conservar una altura de línea cómoda.

Recomendaciones:

- Encabezados: `line-height: 1.1–1.2`.
- Párrafos: `line-height: 1.5–1.75`.
- Textos pequeños: `line-height: 1.4–1.5`.

La escala debe adaptarse a pantallas pequeñas sin producir desbordamientos.

# 6. Sistema de espaciado y dimensiones

La interfaz debe utilizar un sistema consistente de espaciado.

Se recomienda una escala basada en múltiplos de 4 px.

| Token | Valor |
|---|---:|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-5` | 20 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |
| `space-20` | 80 px |
| `space-24` | 96 px |

## 6.1. Contenedores

El contenido debe mantenerse dentro de un ancho máximo que permita una lectura cómoda.

Propuesta:

- Ancho máximo general: 1200 px.
- Ancho máximo editorial: 760 px.
- Ancho de contenido amplio: 1400 px.
- Padding horizontal en escritorio: 32–48 px.
- Padding horizontal en móvil: 20–24 px.

## 6.2. Separación entre secciones

Las secciones deben contar con suficiente espacio vertical para diferenciar sus contenidos.

Valores recomendados:

- Escritorio: 80–112 px.
- Tablet: 64–80 px.
- Móvil: 48–64 px.

Evitar que todas las secciones tengan exactamente la misma composición visual. La consistencia debe estar en las reglas, no en la monotonía.

# 7. Bordes, superficies y elevaciones

## 7.1. Bordes

Se recomienda utilizar bordes discretos y de bajo contraste.

| Elemento | Radio recomendado |
|---|---:|
| Botones | 6–8 px |
| Inputs | 6–8 px |
| Tarjetas | 8–12 px |
| Contenedores destacados | 12–16 px |
| Elementos circulares | 50 % |

No convertir todos los elementos en cápsulas o tarjetas excesivamente redondeadas.

## 7.2. Sombras

Las sombras deben ser sutiles y utilizarse únicamente cuando ayuden a establecer profundidad visual.

Ejemplo:

```css
--shadow-sm: 0 2px 8px rgba(4, 7, 8, 0.06);
--shadow-md: 0 8px 24px rgba(4, 7, 8, 0.08);
```

No utilizar sombras intensas ni efectos de resplandor.

# 8. Arquitectura visual del sitio web

La estructura del sitio debe facilitar el acceso a la información institucional y académica.

Se recomienda utilizar una navegación principal sencilla, con las secciones organizadas según las necesidades de los visitantes.

## 8.1. Header

El encabezado debe proporcionar identidad institucional y acceso rápido a las secciones principales.

Elementos recomendados:

- Logotipo institucional.
- Navegación principal.
- Enlaces a secciones relevantes.
- Acceso destacado a inscripciones o contacto, cuando corresponda.
- Menú móvil desplegable.

Características:

- Fondo blanco.
- Logotipo principal.
- Texto de navegación en negro tinta.
- Separación clara entre elementos.
- Altura equilibrada.
- Posibilidad de mantener el encabezado fijo al desplazarse, si mejora la navegación.

El header debe conservar una apariencia sobria y no competir visualmente con el contenido.

## 8.2. Hero principal

El Hero debe presentar inmediatamente la identidad y propósito de la institución.

Elementos recomendados:

- Título principal.
- Descripción institucional breve.
- Llamada a la acción principal.
- Imagen relacionada con la formación musical o actividades del conservatorio.

Dirección visual:

- Título destacado en Cormorant Garamond.
- Texto complementario en Plus Jakarta Sans.
- Composición equilibrada.
- Imagen de calidad profesional.
- Uso moderado de acentos institucionales.

Evitar sliders automáticos como solución predeterminada. Una composición estática bien diseñada suele proporcionar una experiencia más clara.

## 8.3. Secciones de contenido

Las secciones deben tener una jerarquía visual reconocible:

1. Título de sección.
2. Descripción introductoria.
3. Contenido principal.
4. Acciones complementarias, cuando sean necesarias.

Se pueden utilizar composiciones alternadas de texto e imagen para mantener dinamismo.

## 8.4. Footer

El pie de página debe cerrar la experiencia institucional y facilitar el acceso a información complementaria.

Elementos recomendados:

- Isotipo institucional.
- Nombre de la institución.
- Descripción breve.
- Enlaces de navegación.
- Información de contacto.
- Redes sociales oficiales.
- Información legal.
- Derechos de autor.

Se recomienda utilizar un fondo negro tinta y texto blanco, empleando el isotipo en su versión correspondiente.

# 9. Biblioteca de componentes UI

Todos los componentes deben compartir las mismas reglas tipográficas, cromáticas, dimensionales y de interacción.

## 9.1. Botones

Se recomienda establecer tres variantes principales:

**Primary**

- Fondo negro tinta.
- Texto blanco.
- Uso en acciones principales.
- Contraste elevado.

**Secondary**

- Fondo blanco.
- Texto negro tinta.
- Borde discreto.
- Uso en acciones complementarias.

**Text / Ghost**

- Sin fondo sólido.
- Texto negro tinta.
- Uso en acciones secundarias y navegación contextual.

Estados obligatorios:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading, cuando corresponda.

Los botones deben contar con áreas de interacción cómodas, preferiblemente de al menos 44 × 44 px en dispositivos táctiles.

## 9.2. Tarjetas

Las tarjetas se utilizarán para agrupar información relacionada.

Posibles aplicaciones:

- Programas académicos.
- Noticias.
- Eventos.
- Docentes.
- Galerías.
- Información institucional.

Reglas:

- Mantener consistencia en el padding.
- Utilizar imágenes con proporciones definidas.
- Jerarquizar título y descripción.
- Evitar exceso de información.
- Utilizar sombras discretas.
- Mantener coherencia entre tarjetas de una misma colección.

## 9.3. Formularios

Los formularios deben ser claros, accesibles y fáciles de completar.

Elementos:

- Etiqueta visible.
- Campo de entrada.
- Texto de ayuda cuando sea necesario.
- Indicador de obligatoriedad.
- Mensaje de validación.
- Estado de error.
- Estado de éxito.

Reglas:

- No depender exclusivamente del placeholder para identificar campos.
- Mantener etiquetas visibles.
- Explicar los errores de manera comprensible.
- Conservar los datos introducidos cuando ocurra un error de validación.
- Mostrar confirmaciones después de completar una acción.

## 9.4. Navegación

La navegación debe ser predecible y consistente.

Debe contemplar:

- Estado normal.
- Estado hover.
- Estado activo.
- Estado focus.
- Menú desplegable, cuando sea necesario.
- Menú móvil.

El elemento activo debe distinguirse claramente sin depender únicamente del color.

## 9.5. Otros componentes

Se recomienda mantener patrones visuales consistentes para:

- Breadcrumbs.
- Paginación.
- Tabs.
- Acordeones.
- Modales.
- Alertas.
- Etiquetas.
- Reproductores multimedia.
- Galerías de imágenes.

Cada componente debe tener definidos sus estados y comportamientos antes de incorporarse al sistema.

# 10. Fotografía y recursos gráficos

La fotografía tendrá un papel importante en la comunicación institucional.

## 10.1. Dirección fotográfica

Priorizar fotografías reales de:

- Estudiantes.
- Docentes.
- Instrumentos musicales.
- Clases y ensayos.
- Presentaciones y conciertos.
- Instalaciones.
- Actividades culturales.

Características deseadas:

- Buena iluminación.
- Composición cuidada.
- Calidad suficiente para pantallas de alta resolución.
- Contextos auténticos.
- Expresión artística y académica.

Evitar fotografías de stock genéricas que no representen la realidad institucional.

## 10.2. Tratamiento de imágenes

- Mantener proporciones adecuadas.
- Evitar deformaciones.
- Utilizar `object-fit: cover` cuando corresponda.
- Definir puntos focales en imágenes recortadas.
- Optimizar peso y dimensiones.
- Proporcionar textos alternativos descriptivos cuando las imágenes sean informativas.

## 10.3. Recursos decorativos

Se pueden utilizar elementos gráficos inspirados en:

- Pentagramas.
- Notas musicales.
- Partituras.
- Instrumentos.
- Formas abstractas relacionadas con el movimiento musical.

Estos recursos deben utilizarse con moderación y nunca competir con el contenido principal.

No deben utilizarse versiones improvisadas del logotipo como elementos decorativos.

# 11. Diseño responsive

El sitio debe ofrecer una experiencia consistente en distintos tamaños de pantalla.

Se recomienda adoptar un enfoque Mobile First.

## 11.1. Breakpoints propuestos

| Dispositivo | Ancho |
|---|---:|
| Mobile pequeño | 360–479 px |
| Mobile grande | 480–767 px |
| Tablet | 768–1023 px |
| Desktop | 1024–1279 px |
| Desktop amplio | 1280 px en adelante |

Estos valores son puntos de partida para implementar y validar el comportamiento responsive.

## 11.2. Reglas generales

**Móvil:**

- Navegación compacta.
- Menú desplegable.
- Una columna para la mayoría de los contenidos.
- Títulos adaptados.
- Botones cómodos para interacción táctil.
- Imágenes correctamente recortadas.
- Evitar elementos horizontales que provoquen scroll.

**Tablet:**

- Adaptar composiciones de dos columnas.
- Mantener jerarquías tipográficas.
- Ajustar márgenes y espacios.
- Evitar que los componentes queden demasiado comprimidos.

**Escritorio:**

- Aprovechar el espacio horizontal.
- Mantener anchos de lectura controlados.
- Utilizar composiciones equilibradas.
- Evitar contenidos excesivamente extendidos.

No se debe limitar el responsive a reducir tamaños. La estructura de algunos componentes debe cambiar según el contexto.

# 12. Microinteracciones y animaciones

Las animaciones deben complementar la experiencia y no distraer.

Se recomienda utilizar:

- Transiciones suaves en botones.
- Cambios sutiles de color en enlaces.
- Animaciones discretas en menús.
- Apariciones moderadas de contenido.
- Indicadores visuales de interacción.
- Transiciones suaves en acordeones y elementos expandibles.

Duraciones orientativas:

| Interacción | Duración |
|---|---:|
| Hover | 150–200 ms |
| Botones | 150–200 ms |
| Menús | 200–250 ms |
| Modales | 200–300 ms |

Se debe respetar `prefers-reduced-motion`.

Evitar:

- Animaciones constantes.
- Efectos parallax excesivos.
- Elementos que se muevan sin interacción.
- Transiciones que retrasen acciones.
- Animaciones que dificulten la lectura.

# 13. Accesibilidad

La accesibilidad debe formar parte del proceso de desarrollo, no ser una corrección posterior.

Se recomienda cumplir WCAG 2.2 nivel AA.

Verificar:

- Contraste de colores.
- Navegación completa mediante teclado.
- Indicadores de foco visibles.
- Etiquetas correctamente asociadas a formularios.
- Estructura semántica de encabezados.
- Uso correcto de landmarks HTML.
- Textos alternativos para imágenes informativas.
- Nombres accesibles para controles.
- Mensajes de error comprensibles.
- Compatibilidad con lectores de pantalla.
- Áreas de interacción táctil adecuadas.
- Respeto a las preferencias de movimiento reducido.

La experiencia debe ser utilizable independientemente del dispositivo o método de interacción.

# 14. Rendimiento y optimización visual

La calidad visual no debe comprometer el rendimiento.

Recomendaciones:

- Utilizar formatos WebP o AVIF para fotografías.
- Preferir SVG para recursos vectoriales.
- Optimizar imágenes según sus dimensiones de visualización.
- Aplicar lazy loading a imágenes fuera del primer viewport.
- Evitar cargar recursos innecesarios.
- Utilizar fuentes optimizadas y subconjuntos cuando corresponda.
- Evitar saltos de diseño mediante dimensiones reservadas para imágenes.
- Priorizar la carga del contenido principal.

Se recomienda monitorear los Core Web Vitals:

| Métrica | Objetivo |
|---|---:|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |

Los valores deben evaluarse en condiciones reales de uso, además de pruebas de laboratorio.

# 15. Tokens de diseño y variables CSS

Para mantener la coherencia entre páginas y componentes, todos los valores visuales deben centralizarse.

Ejemplo de implementación:

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  /* Brand */
  --color-brand-black: #040708;
  --color-brand-white: #FFFFFF;

  --color-brand-red: #E11E25;
  --color-brand-blue: #0DA3DD;
  --color-brand-yellow: #F2EB0B;
  --color-brand-green: #029D4A;
  --color-brand-orange: #EB8722;

  /* Semantic colors */
  --color-background: #FFFFFF;
  --color-surface: #FFFFFF;
  --color-text-primary: #040708;
  --color-text-secondary: #555B60;
  --color-border: #E5E7EB;

  /* Typography */
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;

  /* Font sizes */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(4, 7, 8, 0.06);
  --shadow-md: 0 8px 24px rgba(4, 7, 8, 0.08);

  /* Layout */
  --container-width: 1200px;
  --content-width: 760px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
}
```

Este código constituye una base inicial. Los tokens deben evolucionar junto con los componentes reales del proyecto.

# 16. Reglas de consistencia y control de calidad

Antes de considerar terminada una página o componente, verificar:

**Identidad institucional**
- [ ] Se utiliza correctamente el logotipo.
- [ ] Se respetan los colores institucionales.
- [ ] Se utilizan las tipografías establecidas.
- [ ] No existen modificaciones arbitrarias de la identidad.

**Consistencia visual**
- [ ] Los espacios siguen la escala definida.
- [ ] Los encabezados mantienen jerarquías coherentes.
- [ ] Los botones utilizan variantes establecidas.
- [ ] Las tarjetas mantienen patrones consistentes.
- [ ] Los bordes y sombras son coherentes.
- [ ] No existen colores o tipografías introducidos arbitrariamente.

**Responsive**
- [ ] La página funciona en móvil.
- [ ] La página funciona en tablet.
- [ ] La página funciona en escritorio.
- [ ] No existen desbordamientos horizontales.
- [ ] Los componentes mantienen su legibilidad.

**Accesibilidad**
- [ ] Se puede navegar mediante teclado.
- [ ] Los estados de foco son visibles.
- [ ] Los contrastes son adecuados.
- [ ] Los formularios tienen etiquetas.
- [ ] Las imágenes informativas cuentan con texto alternativo.

**Rendimiento**
- [ ] Las imágenes están optimizadas.
- [ ] No existen saltos de diseño importantes.
- [ ] Las fuentes se cargan correctamente.
- [ ] Las animaciones no afectan la experiencia.

# 17. Directrices obligatorias para agentes de IA

Cuando un agente de inteligencia artificial participe en el diseño, modificación o desarrollo del sitio web, deberá cumplir las siguientes instrucciones:

1. Consultar esta guía antes de crear o modificar elementos visuales.
2. Respetar la identidad institucional y sus restricciones.
3. Reutilizar los tokens de diseño existentes.
4. Priorizar los componentes ya implementados antes de crear nuevos.
5. No introducir colores, tipografías o estilos arbitrarios.
6. Mantener consistencia entre todas las páginas.
7. Diseñar considerando dispositivos móviles desde el inicio.
8. No sacrificar accesibilidad en favor de la estética.
9. Evitar componentes visualmente genéricos que no representen la personalidad institucional.
10. No inventar elementos del logotipo ni alterar sus versiones oficiales.
11. Cuando una decisión visual no esté definida, proponer una solución coherente con la identidad y mantenerla consistente.
12. Si existe una contradicción entre una implementación y las reglas de identidad institucional, priorizar la identidad y documentar la decisión.

## 17.1. Principio fundamental

**Toda decisión visual debe contribuir a construir una experiencia digital que se perciba como parte de la identidad del Conservatorio de Música de Carabobo.**

La web no debe parecer una plantilla genérica a la que simplemente se le han aplicado los colores institucionales. Debe reflejar la personalidad, la tradición y la vitalidad artística de la institución en cada uno de sus elementos.

---

# 18. Evolución del sistema de diseño

Este documento establece la base visual para el desarrollo web, pero no debe considerarse un sistema cerrado.

A medida que se implementen las distintas páginas, se deberán documentar:

- Nuevos componentes reutilizables.
- Patrones de navegación.
- Variantes de componentes.
- Estados interactivos.
- Nuevas necesidades de contenido.
- Adaptaciones responsive.
- Decisiones visuales aprobadas.

Toda modificación relevante debe reflejarse en los tokens, componentes y documentación correspondientes.

**La consistencia del sitio debe surgir de un sistema compartido de reglas, no de decisiones visuales independientes en cada página.**

**Fin del documento.**

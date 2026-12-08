# Guía de color para el dashboard (admin.html)

Frida siente que el panel quedó **muy neutro**: todo blanco y gris, todos los botones y ventanas iguales, sin resaltados. Esta guía le da a cada parte su color, sin dejar de ser FridaActive.

Mockup de referencia: `contenido/eventos/mockup-color.png` (el código está en `mockup-color.html`).

## 1. Un color por sección (Eventos)

| Sección | Color fuerte | Fondo suave |
|---|---|---|
| Inscritas | azul `#1C55E5` | `#EAF1FF` |
| Dinero | verde `#1F9D6B` | `#E3F6EE` |
| Pendientes | amarillo `#E59A12` | `#FFF3D9` |
| Qué llevar | coral `#F0645A` | `#FFE9E6` |
| Patrocinadores | morado `#7A5AF0` | `#F0EBFF` |
| Info y cronograma | navy `#0D1B3E` | crema `#F5ECCB` |

Lo ideal es definirlos con variables CSS por sección, por ejemplo `--c` y `--cl`.

## 2. Fila cerrada (acordeón)

- **Franja izquierda:** una banda de 6 px del color de la sección.
- **Ícono:** cuadro de 44 px **relleno** con el color fuerte, ícono SVG **blanco** de línea y una sombrita del mismo color. Ya no se usa el cuadrito azul claro igual para todas.
- **Título:** en Archivo Black, 15 px.
- **Subtítulo:** el dato clave importante resaltado en el color de la sección.
- **Barra de progreso:** delgada, de 6 px, del color de la sección, en las secciones que tienen avance (Inscritas, Pendientes, Qué llevar).
- **Pill:** algunas filas llevan una pill con el número clave (`+$28`, `1 de 2`).
- **Flecha:** › dentro de un círculo con fondo suave. Al abrir gira 90° y el encabezado de la fila toma el fondo suave.

## 3. Hero del evento

- **Fondo:** degradado navy con brillo azul y sombra notoria.
- **Estado:** pill **"EN VENTA"** en verde vivo con un punto. Otros estados: "LLENO" en coral y "PASADO" en gris.
- **Nombre:** en mayúsculas, con la segunda línea en crema.
- **Anillo de cupos:** "12 DE 20", con el arco crema.
- **Mini tarjetas:** 4 tarjetas translúcidas con Cobrado, Ganancia (en verde, o rojo si es negativa), Faltan X días y Por cobrar.

## 4. Contenido abierto

**Inscritas**
- Los 4 contadores van con su propio fondo de color:
  - Pagadas: verde.
  - Pendientes: amarillo.
  - Gratis: crema.
  - Libres: azul.
- Filtros tipo chip: el activo en navy relleno y los demás con borde del color de su estado.
- Cada persona tiene un avatar con sus iniciales en un color suave que rota entre azul, coral, morado y verde, y una pill de estado de color.

**Dinero**
- 4 tarjetas de KPI **rellenas**:
  - Cobrado: verde con texto blanco.
  - Gastos: amarillo suave.
  - Ganancia: navy con el número en verde menta `#5CF0B0`.
  - Para no perder: crema.
- Barra **"Camino a ganancia"** con una marca en el punto de equilibrio.

**Pendientes**
- Línea de tiempo por fase con un círculo numerado:
  - Fase hecha: verde con ✓.
  - Fase actual: amarillo con un halo.
  - Fase futura: gris.
- Cada tarea usa una casilla cuadrada redondeada:
  - Hecha: fondo verde suave y texto tachado.
  - Vencida: fecha en rojo con "Vencido · 5 dic".

## 5. Botones (todo el panel)

- **Primario:** relleno del color de la sección (o azul), texto blanco, radio de 16 px y sombra inferior de 4 px (que se sienta "botón").
- **Secundario:** fondo suave del color con texto del color fuerte.
- **Volver:** pill crema con sombra (ya existe en el dashboard, se mantiene).
- **Agregar:** botón flotante azul `+` abajo a la derecha, de 58 px, con radio de 20 px.

## 6. Arreglo urgente

La pastilla flotante **"Premio del mes"** tapa el contenido (se encima sobre la fila Dinero). Hay dos opciones:
- Ocultarla dentro de Eventos.
- Darle a la página un `padding-bottom` suficiente para que no tape nada.

## Reglas que se mantienen

- Fuentes: Archivo Black y DM Sans.
- Sin emojis en la interfaz (usar íconos SVG).
- Mobile-first.
- No cambiar la lógica ni los datos, solo el aspecto.
- Después de Eventos, aplicar el mismo sistema al menú principal, para que cada tarjeta tenga su color:
  - Clientes: azul.
  - Planificación: morado.
  - Finanzas: verde.
  - Renovar: amarillo.
  - Portal: coral.
  - Eventos: navy/crema.

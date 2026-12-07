# Brief de merch FridaActive

Este documento sirve de punto de partida para el chat dedicado a la merch de FridaActive: camisetas, hoodies, tote bags, gorras y otros textiles.

## Quién es la clienta
- Frida es coach de fitness en El Salvador. Su marca es **FridaActive**, también conocida como "FridaActive Fitness Club" (fridaactive.com).
- Su comunidad son sobre todo mujeres que entrenan con planes personalizados, en casa o en el gym.
- **Cómo hablarle:** en español, con un tono cálido y respuestas cortas. Ella da feedback directo y espera que los cambios se apliquen rápido.

## Identidad de marca
- **Colores:**
  - Azul marino `#0D1B3E`
  - Azul rey `#1C55E5`
  - Azul claro para fondos oscuros `#4A7BFF`
  - Crema `#F5ECCB`
- **Logos:** están en `fuente-disenos/`.
  - `fa.png`: monograma "fa".
  - `wm.png`: wordmark "fridaactive".
  - Ambos tienen fondo transparente y se recolorean con PIL usando el canal alfa.
  - Los originales están en la raíz del repo: `FA_logozul-07.png` y `Fridaactive_logoamarillo-03.png`.
- **Fuentes:** están en `fuentes/`.
  - Archivo Black: títulos anchos y gruesos.
  - Anton: títulos altos y condensados.
  - DM Sans 500/700/800: textos y letras espaciadas.
  - Playfair Display 900 y 700 itálica: estilo elegante o editorial.
  - Yellowtail y Mrs Saint Delafield: cursivas.
  - Se descargaron con `npm pack @fontsource/<nombre>`.

## Estilo que le gusta (de sus referencias de Pinterest)
- Estampados **grandes en la espalda**, de estilo streetwear tipográfico. Al frente solo va algo pequeño o nada.
- Una palabra grande y gruesa, con frecuencia cruzada por una **frase en cursiva**.
- Detalles pequeños alrededor:
  - Frases cortas con letras espaciadas.
  - Sellos de estrella u óvalos.
  - Destellos de 4 puntas.
  - Códigos de barra decorativos.
  - Arcos.
  - Textos en bloque.
- Otros recursos que le gustaron:
  - Letra de contorno inclinada.
  - Efecto difuminado tipo aerosol ("Made for more").
  - Estilo suizo alineado a la izquierda ("Work in progress").
  - Texto en arco ("Wellness Club").
  - Texto circular alrededor de una palabra ("Strong").
- **Temas:** entrenamiento, progreso, esfuerzo, constancia, positividad y superación personal.
- **Lo más importante: la frase es la protagonista, no la marca.**
  - El centro del diseño es una frase motivacional y positiva con la que ellas se identifiquen, que las haga sentir que son esa camisa y que les den ganas de ponérsela.
  - No debe parecer publicidad de la marca.
  - La marca siempre aparece, pero como detalle secundario: el monograma FA pequeño, el wordmark chiquito abajo o en el cuello, o "fridaactive.com".
  - "FRIDAACTIVE" en grande solo se usa si suma al diseño, nunca como el mensaje principal.
  - Las frases se escriben desde la identidad de ella, la que la usa. Por ejemplo: "Hecha para más", "Más fuerte que ayer", "Siempre en progreso", "Constancia".
- **Reglas:**
  - Los diseños se **adaptan** a su marca, nunca se copian de las referencias.
  - **Solo la marca**: nada de títulos de eventos específicos en la merch, porque es para que quede de recuerdo.
  - Nada de emojis en los diseños.
  - No hay que quedarse en "solo pegar el logo": a ella le parece demasiado básico.

## Lo que ya existe
- `../imagenes/evento-20dic/camiseta-5-propuestas-espalda.png` tiene 5 propuestas para la espalda:
  1. Stronger than yesterday (azul oscuro).
  2. Siempre en progreso (crema).
  3. Hecha para más, difuminado (azul oscuro).
  4. FridaActive Training (crema).
  5. Constancia, contorno (azul oscuro).
- La fuente de esos diseños está en `fuente-disenos/prints5.html`:
  - Cada `.w` mide 1000×1100 px.
  - Se renderiza con Playwright usando `omitBackground: true` para obtener PNG transparentes.
- `fuente-disenos/sheet5.html` contiene la hoja de presentación con el mockup de la camiseta en SVG.
- Ella aún no ha escogido una de las 5.
- La propuesta 4 pone la marca en grande ("FRIDAACTIVE TRAINING"), así que no sigue la regla de que la frase es la protagonista. Hay que rehacerla con una frase al centro.

## Segunda ronda: conceptos originales
- Frida sintió que las 5 primeras propuestas copiaban demasiado sus referencias. **No hay que reproducir composiciones de las referencias**; solo se toma de ellas el espíritu: tipografía protagonista y detalles pequeños.
- Los conceptos nuevos parten de la frase y del mundo del entrenamiento: conteo de repeticiones, ruta de corrida, lista de logros, latido y espejo.
- `camiseta-conceptos-originales.png` reúne los 5 conceptos:
  1. Una rep más.
  2. Paso a paso.
  3. Lo estoy logrando.
  4. Fuerte por dentro.
  5. Mi única competencia soy yo.
- La fuente está en `fuente-disenos/orig5.html`. La hoja de presentación está en `fuente-disenos/sheet6.html`.

## Cómo preparar los archivos para imprimir
- Exportar en PNG con fondo transparente, a 300 dpi, con unos 30×35 cm para la espalda y de 8 a 10 cm de ancho para el pecho. Por ejemplo, renderizar con `deviceScaleFactor` 4 o más.
- Si el proveedor lo pide, entregar también PDF o SVG.
- Preguntar a Frida:
  - El color de la prenda.
  - La técnica de impresión: serigrafía, DTF, sublimación o vinil.
  - Las cantidades.
- **Restricción de técnica:** los degradados y el difuminado solo se pueden imprimir con DTF o sublimación, no con serigrafía.

## Forma de trabajo
- Presentar de 3 a 5 opciones numeradas, en una sola imagen. Cada opción lleva una vista grande del estampado y el mockup en la prenda.
- Revisar los renders antes de enviarlos: que nada se corte ni se encime.
- Guardar las imágenes en `contenido/merch/`.
- Hacer commit y push a main:
  - Frida autorizó hacer push directo a main.
  - Los commits terminan con las líneas de atribución de la sesión.

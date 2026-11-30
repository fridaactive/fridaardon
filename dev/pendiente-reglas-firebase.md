# Reglas de Firebase pendientes de aplicar

Frida administra las reglas desde la consola de Firebase (no están en este
repo). Cuando me las pase para revisar/actualizar, hay que incluir esto que
los otros chats (Alimentación, Rutinas) fueron agregando mientras tanto:

- `clientasPortal/{uid}/cuestionarioAnterior` — solo la admin escribe (guarda
  el cuestionario viejo cuando se le pide a la clienta repetirlo).
- `clientasPortal/{uid}/perfil/nombre` — la admin debe poder escribir (botón
  ✏️ en la ficha) además de la propia clienta.
- `clientasPortal/{uid}/perfil/requiereCuestionario` — la admin debe poder
  escribir (lo activa "Pedir que vuelva a responder el cuestionario").
- Borrar `clientasPortal/{uid}/cuestionario` — la admin debe poder (se borra
  al pedir que lo vuelva a responder).
- `clientasPortal/{uid}/sueno/{fecha}` — escribe la propia clienta (como
  `sentir/{fecha}`), la admin solo lee.
- `clientasPortal/{uid}/ciclo/dias/{fecha}` — escribe y borra la propia
  clienta (días de periodo, desde "Mi resumen" en Perfil), la admin solo lee.
- `clientasPortal/{uid}/ciclo/registros/{fecha}` — escribe y borra la propia
  clienta, la admin solo lee.

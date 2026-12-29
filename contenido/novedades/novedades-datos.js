// NOVEDADES de fridaactive.com
// Cada anuncio se muestra solo entre "desde" y "hasta" (inclusive, fecha de El Salvador).
// Cuando vence, desaparece solo. Si no hay ninguno vigente, la sección no se muestra.
//
// Campos:
//   tipo:    'Evento' | 'Regalo' | 'Promo' | 'Nuevo'   (cambia el color de la etiqueta)
//   titulo, fecha (texto corto bajo la etiqueta), texto
//   puntos:  lista de lo que incluye (opcional)
//   precios: [{ texto, hasta?, tachadoHasta? }]  -> "hasta" oculta el precio después de esa fecha;
//            "tachadoHasta" lo muestra tachado (precio regular) solo mientras dure una preventa
//   imagen:  ruta del post (4:5) dentro del repo
//   boton:   { texto, url }   (url que empieza con # baja a esa sección de la página)
//   destacar: texto del título que va grande en azul (opcional)
//   sello:    { grande, sub } sello redondo sobre la foto (opcional)
window.FA_NOVEDADES = [
  {
    id: 'run-strength-enero-2027',
    tipo: 'Evento',
    desde: '2026-12-01',
    hasta: '2027-01-24',
    fecha: 'Domingo 24 de enero · 6:45 am',
    titulo: 'Run & Strength · New Year Edition',
    texto: 'Empieza tu año activa y en comunidad: clase de fuerza funcional al aire libre y luego corremos 3 km. Punto de encuentro: Presidente Plaza, entrada frente al Sheraton. Gratis para miembros del Active Club (si tienes un plan conmigo, ya eres parte).',
    puntos: ['Mat y equipo de entrenamiento', 'Camiseta oficial Active Club', 'Kit con productos de patrocinadores'],
    precios: [
      { texto: 'Entrada $20' }
    ],
    imagen: 'contenido/novedades/img/run-strength-enero-2027.jpg',
    boton: { texto: 'Aparta tu cupo', url: 'https://ig.me/m/fridaactive' }
  },
  {
    id: 'giftcard-ano-nuevo',
    tipo: 'Regalo',
    desde: '2026-12-01',
    hasta: '2027-01-24',
    fecha: 'Para regalar salud este año',
    titulo: 'Gift card de $50',
    texto: 'El regalo perfecto para esa persona que quiere empezar a entrenar.',
    puntos: ['1 mes de entrenamiento online', 'Guía de alimentación', 'Seguimiento de tu progreso', 'Clase gratis Run & Strength (24 ene)'],
    precios: [],
    imagen: 'contenido/novedades/img/giftcard-ano-nuevo.jpg',
    boton: { texto: 'Escríbeme GIFT CARD por DM', url: 'https://ig.me/m/fridaactive' }
  },
  {
    id: 'descuento-1a1-diciembre',
    tipo: 'Promo',
    desde: '2026-12-01',
    hasta: '2026-12-31',
    fecha: 'Solo hasta el 31 de diciembre',
    titulo: '15% de descuento en planes 1:1',
    texto: 'Precio de lanzamiento en Entrenamiento 1:1 online y presencial. Aprovecha el descuento antes de que termine el año.',
    puntos: [],
    precios: [],
    destacar: '15%',                                  // se pinta grande y en azul dentro del título
    imagen: 'contenido/novedades/img/promo-15.jpg',
    boton: { texto: 'Ver planes con descuento', url: '#pl-planes' }
  }
];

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
//   boton:   { texto, url }
//   ticket:  { grande, sub, nota } + filas: [{ nombre, detalle, antes, ahora, unidad }] -> diseño de cupón (sin imagen)
window.FA_NOVEDADES = [
  {
    id: 'descuento-1a1-diciembre',
    tipo: 'Promo',
    desde: '2026-12-01',
    hasta: '2026-12-31',
    fecha: 'Solo hasta el 31 de diciembre',
    titulo: 'Tu plan 1:1 a precio de lanzamiento',
    texto: 'Entrena conmigo 1 a 1, por videollamada o en persona, con precio especial de diciembre.',
    // Diseño de cupón: número grande a la izquierda y precios tachados
    ticket: { grande: '15%', sub: 'de descuento', nota: 'Planes 1:1' },
    filas: [
      { nombre: '1:1 online', detalle: 'por videollamada', antes: '$160', ahora: '$136', unidad: '/mes' },
      { nombre: '1:1 presencial', detalle: 'en tu casa, gym o parque', antes: '$240', ahora: '$204', unidad: '/mes' }
    ],
    boton: { texto: 'Quiero mi descuento por DM', url: 'https://ig.me/m/fridaactive' }
  },
  {
    id: 'run-strength-enero-2027',
    tipo: 'Evento',
    desde: '2026-12-01',
    hasta: '2027-01-17',
    fecha: 'Domingo 17 de enero · 7:00 am',
    titulo: 'Run & Strength · New Year Edition',
    texto: 'Empezamos el año entrenando juntas al aire libre: functional strength y luego corremos 3 km. Punto de encuentro: Presidente Plaza, entrada frente al Sheraton.',
    puntos: ['Mat y equipo incluidos', 'Kit de bienvenida'],
    precios: [
      { texto: 'Preventa $20', hasta: '2026-12-31' },
      { texto: 'Regular $25', tachadoHasta: '2026-12-31' }
    ],
    imagen: 'contenido/novedades/img/run-strength-enero-2027.jpg',
    boton: { texto: 'Aparta tu cupo por DM', url: 'https://ig.me/m/fridaactive' }
  },
  {
    id: 'giftcard-ano-nuevo',
    tipo: 'Regalo',
    desde: '2026-12-01',
    hasta: '2027-01-17',
    fecha: 'Para regalar salud este año',
    titulo: 'Gift card de $50',
    texto: 'El regalo perfecto para esa persona que quiere empezar a entrenar.',
    puntos: ['1 mes de entrenamiento online', 'Guía de alimentación', 'Seguimiento de tu progreso', 'Clase gratis Run & Strength (17 ene)'],
    precios: [],
    imagen: 'contenido/novedades/img/giftcard-ano-nuevo.jpg',
    boton: { texto: 'Escríbeme GIFT CARD por DM', url: 'https://ig.me/m/fridaactive' }
  }
];

/*
 * Modo de prueba local del portal de clientas (solo para desarrollo).
 * Reemplaza Firebase por datos inventados en memoria para poder ver y probar
 * cada pantalla sin conexión y sin tocar datos reales. NO se carga en la web
 * publicada: solo lo inyecta el script de capturas (dev/capturas.js).
 */
(function () {
  var UID = 'demo-uid';
  var CLIENT = 'demo-client';
  var today = new Date();
  var monthKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0');
  function dk(offset) {
    var d = new Date(today); d.setDate(d.getDate() - offset);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  var dias = {}; [0, 1, 2, 4, 6, 8, 9, 11].forEach(function (o) { dias[dk(o)] = true; });

  var DATA = {
    clientasPortal: {}, rutinas: {}, clients: {},
    exerciseBank: {
      b1: { nombre: 'Sentadilla búlgara', video: '', descripcion: 'Baja controlado, rodilla alineada con el pie.' },
      b2: { nombre: 'Hip thrust', video: '', descripcion: 'Aprieta glúteos arriba 1 segundo.' },
      b3: { nombre: 'Peso muerto rumano', video: '', descripcion: 'Espalda neutra, cadera atrás.' }
    },
    beneficios: {
      be1: { marca: 'Productos Tu Madre', descuento: '15% de descuento', descripcion: 'En bowls y shakes.', categoria: 'Comida saludable', logoUrl: 'FA_logozul-07.png', fotos: ['hero-frida.jpg'], instagram: 'productostumadre', ubicacion: 'San Salvador', servicios: 'Bowls, shakes y bakery saludable.' },
      be2: { marca: 'Gym Wear SV', descuento: '10% en ropa deportiva', descripcion: 'Leggings y tops.', categoria: 'Ropa', logo: '' }
    },
    anuncios: { an1: { texto: '¡Nuevo programa Core en 15 días muy pronto!', activo: true } },
    linkCodes: {}, client_links: {}, landingLeads: {},
    cal: { events: (function () { var e = {}; var t = new Date(); var k = function (o) { var d = new Date(t); d.setDate(d.getDate() + o); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
      e[k(0)] = [{ id: 'ev1', title: 'Sesión presencial', note: 'Sara S.', hour: 6, hourEnd: 7, type: 'cliente' }, { id: 'ev2', title: 'Grabar video abs', hour: 11, hourEnd: 12, type: 'contenido' }, { id: 'ev3', title: 'CICLO', hour: 18, hourEnd: 19, type: 'otro' }];
      e[k(1)] = [{ id: 'ev4', title: 'Sara S.', note: 'Sesión presencial', hour: 15, hourEnd: 16, type: 'cliente' }];
      return e; })() }
  };
  DATA.clientasPortal[UID] = {
    perfil: { nombre: 'Andrea Martínez', clientId: CLIENT, bio: 'Quiero sentirme fuerte y con energía.', fotoPerfil: '' },
    diasEntrenados: dias,
    chat: { m1: { from: 'admin', text: '¡Hola Andrea! ¿Cómo te sentiste con la rutina?', ts: Date.now() - 86400000 }, m2: { from: 'client', text: '¡Muy bien! Me costó la plancha jaja', ts: Date.now() - 3600000 } },
    chatMeta: { lastReadByClient: 0 },
    entrenoLogs: {}, progreso: {}, ficha: { edad: 31 },
    alimentacion: {"encuesta": {"despierta": "6 a 7 am", "duerme": "10 a 11 pm", "horaEntreno": "En la tarde", "comidas": "4 veces", "tipoAlimentacion": "Como de todo", "alergias": "Lactosa", "salud": {"items": [], "ninguno": true}, "relacionComida": "ansiedad", "cocina": "A veces", "comeFuera": "1 a 2 veces", "super": {"items": ["Super Selectos"]}, "presupuesto": "$25 a $40", "agua": "1 a 3 vasos", "antojos": "Dulces en la noche", "completadoEn": "2026-11-22T10:00:00Z"}, "guia": {"actualizada": "23/11/2026", "objetivo": "Tu meta es tonificar y sentirte con más energía. Vamos a priorizar proteína en cada comida, carbohidratos alrededor de tu entreno y muchas verduras, sin dejar de disfrutar.", "proteinaG": 100, "proteinaComida": "25 a 30 g", "porciones": {"proteina": "1 palma", "carbohidrato": "1 puño", "verduras": "2 manos", "grasa": "1 pulgar"}, "super": {"tienda": "Super Selectos", "presupuesto": "Para unos $40 por semana", "secciones": [{"nombre": "Proteínas", "items": [{"producto": "Huevos", "marca": "Cartón de 30", "cantidad": "1 cartón"}, {"producto": "Pechuga de pollo", "marca": "Sin piel", "cantidad": "2 lb"}, {"producto": "Atún en agua", "marca": "Lata", "cantidad": "3 latas"}, {"producto": "Yogurt griego natural", "marca": "Sin azúcar", "cantidad": "1 bote"}]}, {"nombre": "Carbohidratos", "items": [{"producto": "Avena en hojuelas", "marca": "", "cantidad": "1 bolsa"}, {"producto": "Arroz", "marca": "", "cantidad": "2 lb"}, {"producto": "Tortillas", "marca": "", "cantidad": "10"}]}, {"nombre": "Frutas y verduras", "items": [{"producto": "Banano", "marca": "", "cantidad": "6"}, {"producto": "Espinaca", "marca": "", "cantidad": "1 bolsa"}, {"producto": "Tomate, pepino y lechuga", "marca": "", "cantidad": "para ensaladas"}]}, {"nombre": "Grasas buenas", "items": [{"producto": "Aguacate", "marca": "", "cantidad": "3"}, {"producto": "Crema de maní", "marca": "Natural", "cantidad": "1 frasco"}]}]}, "tips": ["Toma un vaso de agua apenas te despiertes y lleva tu termo a todos lados.", "Si se te antoja algo dulce en la noche, prueba con fruta y un cuadrito de chocolate oscuro.", "Cuando comas fuera, pide primero tu proteína y acompáñala con ensalada."], "menus": [{"nombre": "Menú A", "comidas": [{"momento": "Desayuno", "hora": "7:00 am", "plato": "2 huevos revueltos con espinaca + 1 tortilla + 1 fruta", "alternativa": "Yogurt griego con fruta y un puñito de granola", "cal": 420, "prot": 22, "carb": 40, "grasa": 18}, {"momento": "Merienda", "hora": "10:00 am", "plato": "1 manzana + 1 queso fresco en tiras", "cal": 200, "prot": 14, "carb": 22, "grasa": 6}, {"momento": "Almuerzo", "hora": "1:00 pm", "plato": "Pechuga de pollo a la plancha + arroz + ensalada grande", "alternativa": "Pollo desmenuzado en tortilla con ensalada", "cal": 560, "prot": 40, "carb": 60, "grasa": 14}, {"momento": "Antes de entrenar", "hora": "5:00 pm", "plato": "Banano + 1 cucharada de crema de maní", "cal": 260, "prot": 8, "carb": 32, "grasa": 10}, {"momento": "Cena", "hora": "7:30 pm", "plato": "Tortilla de huevo con vegetales + aguacate", "cal": 380, "prot": 24, "carb": 14, "grasa": 24}]}, {"nombre": "Menú B", "comidas": [{"momento": "Desayuno", "hora": "7:00 am", "plato": "Avena cocida con leche, banano y canela", "cal": 400, "prot": 16, "carb": 62, "grasa": 9}, {"momento": "Merienda", "hora": "10:00 am", "plato": "Yogurt griego natural con fruta", "cal": 220, "prot": 18, "carb": 22, "grasa": 6}, {"momento": "Almuerzo", "hora": "1:00 pm", "plato": "Atún con arroz, tomate y pepino", "alternativa": "Ensalada de atún con galletas integrales", "cal": 540, "prot": 36, "carb": 62, "grasa": 12}, {"momento": "Antes de entrenar", "hora": "5:00 pm", "plato": "Pan integral con pavo", "cal": 300, "prot": 20, "carb": 34, "grasa": 8}, {"momento": "Cena", "hora": "7:30 pm", "plato": "Pollo a la plancha con vegetales salteados", "cal": 400, "prot": 38, "carb": 18, "grasa": 18}]}, {"nombre": "Menú C", "comidas": [{"momento": "Desayuno", "hora": "7:00 am", "plato": "Pan integral con huevo y aguacate", "cal": 430, "prot": 20, "carb": 36, "grasa": 22}, {"momento": "Merienda", "hora": "10:00 am", "plato": "Un puñito de almendras + 1 fruta", "cal": 240, "prot": 8, "carb": 24, "grasa": 13}, {"momento": "Almuerzo", "hora": "1:00 pm", "plato": "Carne molida magra con frijoles + tortilla + ensalada", "cal": 580, "prot": 38, "carb": 52, "grasa": 20}, {"momento": "Antes de entrenar", "hora": "5:00 pm", "plato": "Batido de proteína con banano", "cal": 280, "prot": 26, "carb": 32, "grasa": 4}, {"momento": "Cena", "hora": "7:30 pm", "plato": "Ensalada con huevo duro, atún y aceite de oliva", "cal": 350, "prot": 30, "carb": 10, "grasa": 20}]}], "diaFlexible": {"texto": "Hoy no hay menú fijo: disfruta tu domingo en familia o con amigos, sin culpa. Aquí tienes ideas para que sigas avanzando.", "sugerencias": [{"momento": "Desayuno", "plato": "Huevos con frijoles, plátano cocido y un poquito de queso fresco"}, {"momento": "Almuerzo", "plato": "Tu comida en familia: llena la mitad del plato con ensalada o verduras y agrega tu porción de proteína"}, {"momento": "Cena", "plato": "Si comes pupusas, elige 2 o 3 (mejor de frijol con queso o revueltas) con bastante curtido"}], "tips": ["Si hoy no comiste suficiente proteína, tómate tu shake de proteína para completarla.", "Si te da hambre entre comidas, un shake de proteína o un yogurt griego te mantiene satisfecha.", "Toma agua durante el día y sal a caminar un rato.", "Mañana retomas tu Menú A, sin compensar ni saltarte comidas."]}, "publicadaEn": "2026-11-23T10:00:00Z", "calorias": {"meta": 1800, "mantenimiento": 1950}, "macros": {"proteina": 100, "carbohidratos": 190, "grasa": 65}}},
    sentir: (function () { var o = {}; [[0,'bien'],[1,'contodo'],[2,'cansada'],[4,'dolor'],[6,'bien'],[8,'nauseas'],[9,'bien'],[11,'contodo']].forEach(function (x) { o[dk(x[0])] = x[1]; }); return o; })(),
    sueno: (function () { var o = {}; [[0,'7a8'],[1,'mas8'],[2,'5a6'],[4,'menos5']].forEach(function (x) { o[dk(x[0])] = x[1]; }); return o; })()
  };
  DATA.clients[CLIENT] = {
    name: 'Andrea Martínez', type: 'rutina-personalizada', initDate: dk(20), days: ['Lun', 'Mié', 'Vie'], sesionesMes: 12, status: 'activa', premioMes: { texto: 'Un producto de Tu Madre', meta: 12 }
  };
  // Clientas inventadas para el panel de administradora (clients_custom + vínculo con la app)
  DATA.clients_custom = {};
  DATA.clients_custom[CLIENT] = { name: 'Andrea Martínez', firstEverDate: dk(80), initDate: dk(20), type: 'rutina-personalizada', sessions: 0, days: [], cuota: 35, meta: 'Fuerza y energía' };
  DATA.clients_custom['demo-lucia'] = { name: 'Lucía Hernández', firstEverDate: dk(120), initDate: dk(10), type: 'presencial', sessions: 12, days: ['Lun', 'Mié', 'Vie'], schedule: { days: ['Lun', 'Mié', 'Vie'], startHour: 6, endHour: 7 }, cuota: 120, meta: 'Full body · glúteo' };
  DATA.clients_custom['demo-sofia'] = { name: 'Sofía Rivas', firstEverDate: dk(40), initDate: dk(5), type: 'online', sessions: 0, days: [], cuota: 60, meta: 'Online 1:1 · principiante' };
  DATA.client_links[CLIENT] = UID;
  DATA.landingLeads = { l1: { nombre: 'Carlos Pérez', whatsapp: '7000 0000', instagram: 'carlos.demo', ts: Date.now() - 7200000 } };
  DATA.recompensas = { config: { texto: 'Un producto de Tu Madre', meta: 12 } };
  // Finanzas inventadas (mes actual y anterior) para probar "Mis finanzas"
  var prevKey = (function () { var d = new Date(today.getFullYear(), today.getMonth() - 1, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); })();
  DATA.finanzas = {};
  DATA.finanzas[monthKey] = { incomes: [{ id: 'i1', amount: 120, note: 'Lucía H. · mensualidad' }, { id: 'i2', amount: 35, note: 'Andrea M. · rutina' }, { id: 'i3', amount: 60, note: 'Sofía R. · online' }], expenses: [{ id: 'x1', amount: 25, note: 'Bandas elásticas' }, { id: 'x2', amount: 12.5, note: 'Canva' }], goalSavings: { casa: 20, carro: 0 }, shortSavings: {} };
  DATA.finanzas[prevKey] = { incomes: [{ id: 'i4', amount: 300, note: 'Grupo 6am' }, { id: 'i5', amount: 180, note: 'Presenciales' }], expenses: [{ id: 'x3', amount: 40, note: 'Gasolina' }], goalSavings: { casa: 30, carro: 10 }, shortSavings: {} };
  DATA.fijos = [{ id: 'f1', name: 'Celular', amount: 20 }, { id: 'f2', name: 'Gimnasio', amount: 35 }];
  function ex(id, name, series, reps, extra) { return Object.assign({ id: id, name: name, series: series, reps: reps }, extra || {}); }
  DATA.rutinas[CLIENT] = {
    mensajeInicial: '¡Bienvenida a tu rutina de noviembre! Vamos con todo 💪',
    aclaraciones: ['Calienta 5 minutos antes de empezar.', 'Descansa 60 a 90 segundos entre series.'],
    days: [
      { id: 'd1', name: 'Pierna y glúteo', notaAdmin: 'Enfócate en la técnica.', blocks: [
        { id: 'k1', name: 'Bloque 1', restSecs: 60, exercises: [ex('e1', 'Sentadilla búlgara', '4', '10'), ex('e2', 'Hip thrust', '4', '12')] },
        { id: 'k2', name: 'Bloque 2', restSecs: 45, mode: 'tiempo', workSecs: 40, exercises: [ex('e3', 'Peso muerto rumano', '3', '12'), ex('e4', 'Plancha', '3', '', { tipo: 'tiempo', segundos: 40 })] }
      ] },
      { id: 'd2', name: 'Espalda y brazos', blocks: [
        { id: 'k3', name: 'Bloque 1', restSecs: 60, exercises: [ex('e5', 'Remo con mancuerna', '4', '12'), ex('e6', 'Curl de bíceps', '3', '15')] }
      ] },
      { id: 'd3', name: 'Full body', blocks: [
        { id: 'k4', name: 'Circuito', restSecs: 30, exercises: [ex('e7', 'Burpees', '3', '10'), ex('e8', 'Sentadilla con salto', '3', '12')] }
      ] }
    ]
  };

  function get(path) {
    var parts = String(path || '').split('/').filter(Boolean), cur = DATA;
    for (var i = 0; i < parts.length; i++) { if (cur == null) return null; cur = cur[parts[i]]; }
    return cur === undefined ? null : JSON.parse(JSON.stringify(cur));
  }
  function set(path, val) {
    var parts = String(path || '').split('/').filter(Boolean), cur = DATA;
    for (var i = 0; i < parts.length - 1; i++) { cur[parts[i]] = cur[parts[i]] || {}; cur = cur[parts[i]]; }
    if (parts.length) cur[parts[parts.length - 1]] = val;
  }
  function snap(path) { var v = get(path); return { val: function () { return v; }, exists: function () { return v !== null; }, key: path.split('/').pop(), forEach: function (cb) { if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { cb({ key: k, val: function () { return v[k]; } }); }); } }; }
  function ref(path) {
    path = path || '';
    var r = {
      once: function () { return Promise.resolve(snap(path)); },
      on: function (evt, cb) { var v = get(path); if (evt === 'child_added' && v) Object.keys(v).forEach(function (k) { cb({ key: k, val: function () { return v[k]; } }); }); else if (evt === 'value') cb(snap(path)); return cb; },
      off: function () {},
      set: function (v) { set(path, v); return Promise.resolve(); },
      update: function (obj) { Object.keys(obj).forEach(function (k) { set((path ? path + '/' : '') + k, obj[k]); }); return Promise.resolve(); },
      push: function (v) { var k = 'k' + Date.now() + Math.random().toString(36).slice(2, 6); if (v !== undefined) set(path + '/' + k, v); var c = ref(path + '/' + k); c.key = k; c.then = function (f) { return Promise.resolve().then(f); }; return c; },
      remove: function () { set(path, null); return Promise.resolve(); },
      child: function (p) { return ref(path + '/' + p); },
      orderByChild: function () { return r; }, equalTo: function () { return r; }, limitToLast: function () { return r; },
      transaction: function (fn) { set(path, fn(get(path))); return Promise.resolve(); }
    };
    return r;
  }
  var user = { uid: UID, email: 'andrea@demo.com', emailVerified: true, getIdToken: function () { return Promise.resolve('t'); }, reload: function () { return Promise.resolve(); } };
  var auth = {
    currentUser: user,
    onAuthStateChanged: function (cb) { setTimeout(function () { cb(user); }, 50); return function () {}; },
    signInWithEmailAndPassword: function () { return Promise.resolve({ user: user }); },
    createUserWithEmailAndPassword: function () { return Promise.resolve({ user: user }); },
    sendPasswordResetEmail: function () { return Promise.resolve(); },
    signOut: function () { return Promise.resolve(); },
    setPersistence: function () { return Promise.resolve(); }
  };
  window.firebase = {
    apps: [],
    initializeApp: function () { var app = { database: function () { return { ref: ref }; }, auth: function () { return auth; } }; this.apps.push(app); return app; },
    auth: Object.assign(function () { return auth; }, { Auth: { Persistence: { LOCAL: 'local' } } }),
    database: Object.assign(function () { return { ref: ref }; }, { ServerValue: { TIMESTAMP: Date.now() } }),
    storage: function () { return { ref: function () { return { put: function () { return Promise.resolve({ ref: { getDownloadURL: function () { return Promise.resolve(''); } } }); } }; } }; }
  };
  window.__MOCK_DATA__ = DATA;
})();

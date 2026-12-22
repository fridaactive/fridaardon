// Video corto para la tele (≈28 s, 1920×1080): las 5 pestañas del portal, una por una,
// con el beneficio para el cliente. Reutiliza las tomas del celular del video largo.
//   node dev/video-tv-corto/hacer-video.js
//   VERT=1 node dev/video-tv-corto/hacer-video.js   (versión vertical 1080×1600 para celular)
// Salida: contenido/imagenes/tv/FridaActive-recorrido-corto.mp4
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs'), path = require('path');

const AQUI = __dirname;
const RAIZ = path.resolve(AQUI, '../..');
const LARGO = path.join(RAIZ, 'contenido/imagenes/tv/FridaActive-recorrido-pagina-web.mp4');
const VERT = !!process.env.VERT;
const SALIDA = path.join(RAIZ, VERT ? 'contenido/imagenes/tv/FridaActive-recorrido-vertical.mp4' : 'contenido/imagenes/tv/FridaActive-recorrido-corto.mp4');
const W = path.join(AQUI, 'w');
const FPS = 30;

// Tomas del celular (segundos del video largo) por pestaña
const TOMAS = [
  [[4.2, 5.8], [7.2, 10.6]],     // Inicio: check-in → entreno del día
  [[18.3, 20.7], [25.0, 27.6]],  // Rutina: bloques → video del ejercicio
  [[32.0, 33.6], [36.6, 40.0]],  // Progreso: perfil → calendario
  [[45.0, 47.8], [51.4, 53.6]],  // Guía: menú → receta
  [[57.2, 60.0], [60.6, 62.4]],  // Beneficios: marcas → cupón
];
const S0 = VERT ? 0.2 : 2.2, D = 4.6, XF = 0.4;          // inicio 1a pestaña, duración, fundido
const FIN = S0 + D * 5;                      // empieza la tarjeta final
const TOTAL = FIN + 2.8;

const sh = c => execSync(c, { stdio: 'inherit' });
fs.rmSync(W, { recursive: true, force: true });
fs.mkdirSync(path.join(W, 'f'), { recursive: true });
fs.mkdirSync(path.join(W, 'out'), { recursive: true });
sh(`ffmpeg -v error -y -ss 1 -i "${LARGO}" -frames:v 1 "${W}/cover.png"`);
sh(`ffmpeg -v error -y -ss 66.5 -i "${LARGO}" -frames:v 1 "${W}/end.png"`);

const secs = TOMAS.map((tomas, i) => {
  const segs = tomas.map(([a, b], k) => {
    const id = `s${i}_${k}`;
    sh(`ffmpeg -v error -y -ss ${a} -t ${(b - a).toFixed(2)} -i "${LARGO}" -vf "crop=450:942:1182:69" -r ${FPS} -q:v 2 "${W}/f/${id}_%04d.jpg"`);
    const n = fs.readdirSync(path.join(W, 'f')).filter(f => f.startsWith(id + '_')).length;
    return { id, n };
  });
  const cut = segs[0].n / FPS;
  return { start: S0 + i * D, len: D, segs, ptAt: [0.55, cut + 0.1, cut + 1.4] };
});

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: VERT ? { width: 1080, height: 1600 } : { width: 1920, height: 1080 } });
  // la escena carga sus recursos con rutas relativas

  await page.goto('file://' + path.join(AQUI, VERT ? 'escena-vertical.html' : 'escena.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(p => window.setPlan(p), { s0: S0, end: FIN, xf: XF, secs });
  const N = Math.round(TOTAL * FPS);
  if (process.env.PRUEBA) { for (const t of process.env.PRUEBA.split(',')) { await page.evaluate(t => window.render(t), +t); await page.screenshot({ path: `${W}/prueba-${t}.png` }); } await browser.close(); return; }
  for (let f = 0; f < N; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    await page.screenshot({ path: `${W}/out/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 95 });
    if (f % 60 === 0) console.log(`cuadro ${f}/${N}`);
  }
  await browser.close();

  sh(`ffmpeg -v error -y -framerate ${FPS} -i "${W}/out/%05d.jpg" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart "${SALIDA}"`);
  console.log('Listo:', SALIDA);
})();

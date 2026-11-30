/*
 * Publica una Guía de alimentación para que el panel la suba sola a la cuenta del cliente.
 * Uso: node dev/publicar-guia.js "Nombre como está en el panel" ruta/guia.json
 * Cifra la guía con una llave que sale del nombre (AES-GCM, PBKDF2) y la guarda en
 * contenido/guias/clientes/{huella}.json; sube la versión en contenido/guias/publicar.json.
 * La guía original (con datos del cliente) NO se guarda en el repositorio.
 */
const crypto = require('crypto'), fs = require('fs'), path = require('path');
const [nombre, archivo] = process.argv.slice(2);
if (!nombre || !archivo) { console.error('Uso: node dev/publicar-guia.js "Nombre" guia.json'); process.exit(1); }
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const guia = JSON.parse(fs.readFileSync(archivo, 'utf8'));
if (!(guia.menus || guia.comidas) || !guia.porciones) { console.error('La guía necesita menus (o comidas) y porciones'); process.exit(1); }
const clave = crypto.createHash('sha256').update(norm(nombre)).digest('hex');
const key = crypto.pbkdf2Sync(norm(nombre), 'fridaactive-guias', 150000, 32, 'sha256');
const iv = crypto.randomBytes(12);
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([c.update(JSON.stringify(guia), 'utf8'), c.final(), c.getAuthTag()]);
const dir = path.join(__dirname, '..', 'contenido', 'guias');
const nombreArchivo = 'clientes/' + clave.slice(0, 16) + '.json';
fs.writeFileSync(path.join(dir, nombreArchivo), JSON.stringify({ iv: iv.toString('base64'), data: data.toString('base64') }));
const manPath = path.join(dir, 'publicar.json');
const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : { guias: [] };
let item = man.guias.find(g => g.clave === clave);
if (!item) { item = { clave, archivo: nombreArchivo, version: 0 }; man.guias.push(item); }
item.version += 1; item.archivo = nombreArchivo; item.fecha = new Date().toISOString().slice(0, 10);
fs.writeFileSync(manPath, JSON.stringify(man, null, 1));
console.log('Listo: versión', item.version, '→', nombreArchivo);

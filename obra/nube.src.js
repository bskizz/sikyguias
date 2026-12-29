// Guardado para dos jugadores con Firebase. Da a cada guía la misma interfaz que usa su motor.js: claude.use('db' | 'user').
import {initializeApp} from 'firebase/app';
import {initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence, signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail, updatePassword, reauthenticateWithCredential, EmailAuthProvider, connectAuthEmulator} from 'firebase/auth';
import {getDatabase, ref, set, onValue, connectDatabaseEmulator} from 'firebase/database';

const cfg = window.GUIAS_FIREBASE, GUIA = document.documentElement.dataset.guia, CLAVE = document.documentElement.dataset.clave, DUENO = CLAVE + '-jugador';
// La portada no lleva data-guia: lee todas las guías a la vez y avisa a su propio script con window.PORTADA
const CLAVES = (window.JUEGOS || []).map(j => j.clave), IDS = GUIA ? [GUIA] : (window.JUEGOS || []).map(j => j.id);
// Guía de uno solo: el otro la lee, pero desde aquí no se escribe nada
const DUE = (window.JUEGOS || []).find(j => j.id === GUIA)?.de || 'dual', ajena = () => DUE !== 'dual' && !!yo && yo !== DUE;
const DE = window.GUIAS_JUGADORES || {}, JUG = ['jugador1', 'jugador2'], num = j => 'Jugador ' + j.slice(-1);
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const mem = {lee: k => {try {return localStorage.getItem(k)} catch {return null}}, pon: (k, v) => {try {v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v)} catch {}}};

let yo = null, datos = null, nombres = {}, auth, bd, conectado = null, fallo = '', editando = '', entrado = false, aviso = '', visto = false, hecho = false;
const oyentes = [];
let listo; const sesion = new Promise(r => listo = r);

const foto = m => ({docs: Object.entries(m || {}).map(([id, v]) => ({id, data: () => v}))});
// Los dos jugadores salen en cuanto han puesto su apodo o han marcado algo
const vista = c => {
  const [, j, q] = c.split('/');
  if (!j) return Object.fromEntries(JUG.filter(k => nombres[k] || datos[k]).map(k => [k, {n: nombres[k]?.nombre || ''}]));
  return q === 'checks' ? datos[j]?.checks : {};
};
const avisa = () => {if (!datos) return; if (!GUIA) return window.PORTADA?.({yo, nombres, datos}); for (const o of oyentes) {const v = vista(o.c), t = JSON.stringify(v || {}); if (t !== o.t) {o.t = t; o.f(foto(v))}}};
const db = {
  collection: c => ({onSnapshot: f => {oyentes.push({c, f}); avisa()}}),
  // La ficha del jugador no se guarda aparte: solo sus casillas
  doc: r => ({set: v => {const [, j, q, k] = r.split('/'); if (ajena()) return Promise.reject(Error('solo lectura')); return q === 'checks' ? set(ref(bd, `guias/${GUIA}/${j}/checks/${k}`), v) : Promise.resolve()}})
};
const user = {id: async () => yo, profiles: async l => Object.fromEntries(l.map(j => [j, {name: nombres[j]?.nombre || num(j)}]))};
window.claude = {use: async n => {if (!cfg || !GUIA) return null; await sesion; return n === 'db' ? db : n === 'user' ? user : null}};

const motivo = e => ({
  'auth/invalid-credential': 'El correo o la contraseña no son correctos.', 'auth/wrong-password': 'El correo o la contraseña no son correctos.', 'auth/user-not-found': 'El correo o la contraseña no son correctos.', 'auth/invalid-email': 'Ese correo no está bien escrito.',
  'auth/too-many-requests': 'Demasiados intentos seguidos. Espera unos minutos y prueba otra vez.', 'auth/network-request-failed': 'No hay conexión, o el navegador está bloqueando a Firebase.',
  'auth/operation-not-allowed': 'Falta activar «Correo electrónico/contraseña» en Firebase.', 'auth/configuration-not-found': 'Falta activar Authentication en Firebase.', 'auth/weak-password': 'La contraseña nueva es demasiado corta.'
}[e?.code] || 'No ha funcionado (' + (e?.code || e?.message || 'sin detalle') + ').');

// El menú del apodo: se cierra al pulsar fuera, con Escape o al terminar un cambio
const menu = v => {const m = $('cuenta-menu'), b = $('yo'); if (!m || m.hidden === !v) return; m.hidden = !v; b.setAttribute('aria-expanded', v); if (!v && editando) {editando = ''; pinta()}};
function pinta() {
  const c = $('cuenta'); if (!c) return;
  c.hidden = !cfg; if (!cfg) return;
  const err = aviso ? `<p class="err" role="alert">${esc(aviso)}</p>` : '';
  if (!entrado) {c.innerHTML = '<p>Comprobando tu sesión...</p>'; return}
  if (!yo) {
    c.innerHTML = `<form id="f-entra"><h2>Entra en tu partida</h2><p>Así se guarda en todos tus dispositivos y ves cómo va tu compañero.</p><label class="campo" for="co">Correo</label><div class="fila"><input id="co" name="u" type="email" autocomplete="username" required></div><label class="campo" for="cl">Contraseña</label><div class="fila"><input id="cl" name="p" type="password" autocomplete="current-password" required><button class="bt">Entrar</button></div><button class="olvido" type="button" data-cu="olvido">He olvidado la contraseña</button>${err}</form>`;
  } else if (fallo) c.innerHTML = `<p class="err" role="alert">${esc(fallo)}</p><button class="bt" data-cu="salir">Salir</button>`;
  else if (!datos) c.innerHTML = '<p>Cargando las dos partidas...</p>';
  else if (!nombres[yo]?.nombre || editando === 'nombre') c.innerHTML = `<form id="f-nombre"><h2>¿Cómo te llamas aquí?</h2><p>Es el nombre que verá tu compañero. Un apodo vale.</p><label class="campo" for="ap">Apodo</label><div class="fila"><input id="ap" name="n" maxlength="24" autocomplete="off" required value="${esc(nombres[yo]?.nombre || '')}"><button class="bt">Guardar</button></div>${err}</form>`;
  else if (editando === 'clave') c.innerHTML = `<form id="f-clave"><h2>Cambiar mi contraseña</h2><input class="oculto" type="text" autocomplete="username" value="${esc(auth.currentUser?.email || '')}" tabindex="-1" aria-hidden="true" readonly><label class="campo" for="c1">La de ahora</label><div class="fila"><input id="c1" name="a" type="password" autocomplete="current-password" required></div><label class="campo" for="c2">La nueva, de 12 caracteres o más</label><div class="fila"><input id="c2" name="b" type="password" minlength="12" autocomplete="new-password" required><button class="bt">Cambiar</button><button class="bt" type="button" data-cu="nada">Cancelar</button></div>${err}</form>`;
  else c.innerHTML = `<p class="soy">Has entrado como <b>${esc(nombres[yo].nombre)}</b>${conectado === false ? '. <span class="sin">Sin conexión: lo que marques se guarda aquí y se envía al volver.</span>' : ''}</p><div class="fila"><button class="bt" data-cu="nombre">Cambiar apodo</button><button class="bt" data-cu="clave">Cambiar contraseña</button><button class="bt" data-cu="salir">Salir</button></div>${err}`;
  // Lo que ya funciona va en el menú del apodo, en la barra fija; arriba de la página solo lo que pide algo
  const abajo = yo && !fallo && datos && nombres[yo]?.nombre; c.classList.toggle('quieta', !!abajo && !editando);
  (abajo ? $('cuenta-menu') : $('cuenta-arriba')).append(c);
  const b = $('yo'); b.hidden = !abajo; if (!abajo) menu(false);
  else {b.innerHTML = `<span>${esc(nombres[yo].nombre)}</span>`; b.classList.toggle('corte', conectado === false); b.setAttribute('aria-label', 'Tu cuenta: ' + nombres[yo].nombre + (conectado === false ? ', sin conexión' : ''))}
}

// Traer casillas de la guía anterior: #traer=a,b,c. La lista va detrás de la almohadilla, así que no llega a ningún servidor
const INICIO = location.hash, traer = () => {const m = INICIO.match(/^#traer=([\w,-]+)$/); return m ? [...new Set(m[1].split(','))].filter(k => window.CASILLAS.has(k)) : []};
function ofrece() {
  const d = $('traer'), l = d ? traer() : []; if (hecho || !d || !l.length || ajena()) return;
  const nuevas = yo && datos ? l.filter(k => !datos[yo]?.checks?.[k]?.done) : l;
  const fin = () => {hecho = true; if (location.hash.startsWith('#traer')) history.replaceState(history.state, '', location.pathname + location.search); d.close()};
  d.innerHTML = !yo ? `<h2>Tu progreso está listo para pasar</h2><p>Entra primero con tu jugador y te pregunto si quieres traer las ${l.length} casillas.</p><div class="fila"><button class="bt" autofocus data-t="cierra">Vale</button></div>`
    : nuevas.length ? `<h2>¿Traer tu progreso?</h2><p>Hay ${nuevas.length} casillas marcadas en la guía anterior que aquí no lo están. Se marcan en la partida de ${esc(nombres[yo]?.nombre || num(yo))}. No se desmarca nada.</p><div class="fila"><button class="bt" autofocus data-t="si">Traerlas</button><button class="bt" data-t="no">Ahora no</button></div>`
    : '<h2>Ya lo tienes todo</h2><p>Las casillas de la guía anterior ya están marcadas aquí.</p><div class="fila"><button class="bt" autofocus data-t="no">Vale</button></div>';
  d.onclick = async e => {const t = e.target.dataset?.t; if (!t) return; if (t === 'cierra') return d.close(); if (t === 'no') return fin();
    e.target.disabled = true; try {await Promise.all(nuevas.map(k => set(ref(bd, `guias/${GUIA}/${yo}/checks/${k}`), {done: true, at: Date.now()}))); fin()} catch (x) {d.querySelector('p').textContent = 'No se han podido traer. ' + motivo(x); e.target.disabled = false}};
  if (!d.open) d.showModal();
}

function escucha() {
  let a = null, b = null; const mal = () => {fallo = 'Has entrado, pero la base de datos no deja leer. Falta publicar las reglas en Firebase.'; pinta()};
  const va = () => {if (!a || !b) return; const antes = !!datos; datos = a; nombres = b; avisa(); if (!antes) {pinta(); listo()} if (!antes || !document.activeElement?.closest?.('#cuenta')) pinta(); if (!antes) nombres[yo]?.nombre ? ofrece() : $('cuenta').scrollIntoView({block: 'center'})};
  if (GUIA) onValue(ref(bd, 'guias/' + GUIA), s => {a = s.val() || {}; va()}, mal);
  else {const t = {}; for (const g of IDS) onValue(ref(bd, 'guias/' + g), s => {t[g] = s.val() || {}; if (IDS.every(i => t[i])) {a = {...t}; va()}}, mal)}
  onValue(ref(bd, 'jugadores'), s => {b = s.val() || {}; va()}, mal);
  onValue(ref(bd, '.info/connected'), s => {const v = s.val(); if (v) {conectado = true; pintaSuave()} else if (conectado) setTimeout(() => {if (v === false) {conectado = false; pintaSuave()}}, 3000)});
}
const pintaSuave = () => {if (!document.activeElement?.closest?.('#cuenta form')) pinta()};

if (cfg) {
  const app = initializeApp(cfg); auth = initializeAuth(app, {persistence: [indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence]}); bd = getDatabase(app);
  if (PRUEBA) {connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings: true}); connectDatabaseEmulator(bd, '127.0.0.1', 9000)}
  onAuthStateChanged(auth, u => {
    const j = DE[u?.uid] || null; entrado = true;
    if (u && !j) {aviso = 'Esa cuenta no es de ninguno de los dos jugadores.'; signOut(auth); return pinta()}
    if (yo && j !== yo) return location.reload();
    if (j) {
      // Si en este navegador había casillas del otro jugador, no se mezclan con las de este
      if (GUIA) {const d = mem.lee(DUENO); if (d && d !== j) {mem.pon(CLAVE, null); mem.pon(DUENO, j); return location.reload()}
      mem.pon(DUENO, j)} yo = j; aviso = ''; escucha();
    }
    pinta(); if (!yo && !visto) {visto = true; ofrece()}
  });
}

document.addEventListener('submit', async e => {
  const f = e.target; if (!/^f-(entra|nombre|clave)$/.test(f.id)) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), bo = f.querySelector('.bt'); bo.disabled = true; aviso = '';
  try {
    if (f.id === 'f-entra') await signInWithEmailAndPassword(auth, v.u.trim(), v.p);
    if (f.id === 'f-nombre') {const n = v.n.trim(); if (!n) throw {message: 'escribe un apodo'}; await set(ref(bd, `jugadores/${yo}/nombre`), n); nombres = {...nombres, [yo]: {nombre: n}}; editando = ''; pinta(); menu(false); ofrece()}
    if (f.id === 'f-clave') {await reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, v.a)); await updatePassword(auth.currentUser, v.b); editando = ''; pinta(); menu(false); $('st').textContent = 'Contraseña cambiada'; setTimeout(() => $('st').textContent = '', 4500)}
  } catch (x) {
    aviso = motivo(x); bo.disabled = false; f.querySelector('.err')?.remove(); f.insertAdjacentHTML('beforeend', `<p class="err" role="alert">${esc(aviso)}</p>`); aviso = '';
  }
});
document.addEventListener('keydown', e => {if (e.key === 'Escape' && !$('cuenta-menu').hidden) {menu(false); $('yo').focus()}});
document.addEventListener('pointerdown', e => {if (!e.target.closest?.('#cuenta-menu,#yo')) menu(false)});
document.addEventListener('click', async e => {
  if (e.target.closest?.('#yo')) return menu($('cuenta-menu').hidden);
  const q = e.target.closest?.('[data-cu]')?.dataset.cu; if (!q) return;
  if (q === 'olvido') {
    const u = $('co').value.trim(), f = $('f-entra'); f.querySelector('.err')?.remove(); let t = 'Escribe arriba tu correo y vuelve a pulsar.';
    if (u) try {await sendPasswordResetEmail(auth, u); t = 'Si ese correo es de uno de los dos jugadores, te llegará un mensaje para poner otra contraseña. Mira también en spam.'} catch (x) {t = motivo(x)}
    f.insertAdjacentHTML('beforeend', `<p class="err" role="alert">${esc(t)}</p>`);
  } else if (q === 'salir') {
    let p = 0; for (const k of CLAVES) try {p += Object.keys(JSON.parse(mem.lee(k))?.pend || {}).length} catch {}
    if (p && e.target.dataset.seguro !== '1') {e.target.dataset.seguro = '1'; e.target.textContent = `Hay ${p} sin enviar. ¿Salir igual?`; return}
    CLAVES.forEach(k => mem.pon(k, null)); await signOut(auth); if (!GUIA) location.reload();
  } else {editando = q === 'nada' ? '' : q; pinta(); $('cuenta').scrollIntoView({block: 'nearest'}); $('cuenta').querySelector('input:not(.oculto)')?.focus({preventScroll: true})}
});
pinta();

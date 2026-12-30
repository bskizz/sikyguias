// de = para quién es: 'dual', 'jugador1' o 'jugador2'. En las de uno solo, el otro entra y mira, pero no marca
// Genera sitio/comun/juegos.js: la lista de juegos y qué casillas y trofeos cuenta cada uno. Se ejecuta desde crea.sh
import fs from 'fs';import vm from 'vm';
const S='/home/user/guias/sitio/',lee=(d,x)=>{const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(S+d+'/datos.js','utf8')+';'+x,c);return c.r};
const base=e=>e.flatMap(x=>x.s.filter(s=>!s.op).flatMap(s=>s.c.map(c=>c[0])));
const bb=lee('bloodborne','r={e:ETAPAS,t:Object.keys(NT),i:{...Object.fromEntries(Object.entries(IMP).map(([k,v])=>["t-"+k,v])),...IMA}}'),ni=lee('nioh-3','r={e:ETAPAS,t:TROFEOS}'),dd=lee('dragons-dogma-2','r={e:ETAPAS,t:TROFEOS,o:ORDEN}'),caso=k=>base(dd.o[k].map(i=>dd.e.find(e=>e.id===i)));
// Qué demuestra cada trofeo de Nioh 3 y DD2: su paso, «k» o «p», «d» y lo de los trofeos anteriores. Que haya saltado OTRO trofeo no se da nunca por hecho
const vinc=({e,t})=>{const P=Object.fromEntries(e.flatMap(x=>x.s).map(s=>[s.id,s])),todas=new Set(Object.values(P).flatMap(s=>s.c.map(c=>c[0]))),fin=s=>s.tr&&s.c.at(-1)[0],finales=new Set(Object.values(P).map(fin)),abre=x=>P[x]?P[x].c.map(c=>c[0]):todas.has(x)?[x]:(()=>{throw Error('no existe '+x)})();
 const de=(T,v=[])=>{if(v.includes(T.s))throw Error('vuelta en '+T.s);return [T.s,...(T.k||[]),...(T.p||[]),...(T.d||[])].flatMap(abre).filter(x=>!T.no?.includes(x)).concat((T.tras||[]).flatMap(s=>de(t.find(z=>z.s===s),[...v,T.s])))};
 return Object.fromEntries(t.map(T=>[T.s,[...new Set(de(T))].filter(x=>x===fin(P[T.s])||!finales.has(x))]))};
const J=[{id:'bloodborne',de:'dual',ruta:'bloodborne/',clave:'bloodborne-platino',n:'Bloodborne',sub:'El platino, en una sola partida',img:'bloodborne/img/hero.webp',alt:'Yharnam de noche, bajo la luna',k:base(bb.e),t:bb.t.map(k=>'t-'+k),i:bb.i},
{id:'nioh-3-insurreccion',de:'jugador1',ruta:'nioh-3/',clave:'nioh3-insurreccion',n:'Nioh 3',sub:'Insurrección sangrienta, el segundo DLC',img:'nioh-3/img/portada.webp',alt:'Un arco torii bajo un cielo rojo',k:base(ni.e),t:ni.t.map(t=>t.s),i:vinc(ni)},
{id:'dd2-dark-arisen',de:'jugador1',ruta:'dragons-dogma-2/',clave:'dd2-dark-arisen',n:'Dragon’s Dogma 2',sub:'Dark Arisen, el DLC de Norgan',img:'dragons-dogma-2/img/portada.webp',alt:'Tres viajeros ante unas montañas nevadas',k:caso('normal'),t:dd.t.map(t=>t.s),i:vinc(dd),alt2:{'mc-ng':caso('ng'),'mc-rojo':caso('rojo')}}];
for(const j of J){const T=new Set([...j.k,...(j.alt2?Object.values(j.alt2).flat():[]),...bb.e.flatMap(x=>x.s.flatMap(s=>s.c.map(c=>c[0])))]);if(j.id==='bloodborne')for(const x of Object.values(j.i).flat())if(!T.has(x))throw Error('no existe '+x);const s=new Set(j.k);if(s.size!==j.k.length)throw Error('casillas repetidas en '+j.id)}
fs.writeFileSync(S+'comun/juegos.js','// Generado por obra/juegos.mjs: no editar a mano\nwindow.JUEGOS='+JSON.stringify(J)+';\n');console.log(J.map(j=>`${j.id} ${j.k.length}/${j.t.length}`).join(' · '));

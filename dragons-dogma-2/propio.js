// Lo particular de esta guía: el caso de la partida (que recoloca las etapas), los mapas, las builds, los peones y lo que trae el DLC
const PROPIO=(()=>{
ETAPAS.forEach(e=>e.img='e-'+e.id);
let A,vista={},tab='h';const CN=document.documentElement.dataset.clave+'-nombre',$=i=>document.getElementById(i),esc=s=>A.esc(s),avisa=t=>A.avisa(t),foto=(...x)=>A.foto(...x),ftd=i=>FOTO[i]&&[FOTO[i][0],FOTO[i][1]];
// El caso también es una casilla: mc-rojo o mc-ng. Sin ninguna, mundo normal
const casoDe=c=>['rojo','ng'].find(k=>c['mc-'+k])||'normal';
const url=id=>PIN[id]?(([c,i,x,y])=>`https://allthings.how/dragons-dogma-2/map/#m=world&f=${c==='portcrystals'?'campsites':'portcrystals'}&v=${x},${y},5&p=${c}:${i}`)(PIN[id]):`https://mapmaster.io/games/dragon-s-dogma-2/maps/world?locationId=${id}`;
const tx=s=>s.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g,(_,a,b)=>`<span class="ap" tabindex="0" data-ap="${b.replace(/"/g,'&quot;')}">${a}</span>`).replace(/\[\[(\w+)\|(.+?)\]\]/g,(_,id,t)=>`<a href="${url(id)}" target="_blank" rel="noopener">${t}</a>`);
// ---- Piezas y builds
const VOC={due:'Duelista místico',hec:'Hechicero',mag:'Mago',arm:'Arquero mágico',lad:'Ladrón',gue:'Guerrero',luc:'Luchador',arq:'Arquero',ada:'Adalid',ilu:'Ilusionista'},vk=n=>Object.keys(VOC).find(k=>VOC[k]===n);
const TIPO={h:'Habilidad',hm:'Habilidad maestra',ho:'Habilidad de obelisco',hr:'Efecto de arma de reliquia',an:'Anillo',ar:'Arma',pr:'Armadura',pa:'Efecto de armadura',au:'Aumento'};
const img=(id,g)=>IMGS[id]?`<span class="ic ${g||''}"><img src="img/${IMGS[id]}" alt="" loading="lazy"></span>`:`<span class="ic no ${g||''}">sin foto</span>`,icp=(id,g)=>img(PIEZAS[id][2]==='au'&&!IMGS[id]?'v-'+PIEZAS[id][7].slice(2):id,g);
const mira=()=>document.body.classList.contains('mira');
const pza=(id,z)=>{const m=z==='mia',ya=!m&&tengo(id),n=PIEZAS[id][0],ic=icp(id);return `<span class="pi${m?' de':ya?' ya':''}" data-p="${id}" data-en="${z}"${/^(mia|cat)$/.test(z)&&!mira()?' draggable="true"':''}>${mira()?`<span class="ico">${ic}</span>`:`<button class="ico" data-ic="${id}" id="i-${z}-${id}" aria-label="${m?'Quitar':ya?'Ya en tu build:':'Añadir'} ${esc(n)}">${ic}</button>`}<button class="nm" data-pz="${id}" data-z="${z}" id="p-${z}-${id}" aria-expanded="${vista[z]===id}">${n}${PIEZAS[id][1]?`<small>${PIEZAS[id][1]}</small>`:''}</button></span>`};
const ficha=(id,z)=>{const p=PIEZAS[id];return `<div class="ft">${icp(id,'g')}<div><h4>${p[0]}</h4><span class="nota">${TIPO[p[2]]}${VOC[p[7]]?' de '+VOC[p[7]]:''}${p[1]?' · '+p[1]:''}</span><dl><dt>Qué hace</dt><dd>${p[3]}</dd><dt>Encaja con</dt><dd>${p[4]}</dd><dt>Pega</dt><dd>${p[5]}</dd><dt>Dónde sale</dt><dd>${p[6]}</dd></dl></div></div>`};
const uni=l=>[...new Set(l)];
const grupo=(t,l,z)=>l.length?`<h4>${t}</h4><div class="pz">${uni(l).map(i=>pza(i,z)).join('')}</div>${l.length>uni(l).length?'<p class="nota">Dos iguales.</p>':''}${l.includes(vista[z])?ficha(vista[z],z):''}`:'';
const esE=i=>/^(hr|pa)$/.test(PIEZAS[i][2]);
const build=b=>{const k=vk(b.v),z='b-'+b.id,sk=b.s.filter(i=>!esE(i)),ef=[...b.s,...b.e].filter(esE),eq=b.e.filter(i=>!esE(i));return `<article class="bu" id="${z}"><div class="bh">${img('v-'+k,'')}<div><h3>${b.n}</h3><small>${b.v} · Mejor para: ${b.t}</small></div></div><div class="bb"><p>${b.c}</p><div class="pm"><p><b>A favor.</b> ${b.up}</p><p><b>En contra.</b> ${b.dn}</p></div>${grupo('Habilidades',sk,z)}${grupo('Efectos de reliquia que buscar',ef,z)}${grupo('Armas y armadura',eq,z)}${grupo('Anillos',b.r,z)}${grupo('Aumentos',b.a,z)}<h4>Cómo se juega</h4><p>${tx(b.como)}</p><p><b>Peones.</b> ${b.pe}</p><p class="nota">${b.ok} Fuente: <a href="${b.f[1]}" target="_blank" rel="noopener">${b.f[0]}</a>.</p><div class="acb"><button class="bt" data-base="${b.id}">Usar como base de mi build</button></div></div></article>`};
const pBuilds=()=>$('bui').innerHTML=BUILDS.map(build).join('');
// «Mi build» se guarda como casillas de la partida: mv- la vocación y mb- cada pieza. El nombre se queda en este navegador
let nombre='';try{nombre=localStorage.getItem(CN)||''}catch{}
const M=()=>{const c=A.ch();return {n:nombre,v:VOC[Object.keys(VOC).find(k=>c['mv-'+k])]||'Duelista místico',l:Object.keys(PIEZAS).filter(i=>c['mb-'+i])}},tengo=id=>!!A.ch()['mb-'+id];
const pone=(v,l)=>{for(const k in VOC)A.pon('mv-'+k,VOC[k]===v);for(const i in PIEZAS)A.pon('mb-'+i,l.includes(i));A.envia()},llama=n=>{nombre=n;try{localStorage.setItem(CN,n)}catch{}};
const CLA=[['h','Habilidades',['h','hm','ho'],6],['e','Efectos de reliquia',['hr','pa'],8],['q','Armas y armadura',['ar','pr'],5],['a','Anillos',['an'],2],['u','Aumentos',['au'],7]],cla=id=>CLA.find(c=>c[2].includes(PIEZAS[id][2]));
const pegas=()=>{const m=M(),l=m.l,o=[],k=vk(m.v),A=k==='ada';for(const c of CLA){const n=l.filter(i=>cla(i)===c).length;if(n>c[3])o.push(`Llevas ${n} en ${c[1].toLowerCase()} y caben ${c[3]}.`)}
 const suya=i=>PIEZAS[i][7]===k||(['hfrigor','spellhold'].includes(i)&&k==='mag');
 if(A&&l.some(i=>/^h[mo]$/.test(PIEZAS[i][2])))o.push('El Adalid no puede usar habilidades maestras.');
 const aj=l.filter(i=>/^(h|hm|ho|hr|ar)$/.test(PIEZAS[i][2])&&!A&&!suya(i));if(aj.length)o.push('De otra vocación, no te dejará equiparlo: '+aj.map(i=>PIEZAS[i][0]).join(', ')+'.');
 if(l.includes('inversion')&&!l.includes('vim'))o.push('El Anillo de inversión sin Gigantus\'s Vim te deja con la mitad de aguante.');
 if(l.includes('vim')&&/^(hec|mag|arm)$/.test(k))o.push('Gigantus\'s Vim baja el daño mágico: mal negocio en esta vocación.');
 if(l.filter(i=>PIEZAS[i][2]==='au').length===7)o.push('El séptimo aumento pide el Augmentum Scriptura que vende Dwayne.');return o};
function pMia(){const m=M(),ps=pegas(),c=CLA.find(x=>x[0]===tab),k=vk(m.v),l=Object.keys(PIEZAS).filter(i=>cla(i)===c&&(!/^(h|hm|ho|hr|ar)$/.test(PIEZAS[i][2])||k==='ada'||PIEZAS[i][7]===k||(['hfrigor','spellhold'].includes(i)&&k==='mag')));
 $('mb').innerHTML=`<div class="mb"><div class="fil"><label>Nombre<input id="mn" maxlength="40" value="${esc(m.n)}" placeholder="Mi build"></label><label>Vocación<select id="mvo">${Object.values(VOC).map(v=>`<option ${v===m.v?'selected':''}>${v}</option>`).join('')}</select></label><button class="bt" data-lim="1">Vaciar</button></div><div class="dos"><div class="mio">${CLA.map(c=>{const p=m.l.filter(i=>cla(i)===c);return `<div class="gr" data-g="${c[0]}"><h4>${c[1]}, ${p.length} de ${c[3]}</h4><div class="pz">${p.map(i=>pza(i,'mia')).join('')||(mira()?'<span class="hue">Hueco libre</span>':`<button class="hue" data-tab="${c[0]}">Hueco libre</button>`)}</div></div>`}).join('')}${m.l.includes(vista.mia)?ficha(vista.mia,'mia'):''}${ps.map(p=>`<div class="alto">${p}</div>`).join('')}</div><div class="cat"><p class="nota gesto"><span class="raton">Pincha en el icono, o arrastra la pieza a tu build, para ponerla. Clic derecho para quitarla. Pincha en el nombre para ver qué hace.</span><span class="dedo">Toca el icono de una pieza para ponerla y, en tu build, para quitarla. Toca el nombre para ver qué hace.</span></p><div class="tabs" role="group" aria-label="Catálogo">${CLA.map(x=>`<button class="bt" data-tab="${x[0]}" id="t-${x[0]}" aria-pressed="${x===c}">${x[1]}</button>`).join('')}</div><div class="pz">${l.map(i=>pza(i,'cat')).join('')||'<p class="nota">Todavía no hay fichas de esta vocación.</p>'}</div>${l.includes(vista.cat)?ficha(vista.cat,'cat'):''}</div></div></div>`}
// Poner y quitar piezas: clic en el icono, arrastrar y clic derecho
const quieto=(id,f)=>{const n0=$(id),y=n0?.getBoundingClientRect().top;f();const n=$(id);if(n&&n0){n.focus({preventScroll:true});scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'})}};
const mete=id=>{if(mira())return;const c=cla(id),n=PIEZAS[id][0];if(tengo(id))return avisa(n+' ya está en tu build');if(M().l.filter(i=>cla(i)===c).length>=c[3])return avisa(`No cabe: ya llevas ${c[3]} en ${c[1].toLowerCase()}. Primero quita algo.`);A.pon('mb-'+id,true);A.envia();avisa(n+' añadido a tu build')};
const saca=id=>{if(mira()||!tengo(id))return;A.pon('mb-'+id,false);if(vista.mia===id)vista.mia=null;A.envia();avisa(PIEZAS[id][0]+' quitado de tu build')};
const todo=()=>{pMia();pBuilds()};
const refresca=z=>{if(z==='mia'||z==='cat')pMia();else{const b=BUILDS.find(b=>'b-'+b.id===z);$(z).outerHTML=build(b)}};
return {fin:'Dark Arisen, completado',tx,url,foto:s=>ftd(s.id),etapas:c=>ORDEN[casoDe(c)].map(i=>ETAPAS.find(e=>e.id===i)),
 casos:c=>{const caso=casoDe(c);return `<div class="casos"><div role="group" aria-label="Cómo está tu partida">${CASOS.map(r=>`<button class="bt" data-r="${r.id}" id="r-${r.id}" aria-pressed="${caso===r.id}">${r.b}</button>`).join('')}</div>${CASOS.filter(r=>r.id===caso).map(r=>`<div id="rx"><b>${r.h}</b><p>${r.p}</p></div>`).join('')}</div>`},
 llega:()=>{pMia();pBuilds()},
 inicia:a=>{A=a;
$('nov').innerHTML=NOVEDADES.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
$('gal').innerHTML=['g1','g2','g3','g4'].map(i=>`<figure>${foto(i,ftd(i))}<figcaption>${FOTO[i][1]}</figcaption></figure>`).join('');
$('obe').innerHTML=OBELISCOS.map(o=>`<li>${img('v-'+o[0])}<div><b>${o[1]}</b><small>${o[2]} · ${o[3]}</small><small>${o[4]}</small><a href="${url('o'+o[0])}" target="_blank" rel="noopener">Ver en el mapa</a></div></li>`).join('');
$('peo').innerHTML=PEONES.map(p=>`<div><div class="bh">${img('v-'+p.i)}<div><h3>${p.n}</h3><small>Personalidad: <span class="ap" tabindex="0" data-ap="${p.k}">${p.en}</span></small></div></div><p>${p.q}</p><p><b>Dale:</b> ${p.s}. <b>Aumento:</b> ${PIEZAS[p.a][0]}.</p><p class="nota">${tx(p.o)}</p></div>`).join('')+`<div><h3>Dos trucos</h3><p><b>Revivir más rápido.</b> Ring of Master para ti y Ring of Myrmidon para tu peón. Van en pareja: por separado no hacen nada.</p><p><b>Más aumentos.</b> El Augmentum Scriptura, que vende Dwayne por 20 Ducados de Norgan, da un séptimo hueco a los dos.</p></div>`;
pBuilds();pMia();
let dedo=false,lleva=null;
document.addEventListener('pointerdown',ev=>{dedo=ev.pointerType==='touch'},true);
document.addEventListener('contextmenu',ev=>{const b=ev.target.closest('.pi');if(!b||mira())return;ev.preventDefault();const {p,en}=b.dataset;if(!dedo&&tengo(p))quieto(`p-${en}-${p}`,()=>{saca(p);todo()})});
const zona=ev=>lleva&&ev.target.closest?.(lleva.z==='cat'?'#mb .mio':'#mb .cat'),limpia=()=>document.querySelectorAll('#mb .aqui,#mb .sobre').forEach(x=>x.classList.remove('aqui','sobre'));
document.addEventListener('dragstart',ev=>{const b=ev.target.closest?.('#mb .pi[draggable]');if(!b)return;lleva={id:b.dataset.p,z:b.dataset.en};ev.dataTransfer.setData('text/plain',PIEZAS[lleva.id][0]);ev.dataTransfer.effectAllowed='move';document.querySelector(lleva.z==='cat'?`#mb .gr[data-g="${cla(lleva.id)[0]}"]`:'#mb .cat').classList.add('aqui')});
document.addEventListener('dragover',ev=>{const n=zona(ev);document.querySelector('#mb .aqui')?.classList.toggle('sobre',!!n);if(n){ev.preventDefault();ev.dataTransfer.dropEffect='move'}});
document.addEventListener('drop',ev=>{if(!zona(ev))return;ev.preventDefault();const {id,z}=lleva;lleva=null;quieto('p-cat-'+id,()=>{z==='cat'?mete(id):saca(id);todo()})});
document.addEventListener('dragend',()=>{lleva=null;limpia()});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-r],[data-pz],[data-ic],[data-base],[data-tab],[data-lim]');if(!b)return;const d=b.dataset;
 if(d.pz){vista[d.z]=vista[d.z]===d.pz?null:d.pz;const y=b.getBoundingClientRect().top,id=b.id;refresca(d.z);const n=$(id);if(n){n.focus({preventScroll:true});scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'})}}
 else if(d.ic)quieto(b.id,()=>{b.parentNode.dataset.en==='mia'?saca(d.ic):mete(d.ic);todo()})
 else if(d.base){const x=BUILDS.find(x=>x.id===d.base);llama(x.n);pone(x.v,[...x.s,...x.e,...x.r,...x.a]);pMia();pBuilds();document.querySelector('#fijo nav a[href="#mia"]').click();avisa('Copiada a «Mi build»')}
 else if(d.tab){const h=b.classList.contains('hue');tab=d.tab;pMia();const n=$('t-'+tab);n.focus({preventScroll:true});if(h&&n.getBoundingClientRect().bottom>innerHeight-120)n.scrollIntoView({block:'center'})}
 else if(d.lim){llama('');pone('Duelista místico',[]);vista.mia=null;pMia();pBuilds()}
 else if(d.r){for(const k of ['rojo','ng'])A.pon('mc-'+k,d.r===k);A.cambia();$('r-'+d.r).focus({preventScroll:true});avisa('Checklist recolocada')}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id==='mn')llama(t.value.trim());else if(t.id==="mvo"){pone(t.value,M().l);pMia();$("mvo").focus({preventScroll:true})}})}}})();

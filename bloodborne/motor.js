{
const $=i=>document.getElementById(i),KEY='bloodborne-platino',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const leer=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
// ch = casillas marcadas · pend = cambios que aún no han llegado a la nube
let {ch={},ab=null,oc=false,pend={},ult=null}=leer(),db=null,as=null,us=null,fotos={};
// Dos jugadores: yo = mi identificador · otros = {id:{ch,f,n}} · vis = de quién se ve la partida (null = la mía) · mapa = casillas que se leen ahora
let yo=null,otros={},vis=null,mapa=null,veto=false;const con=(m,f)=>{const a=mapa;mapa=m;try{return f()}finally{mapa=a}},de2=i=>otros[i]?.n||'Tu compañero',cap=()=>vis?otros[vis].f:fotos;
const abiertos=new Set();
const guardar=()=>{try{localStorage.setItem(KEY,JSON.stringify({ch,ab,oc,pend,ult}))}catch{}};
const tx=s=>s.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g,(_,a,b)=>`<span class="ap" tabindex="0" data-ap="${esc(b)}">${a}</span>`),pl=s=>s.replace(/\{\{([^|}]+)\|[^}]+\}\}/g,'$1').replace(/<[^>]+>/g,'');
const pasos=ETAPAS.flatMap(e=>e.s.map(s=>({...s,e}))),de=id=>pasos.find(s=>s.id===id),cas=s=>s.c.map(c=>c[0]);
const du=Object.fromEntries(pasos.flatMap(s=>cas(s).map(i=>[i,s]))),ac=Object.fromEntries(pasos.flatMap(s=>s.c.map(c=>[c[0],c])));
const ok=i=>!!(mapa||(vis?otros[vis].ch:ch))[i],no=()=>vis?'disabled':'',cta=l=>{const t=l.flatMap(cas);return [t.filter(ok).length,t.length]},hecho=s=>cas(s).every(ok);
// Orden según el punto: primero lo que caduca, luego lo de su etapa en adelante, después lo que quedó atrás y al final cálices y finales
const punto=()=>PUNTOS.reduce((m,p,i)=>p.k&&ok('t-'+p.k)||p.s?.some(ok)?i:m,0);
const orden=()=>{const p=PUNTOS[punto()],x=s=>ETAPAS.indexOf(s.e),d=ETAPAS.findIndex(e=>e.id===p.e),f=ETAPAS.length-2,a=(p.a||['p-seg']).filter(k=>k!=='l-eil'||ok('ins-cuervo')),r=pasos.filter(s=>!a.includes(s.id));return [...a.map(de),...r.filter(s=>x(s)>=d&&x(s)<f),...r.filter(s=>x(s)<d&&x(s)<f),...r.filter(s=>x(s)>=f)]};
const sig=()=>orden().find(s=>!hecho(s)),lleno=e=>e.s.every(hecho),TT=Object.keys(NT);
if(!ab)ab=[sig()?.e.id||'e0'];
const avisa=t=>{$('st').textContent=t;clearTimeout(avisa.t);avisa.t=setTimeout(()=>$('st').textContent='',4500)};
// Hojas: la guía y lo que se ve aparte. Al abrir una, las demás se esconden
const hojas=[...document.querySelectorAll('.hoja')],hoja=()=>hojas.find(h=>!h.hidden),abreHoja=e=>{const h=e?.closest('.hoja')||hojas[0];if(h===hoja())return false;for(const x of hojas)x.hidden=x!==h;$('hero').hidden=$('pg').hidden=h!==hojas[0];return true};
const ve=e=>{const c=abreHoja(e);e?.scrollIntoView({behavior:c?'instant':'smooth'});menu()};
const ir=id=>{const p=de(id);if(p&&(!ab.includes(p.e.id)||oc)){oc=false;if(!ab.includes(p.e.id))ab.push(p.e.id);guardar();pinta()}ve($(id))};
// Saltos con vuelta: el punto de partida se guarda en el historial, así que sirven el botón y el «atrás» del navegador
let para=()=>{};const nv=()=>history.state?.n||0,verVuelta=()=>{$('vu').hidden=!nv()};
const salta=(b,f,h)=>{para();const f0=b.closest('#fijo'),e=f0?document.elementFromPoint(innerWidth/2,innerHeight*.4):b,c=e.closest('[id]')||$('hero'),k=f0||b===c?-1:[...c.querySelectorAll('a,button')].indexOf(b),p={i:c.id,k,t:(k<0?c:b).getBoundingClientRect().top,y:scrollY,oc,hj:hoja().id,m:!!f0};try{history.scrollRestoration='manual';history.replaceState({...history.state,p},'');history.pushState({n:nv()+1,h},'',h?'#'+h:'')}catch{}history.scrollRestoration='manual';f();verVuelta()};
const vuelve=({state:s})=>{para();verVuelta();if(!s?.n)setTimeout(()=>{if(!nv())history.scrollRestoration='auto'},200);const p=s?.p;if(!p){const e=$(s?.h||'');if(e){abreHoja(e);e.scrollIntoView();menu()}else if(!s?.n&&hoja()!==hojas[0]){abreHoja(hojas[0]);scrollTo(0,0);menu()}return}
 abreHoja($(p.hj));menu();
 if(oc!==p.oc){oc=p.oc;guardar();pinta()}const c=$(p.i),e=c&&(p.k<0?c:c.querySelectorAll('a,button')[p.k]||c);if(!e)return scrollTo({top:p.y,behavior:'instant'});
 const pon=()=>scrollBy({top:e.getBoundingClientRect().top-p.t,behavior:'instant'});// Las fotos que aún cargan mueven la página: se corrige durante un segundo, salvo que la persona ya esté moviéndose
 let vivo=true;const de0=document.documentElement.style,fin=para=()=>{vivo=false},gs=['wheel','touchstart','keydown','pointerdown'],t0=performance.now(),bucle=()=>{if(vivo&&e.isConnected&&performance.now()-t0<1000&&(performance.now()-t0<300||Math.abs(scrollY-yo_)<2||Math.abs(e.getBoundingClientRect().top-p.t)<2)){pon();yo_=scrollY;requestAnimationFrame(bucle)}else{gs.forEach(x=>removeEventListener(x,fin));de0.overflowAnchor=''}};de0.overflowAnchor='none';pon();let yo_=scrollY;gs.forEach(x=>addEventListener(x,fin,{passive:true}));requestAnimationFrame(bucle);
 if(p.m)return;e.focus({preventScroll:true});e.classList.add('vuelto');setTimeout(()=>e.classList.remove('vuelto'),1600)};
const barra=([h,t])=>`<span class="ba"><i style="width:${t?h/t*100:0}%"></i></span>`;
const CU={ya:'Hazlo aquí',libre:'Puede esperar'},CAMPOS=[['q','Qué es'],['o','Dónde'],['h','Cómo'],['l','Está hecho cuando'],['f','Si falla']];
const como=([id,t,k])=>{if(!CAMPOS.some(c=>k[c[0]])&&!k.v&&!FI[id])return '';const o=abiertos.has(id),n=k.t?'Si no salta':'Cómo se hace';return `<button class="cb" id="q-${id}" data-q="${id}" aria-expanded="${o}" aria-controls="k-${id}" aria-label="${n}: ${esc(pl(t))}">${k.t?n:'Cómo<span class="lg">&nbsp;se hace</span>'}</button><div class="co" id="k-${id}" ${o?'':'hidden'}>${FI[id]?`<div class="ci">${foto('i-'+id,FI[id])}<small>${FOTO[FI[id]]}</small></div>`:''}${CAMPOS.filter(c=>k[c[0]]).map(([c,l])=>`<div><b>${c==='f'&&k.t?'Prueba esto':l}</b><div>${/^<(ol|ul)/.test(k[c])?tx(k[c]):`<p>${tx(k[c])}</p>`}</div></div>`).join('')}${k.v?`<div><b>Vídeo</b><div><p><a href="https://www.youtube.com/watch?v=${k.v[1]}" target="_blank" rel="noopener">${k.v[0]}</a> (YouTube, en inglés)</p></div></div>`:''}</div>`};
const foto=(id,f)=>`<button class="fo" id="z-${id}" data-fo="${f}" aria-label="Ampliar: ${esc(FOTO[f])}"><img src="img/${f}.webp" alt="${esc(FOTO[f])}" loading="lazy"></button>`;
const icono=id=>ICO[id]?`<img class="ico" src="img/${ICO[id]}.webp" alt="" loading="lazy">`:/^[tw]-/.test(id)?`<img class="ico" src="img/${id}.webp" alt="" loading="lazy">`:'';
// Cómo lleva este paso el otro jugador
const comp=s=>{const l=vis?[['Tú',ch]]:Object.keys(otros).map(i=>[de2(i),otros[i].ch]);return l.map(([n,m])=>{const a=con(m,()=>cta([s]));return `<p class="cmp ${a[0]===a[1]?'y':''}"><b>${esc(n)}:</b> ${a[0]===a[1]?'hecho':a[0]?`${a[0]} de ${a[1]}`:'sin empezar'}</p>`}).join('')};
const paso=s=>{const n=pasos.findIndex(p=>p.id===s.id)+1,h=hecho(s),tr=s.c.filter(c=>c[2].t);return `<article class="paso ${h?'h':''} ${sig()?.id===s.id?'toca':''}" id="${s.id}"><div class="im">${cap()[s.id]?`<img src="/_blob/${esc(cap()[s.id])}" alt="Captura propia de este paso">`:s.foto==='t'?`<span class="esc">${tr.map(c=>`<img src="img/${c[0]}.webp" alt="Escudo del trofeo ${esc(NT[c[2].t])}">`).join('')}</span>`:foto(s.id,s.foto)}</div><label class="cab"><input type="checkbox" id="c-${s.id}" data-c="${s.id}" ${h?'checked':''} ${no()} aria-label="Paso completo: ${esc(pl(s.t))}"><span><small>Paso ${n} de ${pasos.length}</small><h3>${tx(s.t)}</h3></span></label><div class="den"><div class="cua"><b class="${s.w}">${CU[s.w]}</b><span>${s.rx}</span></div>${comp(s)}${s.x?`<p class="sx">${tx(s.x)}</p>`:''}${s.alto?`<div class="alto ${s.r?'r':''}"><b>${s.r?'Para aquí':'Ojo'}</b>${tx(s.alto)}</div>`:''}<div class="su">${s.c.map(c=>`<div class="fi"><label class="ck ${c[2].t?'fin':''}"><input type="checkbox" id="s-${c[0]}" data-s="${c[0]}" ${ok(c[0])?'checked':''} ${no()}>${icono(c[0])}<span>${tx(c[1])}</span></label>${como(c)}</div>`).join('')}</div>${as&&!vis&&!veto?`<label class="cap"><input type="file" accept="image/*" data-f="${s.id}">${fotos[s.id]?'Cambiar mi captura':'Poner mi captura'}</label>`:''}</div></article>`};
// ¿Por dónde iba?: el punto más avanzado de la historia que demuestran los trofeos
function donde(){const n=TT.filter(k=>ok('t-'+k)).length,i=punto(),p=PUNTOS[i],e=ETAPAS.find(x=>x.id===p.e),va=[...(p.a||[]),...(ok('ins-cuervo')?['l-eil']:[])],prev=ETAPAS.slice(0,ETAPAS.indexOf(e)).flatMap(x=>x.s).filter(s=>!hecho(s)&&s.id!=='p-seg'&&!(s.id==='y-eil'&&i>1)&&!va.includes(s.id)),L=(p.l||[]).map(([t,c])=>[t,c.filter(k=>k!=='w-piedad'||ok('ins-cuervo')).map(k=>ac[k])]).filter(x=>x[1].length);
 $('chips').innerHTML=TT.map(k=>`<label class="chip"><input type="checkbox" id="x-${k}" data-s="t-${k}" ${ok('t-'+k)?'checked':''} ${no()}><img src="img/t-${k}.webp" alt=""><span>${NT[k]}</span></label>`).join('');
 $('aqui').innerHTML=n?`<h3>${vis?esc(de2(vis))+' va':'Vas'} por ${p.n}</h3><p><b>Compruébalo en el juego.</b> ${p.v}</p>${L.map(([t,c])=>`<div class="ord"><h4>${t}</h4>${c.map(c=>`<div class="fi"><label class="ck"><input type="checkbox" id="y-${c[0]}" data-s="${c[0]}" ${ok(c[0])?'checked':''} ${no()}><span>${tx(c[1])}</span></label><a class="cb" href="#${du[c[0]].id}" data-ir="${du[c[0]].id}" data-ab="${c[0]}" aria-label="Cómo se hace: ${esc(pl(c[1]))}">Cómo</a></div>`).join('')}</div>`).join('')}${prev.length?`<div class="atr"><h4>Quedó atrás y puede esperar</h4><p>Ningún trofeo demuestra si lo tienes. Nada de esto se pierde: mira tu inventario y márcalo.</p><div>${prev.map(s=>`<a href="#${s.id}" data-ir="${s.id}">${pl(s.t)}, ${(k=>k===1?'falta 1':'faltan '+k)(cas(s).filter(x=>!ok(x)).length)}</a>`).join('')}</div></div>`:'<p>De etapas anteriores no te queda nada pendiente.</p>'}${L.length?'':`<a class="cb" href="#e-${p.e}" data-et="${p.e}">Ir a ${e.n}</a>`}`:vis?`<h3>${esc(de2(vis))} aún no ha marcado trofeos</h3>`:'<h3>Marca tus trofeos y te digo por dónde vas</h3><p>En PS5: selecciona Bloodborne, baja a Trofeos y mira cuáles tienes. Si no tienes ninguno, sigues en Yharnam Central.</p>';
 $('avs').innerHTML=AVISOS.map((q,j)=>{const y=q.ok.some(ok),t=i>=q.d&&(n||!q.d);return `<div class="${q.r?'r':''}"><h3>${q.t}</h3><p>${q.x}</p><details id="av-${j}" ${abiertos.has('av-'+j)?'open':''}><summary class="${y?'y':t?'m':''}">${y?'Resuelto':t?'Compruébalo: puede habérsete pasado':'Todavía estás a tiempo'}</summary><p><b>${tx(q.m)}</b> ${tx(q.f)}</p></details><a href="#${q.go}" data-ir="${q.go}">Ver el paso</a></div>`}).join('')}
const lista=(L,cl)=>`<div class="${cl}">${L.map(([i,en,d])=>`<a href="#${du[i].id}" data-ir="${du[i].id}" data-ab="${i}" class="${ok(i)?'y':''}" title="${esc(en)}"><img src="img/${ICO[i]||i}.webp" alt="" loading="lazy"><span><b>${NOM[i]||(/^w-/.test(i)?pl(ac[i][1]):en)}</b><small>${ok(i)?'La tienes':d}</small></span></a>`).join('')}</div>`;
function cab(){const n=sig(),T=cta(pasos),q=TT.filter(k=>ok('t-'+k)).length;
 if(n){const k=n.c.find(c=>!ok(c[0]));$('next').innerHTML=`<small>${vis?'Lo siguiente de '+esc(de2(vis)):T[0]?'Lo siguiente':'Empieza por aquí'}: ${pl(n.t)}</small><label class="ck"><input type="checkbox" id="nx" data-s="${k[0]}" ${no()}><b>${tx(k[1])}</b></label><a class="cb" href="#${n.id}" data-ir="${n.id}" data-ab="${k[0]}">Cómo se hace</a>`}
 else $('next').innerHTML='<b>Platino conseguido.</b><p>La noche de la cacería ha terminado, buen cazador.</p>';
 document.querySelector('#pg .av').innerHTML=`<b>${T[0]} de ${T[1]} casillas</b>${barra(T)}<em>${q} de ${TT.length} trofeos</em>`;
 $('col').innerHTML=[['Armas',ARMAS,'arm','Para «Esencia de cazador». Ten las 26 a la vez.'],['Herramientas de cazador',HERR,'her','Para «Oficio de cazador». Ninguna se pierde: puedes volver a por cualquiera.'],['Cordones umbilicales',CORD,'her','Para «Inicio de la infancia». Bastan tres de los cuatro.']].map(([t,L,c,x])=>{const h=L.filter(l=>ok(l[0])).length;return `<div class="gr"><h3>${t}</h3><p><b>${h} de ${L.length}</b> · ${x}</p>${barra([h,L.length])}${lista(L,c)}</div>`}).join('');donde();duo()}
// Las dos partidas, arriba y en «Jugando a dos»
function duo(){const L=Object.keys(otros);$('jug').hidden=!L.length;$('jug').innerHTML=`<div class="in">${[null,...L].map(i=>`<button data-j="${i||''}" aria-pressed="${vis===i}">${i?'Partida de '+esc(de2(i)):'Mi partida'}</button>`).join('')}</div>`;$('mv').hidden=!vis;$('mv').innerHTML=vis?`<div class="in"><span>Miras la partida de <b>${esc(de2(vis))}</b></span><button data-j="">Volver a la mía</button></div>`:'';
 $('ver2').innerHTML=L.length?[[null,'Tú',ch],...L.map(i=>[i,de2(i),otros[i].ch])].map(([i,n,m])=>con(m,()=>{const T=cta(pasos),q=TT.filter(k=>ok('t-'+k)).length;return `<div><h3>${esc(n)}</h3><p>${q?(i?'Va':'Vas')+' por '+PUNTOS[punto()].n:'Aún sin trofeos marcados'}</p><p><b>${q} de ${TT.length} trofeos</b> · ${T[0]} de ${T[1]} casillas</p>${barra(T)}${i&&vis!==i?`<p><button class="bt" data-j="${i}">Ver su partida</button></p>`:''}</div>`})).join(''):'<p>Cuando la otra persona marque su primera casilla, su partida aparecerá aquí y arriba del todo.</p>'}
function pinta(){document.body.classList.toggle('mira',!!vis);cab();$('oc').setAttribute('aria-pressed',oc);$('oc').textContent=oc?'Enseñar lo hecho':'Ocultar lo hecho';
 $('ets').innerHTML=ETAPAS.map((e,i)=>{const o=ab.includes(e.id),c=cta(e.s),v=e.s.filter(s=>!oc||!hecho(s)||s.id===ult);return `<div class="et" id="e-${e.id}"><button class="ban" data-e="${e.id}" id="b-${e.id}" aria-expanded="${o}"><img src="img/${e.img}.webp" alt="" ${i>1?'loading="lazy"':''}><span><strong>${e.n}</strong><em>${e.sub}</em><em class="ct"><b>${lleno(e)?'Etapa completa':`${c[0]} de ${c[1]} casillas`}</b><i class="fl"></i></em></span></button>${o?`<div class="cu"><p class="ent">${tx(e.w)}</p>${v.map(paso).join('')||'<p>Todo lo de esta etapa está hecho.</p>'}</div>`:''}</div>`}).join('')}
// Guarda en el navegador al momento y manda a la nube lo pendiente, de una en una
let enviando=false,fallo=false,alta=false;const nube=()=>{$('gd').textContent=veto?'Se guarda solo en este navegador.':fallo?'Marcado aquí, pero sin guardar en la nube. Lo reintento con la siguiente casilla.':!db?'Se guarda en este navegador.':Object.keys(pend).length?'Guardando...':'Guardado. Lo verás igual en el móvil y en el ordenador.'};
async function envia(){nube();if(!db||!yo||veto||enviando)return;enviando=true;try{if(!alta){await db.doc('jugadores/'+yo).set({at:Date.now()});alta=true}for(let k;(k=Object.keys(pend)[0]);){const v=pend[k];await db.doc('jugadores/'+yo+'/checks/'+k).set({done:v,at:Date.now()});if(pend[k]===v)delete pend[k];guardar();fallo=false}}catch(e){if(e?.code==='invalid_argument')veto=true;else{fallo=true;avisa('No se ha podido guardar en la nube. La casilla se queda marcada aquí y lo reintento.')}}enviando=false;nube()}
const pon=(id,v)=>{if(vis||!!ch[id]===v)return;if(v)ch[id]=1;else delete ch[id];pend[id]=v};
const marca=(id,v)=>{pon(id,v);const t=ac[id]?.[2].t;if(v)(t&&IMP[t]||IMA[id]||[]).forEach(x=>pon(x,true))};
// Tras marcar: repinta sin mover lo que está mirando y, si acaba la etapa, lleva a la siguiente
function tras(s,el,antes,mueve){const h=hecho(s),ya=!antes&&h,y=el.getBoundingClientRect().top,id=el.id;if(ya)ult=s.id;const cierra=mueve&&ya&&lleno(s.e);let otra=null;
 if(cierra){ab=ab.filter(x=>x!==s.e.id);otra=sig();if(otra&&!ab.includes(otra.e.id))ab.push(otra.e.id)}
 guardar();pinta();envia();if(ya){const q=sig();avisa('Paso completado.'+(q?' Sigue con: '+pl(q.t):''))}
 if(cierra)$(otra?otra.id:'hero').scrollIntoView({behavior:'smooth'});else{const n=$(id);if(n){n.focus({preventScroll:true});scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'})}}}
const abre=(id,v)=>{abiertos[v?'add':'delete'](id);$('q-'+id)?.setAttribute('aria-expanded',v);if($('k-'+id))$('k-'+id).hidden=!v};
$('fu').innerHTML=FUENTES.map(f=>`<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a><small>${f[2]}</small></li>`).join('');
$('tuyos').open=!TT.some(k=>ok('t-'+k));
pinta();nube();verVuelta();if(nv())history.scrollRestoration='manual';
addEventListener('popstate',vuelve);
if(location.hash){const e=document.getElementById(location.hash.slice(1));if(e&&e.closest('.hoja')!==hojas[0]&&e.closest('.hoja'))abreHoja(e)}
// El menú de arriba señala la sección que se está viendo
const sec=[...document.querySelectorAll('nav a')].map(a=>[a,$(a.hash.slice(1))]);let tic=0,cual;const menu=()=>{tic=0;const l=innerHeight*.35,s=sec.filter(x=>x[1].offsetParent&&(x[1].closest('.hoja')!==hojas[0]||x[1].getBoundingClientRect().top<=l)).pop();if(s===cual)return;cual=s;for(const[a]of sec)a.removeAttribute('aria-current');if(s){s[0].setAttribute('aria-current','true');const c=s[0].parentNode;c.scrollTo({left:s[0].offsetLeft-(c.clientWidth-s[0].offsetWidth)/2,behavior:'instant'})}};
addEventListener('scroll',()=>{if(!tic)tic=requestAnimationFrame(menu)},{passive:true});menu();
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fo],[data-q],[data-ir],[data-e],[data-et],[data-sg],[data-j],[data-vu],nav a,#oc');if(!b)return;const d=b.dataset;
 if(d.vu){if(d.vu==='1')history.back();else{history.replaceState({h:history.state?.h},'');verVuelta()}}
 else if(b.matches('nav a')){ev.preventDefault();const s=$(b.hash.slice(1));if(s)salta(b,()=>ve(s),s.id)}
 else if('j' in d){if(b.closest('#ver2'))salta(b,()=>ve($('donde')),'donde');vis=d.j||null;abiertos.clear();const n=sig();if(n&&!ab.includes(n.e.id))ab.push(n.e.id);pinta();avisa(vis?'Estás mirando la partida de '+de2(vis):'Estás en tu partida')}
 else if(d.fo){$('ver').innerHTML=`<img src="img/${d.fo}.webp" alt=""><p>${FOTO[d.fo]}</p><button class="bt" autofocus>Cerrar</button>`;$('ver').showModal()}
 else if(d.q)abre(d.q,b.getAttribute('aria-expanded')!=='true');
 else if(d.ir){ev.preventDefault();salta(b,()=>{ir(d.ir);if(d.ab&&$('q-'+d.ab)){abre(d.ab,true);$('q-'+d.ab).focus({preventScroll:true})}},d.ir)}
 else if(d.et){ev.preventDefault();salta(b,()=>{if(!ab.includes(d.et)){ab.push(d.et);guardar();pinta()}ve($('e-'+d.et))},'e-'+d.et)}
 else if(d.sg){ev.preventDefault();const n=sig();salta(b,()=>n?ir(n.id):$('hero').scrollIntoView(),n?.id||'hero')}
 else if(b.id==='oc'){oc=!oc;guardar();pinta()}
 else if(d.e){ab=ab.includes(d.e)?ab.filter(x=>x!==d.e):[...ab,d.e];guardar();pinta();$('b-'+d.e).focus({preventScroll:true})}});
document.addEventListener('change',async ev=>{const t=ev.target,d=t.dataset;
 if(d.s){const s=du[d.s],a=hecho(s);marca(d.s,t.checked);tras(s,t,a,t.id.startsWith('s-'))}
 else if(d.c){const s=de(d.c),a=hecho(s);cas(s).forEach(c=>marca(c,t.checked));tras(s,t,a,true)}
 else if(d.f&&t.files[0]){avisa('Subiendo captura...');try{const a=await as.upload(t.files[0]);await db.doc('jugadores/'+yo+'/fotos/'+d.f).set({asset:a.id,at:Date.now()});fotos[d.f]=a.id;pinta();avisa('Captura guardada')}catch(e){avisa('No se ha podido subir: '+(e?.message||'inténtalo de nuevo'))}}});
document.addEventListener('toggle',ev=>{const t=ev.target;if(/^av-/.test(t.id))abiertos[t.open?'add':'delete'](t.id)},true);
$('ver').addEventListener('click',ev=>ev.currentTarget.close());
(async()=>{if(!window.claude?.use)return;[db,as,us]=await Promise.all(['db','assets','user'].map(n=>claude.use(n)));if(!db){as=null;return}
 yo=await us?.id()||null;if(!yo){veto=true;as=null}
 pinta();nube();let primera=true;const lee=s=>{const m={};for(const d of s.docs)if(d.data().done)m[d.id]=1;return m};
 if(yo){const mio='jugadores/'+yo;
  db.collection(mio+'/checks').onSnapshot(s=>{if(s.metadata?.fromCache&&!s.docs.length)return;let c=0;const hay=new Set();for(const d of s.docs){hay.add(d.id);if(d.id in pend)continue;const v=!!d.data().done;if(v!==!!ch[d.id]){c=1;if(v)ch[d.id]=1;else delete ch[d.id]}}
   if(primera){primera=false;$('tuyos').open=!TT.some(k=>ch['t-'+k]);alta=!!s.docs.length;for(const k in ch)if(!hay.has(k))pend[k]=true}
   if(c){const n=con(ch,sig);if(n&&!ab.includes(n.e.id))ab.push(n.e.id);guardar();pinta()}envia()},()=>{});
  db.collection(mio+'/fotos').onSnapshot(s=>{const f={};for(const d of s.docs)f[d.id]=d.data().asset;if(JSON.stringify(f)!==JSON.stringify(fotos)){fotos=f;pinta()}},()=>{})}
 // El otro jugador: solo se lee. Las reglas de la base de datos impiden escribir en lo suyo.
 const vistos=new Set();db.collection('jugadores').onSnapshot(async s=>{const L=s.docs.map(d=>d.id).filter(i=>i!==yo);const ps=await us?.profiles(L)||{};for(const i of L){otros[i]??={ch:{},f:{}};otros[i].n=ps[i]?.name||'';if(vistos.has(i))continue;vistos.add(i);
   db.collection('jugadores/'+i+'/checks').onSnapshot(q=>{otros[i].ch=lee(q);pinta()},()=>{});
   db.collection('jugadores/'+i+'/fotos').onSnapshot(q=>{const f={};for(const d of q.docs)f[d.id]=d.data().asset;otros[i].f=f;pinta()},()=>{})}pinta()},()=>{});})();
}

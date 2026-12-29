// Motor común de las guías de Nioh 3 y Dragon's Dogma 2: checklist, trofeos, colección, comparar, deshacer y flechas de volver.
// Antes se cargan los datos (ETAPAS, TROFEOS, AVISOS, FUENTES, COMO, PAL, ART) y PROPIO, que es lo particular de cada juego.
{
const $=i=>document.getElementById(i),KEY=document.documentElement.dataset.clave,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const leer=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
// ch = casillas marcadas · pend = cambios que aún no han llegado a la nube · hist = últimos cambios, para deshacer
// DE = de quién es la guía, según juegos.js. En las de uno solo no hay comparar, y mira = quien ha entrado es el otro: ve esa partida y no puede cambiarla
const DE=window.JUEGOS?.find(j=>j.clave===KEY)?.de||'dual',dual=DE==='dual';let mira=false,duenno='';
if(!dual){const c=document.querySelector('#fijo a[href="#comparar"]');if(c.classList.contains('sep'))c.nextElementSibling?.classList.add('sep');c.remove();$('comparar').closest('.hoja').remove()}
let {ch={},ab=null,oc=false,op=false,pend={},ult=null,hist=[]}=leer(),db=null,yo=null,us=null,otros={};const abiertos=new Set();
const guardar=()=>{if(!mira)try{localStorage.setItem(KEY,JSON.stringify({ch,ab,oc,op,pend,ult,hist}))}catch{}};
const tx=PROPIO.tx||(s=>s.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g,(_,a,b)=>`<span class="ap" tabindex="0" data-ap="${esc(b)}">${a}</span>`)),pl=PROPIO.pl||(s=>tx(s).replace(/<[^>]+>/g,''));
let etapas,pasos,du,ac;const ordena=()=>{etapas=PROPIO.etapas?PROPIO.etapas(ch):ETAPAS;pasos=etapas.flatMap(e=>e.s.map(s=>({...s,e})));du=Object.fromEntries(pasos.flatMap(s=>s.c.map(c=>[c[0],s])));ac=Object.fromEntries(pasos.flatMap(s=>s.c.map(c=>[c[0],c[1]])))};ordena();
const de=id=>pasos.find(s=>s.id===id),cas=s=>s.c.map(c=>c[0]),hec=(s,id,m=ch)=>!!(m[id]||m[s.id]),ok=(i,m=ch)=>hec(du[i],i,m),cta=(l,m=ch)=>{const t=l.flatMap(s=>cas(s).map(id=>hec(s,id,m)));return [t.filter(Boolean).length,t.length]};
const oblig=()=>pasos.filter(s=>!s.op),sig=()=>oblig().find(s=>!ch[s.id]),lleno=e=>e.s.every(s=>ch[s.id]||s.op),trof=()=>TROFEOS.filter(t=>de(t.s));
if(!ab)ab=[sig()?.e.id||etapas[0].id];
const avisa=t=>{$('st').textContent=t;clearTimeout(avisa.t);avisa.t=setTimeout(()=>$('st').textContent='',4500)};
const rivales=()=>!dual?[]:Object.keys(otros).filter(i=>Object.keys(otros[i].ch).some(k=>du[k]||de(k))),nom=i=>otros[i]?.n||'Tu compañero';
const barra=([h,t])=>`<span class="ba"><i style="width:${t?h/t*100:0}%"></i></span>`;
// Páginas: la guía y lo que se ve aparte. Al abrir una, las demás se esconden
const hojas=[...document.querySelectorAll('.hoja')],hoja=()=>hojas.find(h=>!h.hidden),abreHoja=e=>{const h=e?.closest('.hoja')||hojas[0];if(h===hoja())return false;for(const x of hojas)x.hidden=x!==h;$('hero').hidden=$('pg').hidden=h!==hojas[0];return true};
const ve=e=>{const c=abreHoja(e);e?.scrollIntoView({behavior:c?'instant':'smooth'});menu()};
const ir=id=>{const p=de(id);if(p&&(!ab.includes(p.e.id)||oc||op&&p.op)){oc=false;if(p.op)op=false;if(!ab.includes(p.e.id))ab.push(p.e.id);guardar();pinta()}ve($(id))};
// Volver y avanzar: cada salto se guarda en el historial del navegador, con el sitio exacto donde estaba la persona
let para=()=>{};const nv=()=>history.state?.n||0,verVuelta=()=>{$('atras').disabled=!nv();$('alante').disabled=nv()>=tope};let tope=0;try{tope=history.state?+sessionStorage[KEY+'-tope']||0:0}catch{}
const sitio=b=>{const f0=b.closest('#fijo'),e=f0?document.elementFromPoint(innerWidth/2,innerHeight*.4)||document.body:b,c=e.closest('[id]')||$('hero'),k=f0||b===c?-1:[...c.querySelectorAll('a,button')].indexOf(b);history.replaceState({...history.state,p:{i:c.id,k,t:(k<0?c:b).getBoundingClientRect().top,y:scrollY,oc,op,hj:hoja().id,m:!!f0}},'')};
const salta=(b,f,h)=>{para();try{history.scrollRestoration='manual';sitio(b);tope=nv()+1;sessionStorage[KEY+'-tope']=tope;history.pushState({n:nv()+1,h},'',h?'#'+h:'')}catch{}f();verVuelta()};
const vuelve=({state:s})=>{para();verVuelta();const p=s?.p;if(!p){const e=$(s?.h||'');if(e){abreHoja(e);e.scrollIntoView();menu()}else if(!s?.n&&hoja()!==hojas[0]){abreHoja(hojas[0]);scrollTo(0,0);menu()}return}
 abreHoja($(p.hj));if(oc!==p.oc||op!==p.op){oc=p.oc;op=p.op;guardar();pinta()}menu();
 const c=$(p.i);if(c?.hidden&&/^k-/.test(p.i))abre(p.i.slice(2),true);const e=c&&(p.k<0?c:c.querySelectorAll('a,button')[p.k]||c);if(!e?.getClientRects().length)return scrollTo({top:p.y,behavior:'instant'});
 // Las fotos que aún cargan mueven la página: se corrige durante un segundo, salvo que la persona ya esté moviéndose
 const pon=()=>scrollBy({top:e.getBoundingClientRect().top-p.t,behavior:'instant'}),t0=performance.now(),gs=['wheel','touchstart','keydown','pointerdown'];let vivo=true;const fin=para=()=>{vivo=false},bucle=()=>{if(vivo&&e.isConnected&&performance.now()-t0<1000){pon();requestAnimationFrame(bucle)}else gs.forEach(x=>removeEventListener(x,fin))};pon();gs.forEach(x=>addEventListener(x,fin,{passive:true}));requestAnimationFrame(bucle);
 if(p.m)return;e.focus({preventScroll:true});e.classList.add('vuelto');setTimeout(()=>e.classList.remove('vuelto'),1600)};
const RO=['Sin rodeo','Rodeo pequeño','Rodeo medio','Rodeo grande'],rod=n=>`<span class="rod"><span>${[1,2,3].map(i=>`<i class="${i<=n?'y':''}"></i>`).join('')}</span>${RO[n]}</span>`;
const CU={ya:'Hazlo aquí',libre:'Puede esperar',op:'Opcional'},CAMPOS=[['q','Qué es'],['o','Dónde'],['h','Cómo'],['l','Está hecho cuando'],['f','Si falla']];
const foto=(id,f)=>`<button class="fo" id="z-${id}" data-fo="${id}" aria-label="Ampliar: ${esc(f[1])}"><img src="img/${f[0]}" alt="${esc(f[1])}" loading="lazy"></button>`,fotoDe=PROPIO.foto;
const como=(id,n,t)=>{const k=COMO[id],f=!de(id)&&fotoDe({id});if(!k)return '';const o=abiertos.has(id);return `<button class="cb" id="q-${id}" data-q="${id}" aria-expanded="${o}" aria-controls="k-${id}" aria-label="${n}: ${esc(pl(t))}">${n.replace(' se hace','<span class="lg">&nbsp;se hace</span>')}</button><div class="co" id="k-${id}" ${o?'':'hidden'}>${CAMPOS.filter(c=>k[c[0]]).map(([c,l])=>`<div><b>${c==='f'&&n==='Si no salta'?'Prueba esto':l}</b><div>${/^<(ol|ul)/.test(k[c])?tx(k[c]):`<p>${tx(k[c])}</p>`}</div></div>`).join('')}${f?`<figure class="cf">${foto(id,f)}<figcaption>${f[1]}</figcaption></figure>`:''}</div>`};
const comp=s=>rivales().map(i=>{const a=cta([s],otros[i].ch);return `<p class="cmp ${a[0]===a[1]?'y':''}"><b>${esc(nom(i))}:</b> ${a[0]===a[1]?'hecho':a[0]?`${a[0]} de ${a[1]}`:'sin empezar'}</p>`}).join('');
const paso=(s,e)=>{const n=pasos.findIndex(p=>p.id===s.id)+1,f=s.c.length,F=fotoDe(s),T=s.tr&&TROFEOS.find(t=>t.n===s.tr);return `<article class="paso ${ch[s.id]?'h':''} ${sig()?.id===s.id?'toca':''}" id="${s.id}"><div class="im">${F?foto(s.id,F):ART(s.a,e.z)}</div><label class="cab"><input type="checkbox" id="c-${s.id}" data-c="${s.id}" ${ch[s.id]?'checked':''} aria-label="Paso completo: ${esc(pl(s.t))}"><span><span class="tg">Paso ${n} de ${pasos.length}</span>${T?`<span class="tg t">${T.ic?`<img src="img/${T.ic}" alt="">`:''}Trofeo: ${s.tr}</span>`:''}<h3>${tx(s.t)}</h3></span></label><div class="den"><div class="cua"><b class="${s.w}">${CU[s.w]}</b>${s.ro?rod(s.ro):''}<span>${s.ro?'si lo dejas: ':''}${s.rx}</span></div>${comp(s)}${s.casos?PROPIO.casos(ch):''}${s.x?`<div class="sx"><p>${tx(s.x)}</p></div>`:''}<div class="su">${s.c.map(([id,t],i)=>{const u=s.tr&&i===f-1;return `<div class="fi"><label class="ck ${u?'fin':''}"><input type="checkbox" id="s-${id}" data-s="${id}" ${hec(s,id)?'checked':''}><span>${tx(t)}</span></label>${como(id,u?'Si no salta':'Cómo se hace',t)}</div>`}).join('')}</div>${s.alto?`<div class="alto">${tx(s.alto)}</div>`:''}${s.m?`<div class="ac"><a class="mp" href="${PROPIO.url(s.m[0])}" target="_blank" rel="noopener">Mapa: ${s.m[1]}</a></div>`:''}</div></article>`};
const tambien=i=>rivales().filter(j=>otros[j].ch[i]).map(j=>`<small class="ot">${esc(nom(j))} lo tiene</small>`).join('');
// Trofeos: los que faltan, en el orden de la guía, y los ganados. Las casillas que cuentan para cada uno: las suyas, o las de los pasos que lo preparan
const cuenta=t=>t.k||(t.p||[t.s]).filter(de).flatMap(i=>cas(de(i)));
const COPA=document.querySelector('#fijo nav .copa').outerHTML;
function trofeos(){const L=[...trof()].sort((a,b)=>pasos.findIndex(p=>p.id===a.s)-pasos.findIndex(p=>p.id===b.s)),F=L.filter(t=>!ch[t.s]),G=L.filter(t=>ch[t.s]);
 const ficha=t=>{const s=de(t.s),k=cuenta(t),g=!!ch[t.s],h=g?k.length:k.filter(i=>ok(i)).length,falta=k.find(i=>!ok(i)),v=g||!falta?t.s:du[falta].id,f=fotoDe(s);return `<article class="tc ${g?'ok':''}"><img class="tf0" src="img/${f?f[0]:s.e.img+'.webp'}" alt="" loading="lazy"><div><label class="ck"><input type="checkbox" id="x-${t.s}" data-t="${t.s}" ${g?'checked':''}>${t.ic?`<img src="img/${t.ic}" alt="">`:''}<span><strong>${t.n}</strong>${t.m?`<small>${t.m} · ${t.en}</small>`:''}${tambien(t.s)}</span></label><p>${t.q}.</p><small>${t.cu}${t.ro!=null?` · ${rod(t.ro)}`:''}</small><div class="tp0">${barra([h,k.length])}<div><b>${g?'Conseguido':`${h} de ${k.length} ${t.u||'casillas'}`}</b><a class="cb" href="#${v}" data-ir="${v}" ${falta&&!g?`data-ab="${falta}"`:''} aria-label="Ver el paso de ${esc(t.n)}">Ver paso</a></div></div></div></article>`};
 $('tro').innerHTML=`<p class="tn"><b>${G.length} de ${L.length}</b> ${mira?'conseguidos por '+esc(duenno)+'.':F.length?'conseguidos.':'Los tienes todos.'}</p>${barra([G.length,L.length])}${mira?'':'<p>Marca los que te hayan saltado en PS5. Al marcar uno se marcan también sus pasos en la checklist, y si te equivocas lo arreglas con «Deshacer».</p>'}${F.length?`<h3>${(mira?['Le falta','Le faltan']:['Te falta','Te faltan'])[+(F.length>1)]} ${F.length}</h3><div class="tcs">${F.map(ficha).join('')}</div>`:''}${G.length?`<h3 class="y">${G.length===1?'Ganado':'Ganados'}: ${G.length}</h3><div class="tcs">${G.map(ficha).join('')}</div>`:''}`}
// Colección: las mismas casillas de la checklist, agrupadas
const GRU=typeof COLEC==='undefined'?[]:COLEC.map(([n,p,c,w,x,f,u])=>({n,x,f,u,k:num(p,c,w)})),nomC=(g,i,j)=>{const t=pl(ac[i]);return t.startsWith(g.u)?t:`${g.u} ${j+1}: ${pl(du[i].t).replace(g.u+": ","")}`};
const colec=()=>GRU.map(g=>{const h=g.k.filter(i=>ok(i)).length;return `<div class="gr"><div class="gc">${g.f?`<img src="img/${g.f}.webp" alt="" loading="lazy">`:''}<div><h3>${g.n}</h3><p><b>${h} de ${g.k.length}</b> · ${g.x}</p>${barra([h,g.k.length])}</div></div><div class="its">${g.k.map((i,j)=>`<div class="it ${ok(i)?'y':''}"><label class="ck"><input type="checkbox" id="g-${i}" data-s="${i}" ${ok(i)?'checked':''}><span>${nomC(g,i,j)}${tambien(i)}</span></label><a class="cb" href="#${du[i].id}" data-ir="${du[i].id}" data-ab="${i}" aria-label="Cómo se consigue: ${esc(nomC(g,i,j))}">Cómo</a></div>`).join('')}</div></div>`}).join('');
// Lo que tiene cada uno, lado a lado. cf = qué filas se enseñan
let cf='dif';const FC={dif:x=>x.t[0]||x.t[1],yo:x=>x.t[0],el:x=>x.t[1],todo:()=>true};
function compara(){const j=rivales()[0];if(!j)return '<p class="vac">Aquí veréis los dos progresos lado a lado, con lo que tiene uno y le falta al otro. Aparecerá solo cuando la otra persona marque su primera casilla de este juego.</p>';
 const A=ch,B=otros[j].ch,n=esc(nom(j)),una=(t,p,f,x)=>{const a=f(A),b=f(B);return {n:t,p,ab:x,v:[a,b].map(z=>z?'sí':''),t:[!a&&b,a&&!b]}};
 const G=[['Trofeos',trof().map(t=>una(t.n,t.s,m=>!!m[t.s]))],['Colección',GRU.flatMap(g=>g.k.map((i,k)=>una(nomC(g,i,k),du[i].id,m=>ok(i,m),i)))],['Pasos de la checklist',pasos.map(s=>{const q=[A,B].map(m=>cta([s],m)[0]),c=cas(s);return {n:pl(s.t),p:s.id,v:q.map(x=>x===c.length?'sí':x?`${x} de ${c.length}`:''),t:[c.some(i=>!hec(s,i,A)&&hec(s,i,B)),c.some(i=>hec(s,i,A)&&!hec(s,i,B))]}})]].filter(g=>g[1].length);
 const T=G.flatMap(g=>g[1]),nu=k=>T.filter(FC[k]).length,mar=v=>v==='sí'?'<i class="si" role="img" aria-label="Hecho"></i>':v?`<span>${v}</span>`:'<i class="nop" role="img" aria-label="Falta"></i>',va=G.map(([t,L])=>[t,L.filter(FC[cf])]).filter(g=>g[1].length),r=m=>{const q=cta(oblig(),m);return `${q[0]} de ${q[1]} casillas y ${trof().filter(t=>m[t.s]).length} de ${trof().length} trofeos`};
 return `<p><b>Tú:</b> ${r(A)}. <b>${n}:</b> ${r(B)}.</p><div class="cfs" role="group" aria-label="Qué enseñar">${[['dif','Diferencias'],['yo','Te falta a ti'],['el','Le falta a '+n],['todo','Todo']].map(([k,t])=>`<button class="bt" id="cf-${k}" data-cf="${k}" aria-pressed="${cf===k}">${t} <small>${nu(k)}</small></button>`).join('')}</div>${va.length?va.map(([t,L])=>`<div class="cg"><div class="cr cc"><h3>${t} <small>${L.length}</small></h3><b>Tú</b><b>${n}</b></div>${L.map(x=>`<a class="cr" href="#${x.p}" data-ir="${x.p}" ${x.ab?`data-ab="${x.ab}"`:''}><span class="cn">${x.n}</span>${x.v.map(v=>`<span class="cv">${mar(v)}</span>`).join('')}</a>`).join('')}</div>`).join(''):`<p class="vac">${cf==='yo'?`Tienes todo lo que tiene ${n}.`:cf==='el'?`${n} tiene todo lo que tienes tú.`:'Vais exactamente igual.'}</p>`}`}
function cab(){const n=sig(),L=trof(),q=L.filter(t=>ch[t.s]).length,T=cta(oblig());
 if(q<L.length&&n){const k=n.c.find(c=>!hec(n,c[0]));$('next').innerHTML=`<p>${mira?'Lo siguiente de '+esc(duenno):T[0]?'Lo siguiente':'Empieza por aquí'}: paso ${pasos.findIndex(p=>p.id===n.id)+1} de ${pasos.length}, ${pl(n.t)}</p><label class="ck"><input type="checkbox" id="nx" data-s="${k[0]}"><b>${tx(k[1])}</b></label><a class="cb" style="margin-top:8px" href="#${n.id}" data-ir="${n.id}" data-ab="${k[0]}">Cómo se hace</a>`}
 else $('next').innerHTML=`<b>${PROPIO.fin}</b><p>Todos los trofeos conseguidos. Lo que quede sin marcar es opcional.</p>`;
 document.querySelector('#pg .av').innerHTML=`<b>${T[0]} de ${T[1]} casillas</b>${barra(T)}`;$('tt').innerHTML=`${COPA}<span>${q} de ${L.length} trofeos</span>`;
 const r=rivales()[0];$('pg2').innerHTML=r?`<div class="pad"><div class="in"><a class="av" href="#comparar" data-nv="1"><span>${esc(nom(r))}: ${(z=>`${z[0]} de ${z[1]} casillas`)(cta(oblig(),otros[r].ch))}, ${L.filter(t=>otros[r].ch[t.s]).length} trofeos</span>${barra(cta(oblig(),otros[r].ch))}</a></div></div>`:'';
 trofeos();if($('col'))$('col').innerHTML=colec();if(dual)$('comp').innerHTML=compara()}
function pinta(){cab();$('oc').setAttribute('aria-pressed',oc);$('oc').textContent=oc?'Enseñar lo hecho':'Ocultar lo hecho';$('op').setAttribute('aria-pressed',op);$('op').textContent=op?'Enseñar lo opcional':'Ocultar lo opcional';
 $('ets').innerHTML=etapas.map((e,i)=>{const o=ab.includes(e.id),c=cta(e.s.filter(s=>!s.op)),v=e.s.filter(s=>(!oc||!ch[s.id]||s.id===ult)&&(!op||!s.op));return `<div class="et" id="e-${e.id}" style="--z:${PAL[e.z][0]}"><button class="ban" data-e="${e.id}" id="b-${e.id}" aria-expanded="${o}"><img src="img/${e.img}.webp" alt="" ${i>1?'loading="lazy"':''}><span><strong>${e.n}</strong><em>${e.sub}</em><em><b>${lleno(e)?'Etapa completa':`${c[0]} de ${c[1]} casillas`}</b> · ${o?'plegar':'desplegar'}</em></span></button>${o?`<div class="cu"><p>${e.w}</p>${v.map(s=>paso(s,e)).join('')||'<p>Todo lo de esta etapa está hecho.</p>'}</div>`:''}</div>`}).join('');verHist()}
// Guarda en el navegador al momento y manda a la nube lo pendiente, de una en una
let enviando=false,fallo=false;const nube=()=>{$('gd').textContent=mira?`Solo para mirar: marca ${duenno}.`:fallo?'Marcado aquí, pero sin guardar en la nube. Lo reintento con la siguiente casilla.':!db||!yo?'Se guarda en este navegador.':Object.keys(pend).length?'Guardando...':'Guardado. Lo verás igual en el móvil y en el ordenador.'};
async function envia(){nube();if(!db||!yo||mira||enviando)return;enviando=true;try{for(let k;(k=Object.keys(pend)[0]);){const v=pend[k];await db.doc(`jugadores/${yo}/checks/${k}`).set({done:v,at:Date.now()});if(pend[k]===v)delete pend[k];guardar();fallo=false}}catch{fallo=true;avisa('No se ha podido guardar en la nube. La casilla se queda marcada aquí y lo reintento.')}enviando=false;nube()}
let cam=[];const pon=(id,v)=>{if(mira||!!ch[id]===v)return;cam.push([id,!v]);if(v)ch[id]=1;else delete ch[id];pend[id]=v};
function marcaPaso(s,v){cas(s).forEach(c=>pon(c,v));pon(s.id,v)}
function marcaAccion(s,id,v){const l=cas(s),fin=s.tr&&id===l[l.length-1];if(v&&fin)return marcaPaso(s,true);if(!v&&ch[s.id])l.forEach(x=>pon(x,true));pon(id,v);pon(s.id,l.every(x=>ch[x]))}
function marcaTrofeo(t,v){const s=de(t.s);if(!v)return marcaAccion(s,cas(s).pop(),false);cuenta(t).forEach(i=>marcaAccion(du[i],i,true));marcaPaso(s,true)}
// Deshacer: cada marca es una entrada {n: qué tocó, v: marcar o desmarcar, at, l: [[casilla, cómo estaba]], d: ya deshecha}. Vive en este navegador
const anota=(n,v)=>{if(cam.length)hist=[{n,v,at:Date.now(),l:cam},...hist].slice(0,30);cam=[]};
const hace=t=>{const m=Math.floor((Date.now()-t)/6e4),d=new Date(t);return m<1?'ahora mismo':m<60?`hace ${m} min`:m<720?`hace ${Math.floor(m/60)} h`:d.toLocaleDateString('es',{day:'numeric',month:'short'})+', '+d.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'})},cuantas=e=>e.l.filter(x=>du[x[0]]).length;
const verHist=()=>{const u=hist.find(e=>!e.d);$('deshacer').disabled=mira||!hist.length;$('deshacer').setAttribute('aria-label',u?`Deshacer: ${u.v?'marcar':'desmarcar'} ${u.n}`:'Deshacer');
 $('hist').innerHTML=`<p><b>Últimos cambios</b> en este navegador</p><ol>${hist.slice(0,8).map((e,i)=>`<li class="${e.d?'d':''}"><span><b>${e.v?'Marcado':'Desmarcado'}:</b> ${esc(e.n)}<small>${cuantas(e)>1?`${cuantas(e)} casillas en total, `:''}${hace(e.at)}${e.d?', deshecho':''}</small></span><button class="cb" data-de="${i}">${e.d?'Rehacer':'Deshacer'}</button></li>`).join('')}</ol>`};
const abreHist=v=>{clearTimeout(abreHist.t);if(v)verHist();$('hist').hidden=!v||$('deshacer').disabled;$('deshacer').setAttribute('aria-expanded',!$('hist').hidden)};
function deshaz(e){if(!e||mira)return;const d=!e.d,y=scrollY;for(const[id,a]of e.l)pon(id,d?a:!a);cam=[];e.d=d;guardar();pinta();scrollTo({top:y,behavior:'instant'});envia();avisa(`${d?'Deshecho':'Rehecho'}: ${e.n}.${cuantas(e)>1?` ${cuantas(e)} casillas.`:''}`)}
// Tras marcar: repinta sin mover lo que está mirando y, si acaba la etapa desde la checklist, lleva a la siguiente
function tras(s,el,antes){const ya=!antes&&ch[s.id],y=el.getBoundingClientRect().top,id=el.id;if(ya)ult=s.id;let otra=null;const cierra=/^[sc]-/.test(id)&&ya&&lleno(s.e)&&!s.op;
 if(cierra){ab=ab.filter(x=>x!==s.e.id);otra=etapas.find(e=>!lleno(e));if(otra&&!ab.includes(otra.id))ab.push(otra.id)}
 guardar();pinta();envia();if(ya)avisa(s.tr?'Trofeo conseguido: '+s.tr:'Paso completado: '+pl(s.t));
 if(cierra)$(otra?'e-'+otra.id:'hero').scrollIntoView({behavior:'smooth'});else{const n=$(id);if(n){n.focus({preventScroll:true});if(!id.startsWith('x-'))scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'})}}}
const abre=(id,v)=>{abiertos[v?'add':'delete'](id);$('q-'+id)?.setAttribute('aria-expanded',v);if($('k-'+id))$('k-'+id).hidden=!v};
$('avs').innerHTML=AVISOS.map(a=>`<div class="${a.r?'r':''}"><h3>${a.t}</h3><p>${a.d}</p><a href="#${a.go}" data-ir="${a.go}">Ver el paso</a></div>`).join('');
$('fu').innerHTML=FUENTES.map(f=>`<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a><small>${f[2]}</small></li>`).join('');
// Lo que PROPIO puede usar: ch() casillas, pon() guardar una, y dibujar
const api={$,esc,tx,pl,foto,avisa,ch:()=>ch,pon:(id,v)=>{pon(id,v);cam=[];guardar()},envia,cambia:()=>{ordena();const n=sig();if(n&&!ab.includes(n.e.id))ab.push(n.e.id);guardar();pinta();envia()},ir:e=>ve(e)};
pinta();nube();verVuelta();if(nv())history.scrollRestoration='manual';PROPIO.inicia?.(api);
addEventListener('popstate',vuelve);
if(location.hash&&!location.hash.startsWith('#traer')){const e=$(decodeURIComponent(location.hash.slice(1)));if(e?.closest('.hoja')&&e.closest('.hoja')!==hojas[0])abreHoja(e)}
// El menú de arriba señala la sección que se está viendo
const sec=[...document.querySelectorAll('#fijo nav a')].map(a=>[a,$(a.hash.slice(1))]);let tic=0,cual;function menu(){tic=0;const l=innerHeight*.35,s=sec.filter(x=>x[1].offsetParent&&(x[1].closest('.hoja')!==hojas[0]||x[1].getBoundingClientRect().top<=l)).pop();if(s===cual)return;cual=s;for(const[a]of sec)a.removeAttribute('aria-current');const c=document.querySelector('#fijo nav .in');if(s){s[0].setAttribute('aria-current','true');c.scrollTo({left:s[0].offsetLeft-(c.clientWidth-s[0].offsetWidth)/2,behavior:'instant'})}else c.scrollTo({left:0,behavior:'instant'})}
addEventListener('scroll',()=>{if(!tic)tic=requestAnimationFrame(menu)},{passive:true});menu();
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fo],[data-q],[data-ir],[data-e],[data-sg],[data-vu],[data-cf],[data-nv],#fijo nav a,#oc,#op');if(!b)return;const d=b.dataset;
 if(d.vu){try{sitio(b)}catch{}history.go(+d.vu)}
 else if(b.matches('#fijo nav a,[data-nv]')){ev.preventDefault();const s=$(b.hash.slice(1));if(s)salta(b,()=>ve(s),s.id)}
 else if(d.cf){cf=d.cf;$('comp').innerHTML=compara();$('cf-'+cf).focus({preventScroll:true})}
 else if(d.fo){const f=PROPIO.foto(de(d.fo)||{id:d.fo});$('ver').innerHTML=`<img src="img/${f[0]}" alt=""><p>${f[1]}</p><button class="bt" autofocus>Cerrar</button>`;$('ver').showModal()}
 else if(d.q)abre(d.q,b.getAttribute('aria-expanded')!=='true');
 else if(d.ir){ev.preventDefault();salta(b,()=>{ir(d.ir);if(d.ab&&$('q-'+d.ab)){abre(d.ab,true);$('q-'+d.ab).focus({preventScroll:true})}},d.ir)}
 else if(d.sg){ev.preventDefault();const n=sig();salta(b,()=>n?ir(n.id):$('hero').scrollIntoView(),n?.id||'hero')}
 else if(b.id==='oc'){oc=!oc;guardar();pinta()}else if(b.id==='op'){op=!op;guardar();pinta()}
 else if(d.e){ab=ab.includes(d.e)?ab.filter(x=>x!==d.e):[...ab,d.e];guardar();pinta();$('b-'+d.e).focus({preventScroll:true})}});
document.addEventListener('change',ev=>{const t=ev.target,d=t.dataset;
 if(d.t){const T=TROFEOS.find(x=>x.s===d.t),s=de(d.t),a=ch[s.id];marcaTrofeo(T,t.checked);anota(`trofeo «${T.n}»`,t.checked);tras(s,t,a);avisa(`«${T.n}» ${t.checked?'pasa a los ganados':'vuelve a los que faltan'}.`)}
 else if(d.s){const s=du[d.s],a=ch[s.id],l=cas(s);marcaAccion(s,d.s,t.checked);anota(s.tr&&d.s===l[l.length-1]?`trofeo «${s.tr}»`:pl(ac[d.s]),t.checked);tras(s,t,a)}
 else if(d.c){const s=de(d.c),a=ch[s.id];marcaPaso(s,t.checked);anota(`paso «${pl(s.t)}»`,t.checked);tras(s,t,a)}});
// Con ratón, el historial sale al pasar por encima y el botón deshace lo último. Con el dedo, el botón abre el historial
{const D=$('des');let dedo=false;D.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')abreHist(true)});D.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')abreHist.t=setTimeout(abreHist,250,false)});D.addEventListener('pointerdown',e=>{dedo=e.pointerType!=='mouse'});
 D.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&$('hist').hidden)abreHist(true)});D.addEventListener('focusout',e=>{if(e.relatedTarget&&!D.contains(e.relatedTarget))abreHist(false)});
 D.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='deshacer'){if(dedo)abreHist($('hist').hidden);else deshaz(hist.find(x=>!x.d))}else{const i=b.dataset.de;deshaz(hist[i]);D.querySelector(`[data-de="${i}"]`)?.focus({preventScroll:true})}dedo=false});
 document.addEventListener('pointerdown',e=>{if(!D.contains(e.target))abreHist(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('hist').hidden){abreHist(false);$('deshacer').focus()}})}
$('ver').addEventListener('click',ev=>ev.currentTarget.close());
// La guía es del otro: se enseña su partida, en directo y sin nada que se pueda tocar
async function mirar(){mira=true;pend={};hist=[];ult=null;duenno=(await us.profiles([DE]))[DE]?.name||'el otro jugador';document.body.classList.add('mira');
 $('mv').innerHTML=`<div class="in"><span>Estás viendo la partida de <b>${esc(duenno)}</b>. Aquí solo se mira.</span></div>`;const mb=document.querySelector('#mia h2');if(mb){mb.textContent='Build de '+duenno;mb.nextElementSibling?.matches('p')&&mb.nextElementSibling.remove();document.querySelector('#fijo a[href="#mia"]').textContent='Su build'}$('mv').hidden=false;
 const cierra=()=>{for(const x of document.querySelectorAll('input[type=checkbox],[data-r],#mb input,#mb select'))x.disabled=true};new MutationObserver(cierra).observe(document.body,{childList:true,subtree:true});let veces=0;
 const lee=s=>{ch={};for(const d of s.docs)if(d.data().done)ch[d.id]=1;ordena();if(veces++<2)ab=[sig()?.e.id||etapas[0].id];pinta();nube();PROPIO.llega?.();cierra()};lee({docs:[]});db.collection(`jugadores/${DE}/checks`).onSnapshot(lee)}
(async()=>{if(!window.claude?.use)return;[db,us]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db)return;yo=await us.id();if(!yo)return;
 if(!dual&&yo!==DE)return mirar();
 nube();let primera=true;
 db.collection(`jugadores/${yo}/checks`).onSnapshot(s=>{let c=0;const hay=new Set();for(const d of s.docs){hay.add(d.id);if(d.id in pend)continue;const v=!!d.data().done;if(v!==!!ch[d.id]){c=1;if(v)ch[d.id]=1;else delete ch[d.id]}}
  if(primera){primera=false;for(const k in ch)if(!hay.has(k))pend[k]=true}
  if(c){ordena();const n=sig();if(n&&!ab.includes(n.e.id))ab.push(n.e.id);guardar();pinta();PROPIO.llega?.()}envia()});
 // El otro jugador: solo se lee. Las reglas de la base de datos impiden escribir en lo suyo
 const vistos=new Set();db.collection('jugadores').onSnapshot(async s=>{const L=s.docs.map(d=>d.id).filter(i=>i!==yo),ps=await us.profiles(L);for(const i of L){otros[i]??={ch:{}};otros[i].n=ps[i]?.name||'';if(vistos.has(i))continue;vistos.add(i);
  db.collection(`jugadores/${i}/checks`).onSnapshot(q=>{const m={};for(const d of q.docs)if(d.data().done)m[d.id]=1;otros[i].ch=m;pinta()})}pinta()})})();
}

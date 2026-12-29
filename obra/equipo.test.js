// Páginas de equipo y de jefes. Sin Firebase
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const M={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};let ok=0,ko=0;const t=(n,c)=>{c?ok++:(ko++,console.log('FALLA',n))};
http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u.endsWith('/'))u+='index.html';if(u.endsWith('config.js')){r.end('window.GUIAS_FIREBASE=null');return}fs.readFile(path.join('/home/user/guias/sitio',u),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[u.split('.').pop()]||'text/plain'});r.end(d)})}).listen(0,'127.0.0.1',async function(){
 const U='http://127.0.0.1:'+this.address().port+'/bloodborne/',b=await chromium.launch();
 await Promise.all([1280,700,400].map(async w=>{const c=await b.newContext({viewport:{width:w,height:860}}),g=await c.newPage(),er=[],T=n=>w+' '+n;g.setDefaultTimeout(4000);g.on('pageerror',e=>er.push(String(e)));g.on('response',r=>r.status()>=400&&!/favicon/.test(r.url())&&er.push(r.url()));
  await g.goto(U);const esp=(m=500)=>g.waitForTimeout(m),ev=(f,a)=>g.evaluate(f,a),ls=()=>ev(()=>JSON.parse(localStorage['bloodborne-platino']||'{}').ch||{});
  const fl=async q=>{const r=await g.locator(q).boundingBox();await g.mouse.click(r.x+r.width/2,r.y+r.height/2)},nav=h=>ev(h=>document.querySelector(`#fijo a[href="#${h}"]`).click(),h);
  await ev(()=>{for(const k of ['clerigo','gascoigne','sedienta','hemwick','amelia','paarl'])document.querySelector('#x-'+k).click()});
  // jefes
  await nav('jefes');await esp();t(T('jefes aparte'),await g.isVisible('#jef')&&!(await g.isVisible('#donde')));
  const nom=()=>ev(()=>[...document.querySelectorAll('.jf')].map(x=>x.id.slice(6)));let n=await nom();
  t(T('vencidos escondidos'),!['clerigo','gascoigne','sedienta','hemwick','amelia','paarl'].some(x=>n.includes(x))&&n.includes('rom')&&n.length===39-6);
  t(T('uno abierto'),await g.locator('.jf[open]').count()===1);await g.screenshot({path:`/tmp/e-${w}-jef.png`});
  await g.click('#av-jf-sombra summary').catch(()=>{});await esp(200);if(!(await g.isVisible('#j-sombra-som-1')))await g.click('#av-jf-sombra summary');
  await g.check('#j-sombra-som-1').catch(()=>{});await esp();n=await nom();t(T('al marcar se esconde, con sus sitios'),!n.some(x=>['sombra','z-canon','z-serp'].includes(x))&&(await ls())['som-1']);
  await g.click('#jf-f-si');n=await nom();t(T('superados'),n.length===9&&n.includes('sombra'));await g.click('#av-jf-sombra summary').catch(()=>{});if(!(await g.isVisible('#j-sombra-som-1')))await g.click('#av-jf-sombra summary');t(T('sale marcado'),await g.isChecked('#j-sombra-som-1'));await g.click('#j-sombra-som-1');await esp(200);t(T('se desmarca'),!(await ls())['som-1']);
  await g.click('#jf-f-todo');t(T('todos'),(await nom()).length===39);
  // los de dos sitios piden las dos casillas
  await ev(()=>{document.querySelector('#s-z1-2')?.click()});await g.click('#av-jf-c-gig summary');await g.check('#j-c-gig-z1-2').catch(()=>{});t(T('a medias no cuenta'),!(await ev(()=>document.querySelector('#av-jf-c-gig').classList.contains('y'))));await g.check('#j-c-gig-z3-3');t(T('entero sí'),await ev(()=>document.querySelector('#av-jf-c-gig').classList.contains('y')));
  // de un jefe a su objeto y vuelta
  await ev(()=>document.querySelector('#av-jf-rom').open=true);await esp(200);await g.locator('#av-jf-rom .pz').first().scrollIntoViewIfNeeded();const y0=await ev(()=>scrollY);await g.locator('#av-jf-rom .pz').first().click();await esp(700);
  t(T('va al objeto'),await g.isVisible('#eq-o-pray')&&!(await g.isVisible('#eq-atr')));await fl('#atras');await esp(900);t(T('vuelve al jefe'),await g.isVisible('#av-jf-rom .pz')&&Math.abs(await ev(()=>scrollY)-y0)<6);
  await g.locator('#av-jf-rom .cb').click();await esp(900);t(T('ver paso'),await g.isVisible('#g-rom'));await fl('#atras');await esp(900);t(T('vuelve del paso'),await g.isVisible('#av-jf-rom .cb'));
  // equipo
  await nav('equipo');await esp();for(const s of ['bui','arm','run','gem','rop','obj','atr']){await g.click(`.ind a[href="#eq-${s}"]`);await esp(350);t(T('apartado '+s),await g.isVisible('#eq-'+s)&&await ev(()=>[...document.querySelectorAll('#equ>section')].filter(x=>!x.hidden).length)===1);if(w!==700&&(s==='arm'||s==='bui'))await g.screenshot({path:`/tmp/e-${w}-${s}.png`})}
  await fl('#atras');await esp(500);t(T('atrás cambia de apartado'),await g.isVisible('#eq-obj'));await fl('#alante');await esp(500);t(T('adelante también'),await g.isVisible('#eq-atr'));
  t(T('nivel'),(await g.textContent('#eq-atr .niv')).includes('nivel 91'));await g.fill('#st-5','15');await g.press('#st-5','Tab');await esp(200);t(T('cambia el nivel'),(await g.textContent('#eq-atr .niv')).includes('nivel 100')&&!(await g.textContent('.yah')).includes('Arcano hasta 15'));
  await g.fill('#st-2','999');await g.press('#st-2','Tab');t(T('limita'),await g.inputValue('#st-2')==='99');await g.fill('#st-2','50');await g.press('#st-2','Tab');await g.reload();await esp(600);await nav('equipo');await esp(300);t(T('se recuerda'),await g.inputValue('#st-5')==='15');
  t(T('hueso usable'),(await ev(()=>document.querySelector('#eq-h-hueso .rq').className)).includes('s')&&(await ev(()=>document.querySelector('#eq-h-guantes .rq').textContent)).includes('Arcano 20'));
  await g.click('.ind a[href="#eq-arm"]');await esp(300);await g.click('#eq-solo');t(T('solo lo que tengo, vacío'),await g.locator('#eq-arm .eq').count()===0);await ev(()=>document.querySelector('#g-w-hacha').click());t(T('sale la marcada'),await g.locator('#eq-arm .eq').count()===1);
  await g.click('.ind a[href="#eq-bui"]');await esp(300);await g.locator('.bu .pz[href="#eq-w-rueda"]').first().click();await esp(600);t(T('pieza escondida se enseña'),await g.isVisible('#eq-w-rueda'));
  await g.locator('#eq-w-rueda .cb').click();await esp(900);t(T('cómo se consigue'),await g.isVisible('#k-w-rueda'));
  for(const h of ['equipo','jefes']){await nav(h);await esp(300);t(T('ancho '+h),await ev(()=>document.documentElement.scrollWidth<=innerWidth))}
  t(T('ids únicos'),await ev(()=>{const a=[...document.querySelectorAll('[id]')].map(e=>e.id);return new Set(a).size===a.length}));
  t(T('imágenes'),await ev(async()=>{const s=[...new Set([...document.querySelectorAll('#equ img,#jef img')].map(i=>i.src))];return (await Promise.all(s.map(async u=>(await fetch(u)).ok))).every(Boolean)}));
  t(T('errores'),!er.length||console.log(er));await c.close()}));
 console.log('equipo y jefes:',ok,'bien',ko,'mal');await b.close();process.exit()});

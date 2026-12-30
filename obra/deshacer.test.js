// Deshacer y su historial. Sin Firebase
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const M={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};let ok=0,ko=0;const t=(n,c)=>{c?ok++:(ko++,console.log('FALLA',n))};
http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u.endsWith('/'))u+='index.html';if(u.endsWith('config.js')){r.end('window.GUIAS_FIREBASE=null');return}fs.readFile(path.join('/home/user/guias/sitio',u),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[u.split('.').pop()]||'text/plain'});r.end(d)})}).listen(0,'127.0.0.1',async function(){
 const U='http://127.0.0.1:'+this.address().port+'/bloodborne/',b=await chromium.launch();
 await Promise.all([1920,1280,700,400].map(async w=>{const dedo=w===400,c=await b.newContext({viewport:{width:w,height:860},hasTouch:dedo}),g=await c.newPage(),er=[],T=n=>w+' '+n;g.setDefaultTimeout(4000);g.on('pageerror',e=>er.push(String(e)));await g.goto(U);
  const esp=(m=350)=>g.waitForTimeout(m),ev=(f,a)=>g.evaluate(f,a),ls=()=>ev(()=>Object.keys(JSON.parse(localStorage['bloodborne-platino']||'{}').ch||{}).sort().join()),pul=async q=>{const r=await g.locator(q).first().boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;dedo?await g.touchscreen.tap(x,y):await g.mouse.click(x,y)};
  // el botón de la cuenta también ocupa: se enseña para medir
  const cuenta=()=>ev(()=>{const y=document.querySelector('#yo');y.hidden=false;y.innerHTML='<span>Unapodo</span>'});await cuenta();
  t(T('apagado al empezar'),!(await g.isEnabled('#deshacer')));await ev(()=>{document.querySelector('#x-clerigo').click();document.querySelector('#g-h-hueso').click();document.querySelector('#g-h-rugido').click()});const a=await ls();
  // lo que le pasó: un trofeo marcado sin querer arrastra otras casillas
  await ev(()=>document.querySelector('#fijo a[href="#trofeos"]').click());await esp();await g.locator('#x-oficio').scrollIntoViewIfNeeded();await pul('#x-oficio');await esp();const c2=await ls();t(T('marca de más'),c2.split(',').length===a.split(',').length+1&&await ev(()=>['h-hueso','h-rugido','h-concha','h-campana'].every(i=>document.querySelector('#g-'+i).checked)));
  if(dedo){await pul('#deshacer');await esp();t(T('el dedo abre'),await g.isVisible('#hist')&&await ls()===c2)}else{await g.hover('#deshacer');await esp();t(T('al pasar sale'),await g.isVisible('#hist'))}
  const li=await g.textContent('#hist li:first-child');t(T('dice cuál'),li.includes('Oficio de cazador')&&li.includes('8 casillas')&&li.includes('ahora mismo'));t(T('cabe'),await ev(()=>{const r=document.querySelector('#hist').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth}));await g.screenshot({path:`/tmp/d-${w}.png`});
  await pul(dedo?'#hist li button':'#deshacer');await esp();t(T('deja todo como estaba'),await ls()===a);t(T('lo que ya tenía sigue'),a.includes('h-hueso'));t(T('queda para rehacer'),(await g.textContent('#hist li:first-child button'))==='Rehacer');
  await pul('#hist li button');await esp();t(T('rehace'),await ls()===c2);await pul('#hist li button');await esp();
  // deshacer una más antigua sin tocar las otras
  await pul('#hist li:nth-child(3) button');await esp();const q=await ls();t(T('una suelta'),!q.includes('h-hueso')&&q.includes('h-rugido')&&q.includes('t-clerigo'));await pul('#hist li:nth-child(3) button');await esp();
  if(!dedo){await pul('#deshacer');await esp();t(T('otra vez, la anterior'),!(await ls()).includes('h-rugido'));await g.mouse.move(w/2,800);await esp(500);t(T('se cierra al salir'),!(await g.isVisible('#hist')))}else{await g.touchscreen.tap(200,800);await esp();t(T('se cierra fuera'),!(await g.isVisible('#hist')))}
  // recargar, paso entero y desmarcar
  await g.reload();await esp(500);await cuenta();t(T('se recuerda'),await g.isEnabled('#deshacer')&&await g.locator('#hist li').count()===4);const p=await ls();await ev(()=>document.querySelector('.paso:not(.h) .cab input').click());await esp();t(T('paso entero'),(await ls())!==p&&(await g.textContent('#hist li:first-child')).includes('paso «'));
  await g.focus('#deshacer');await g.keyboard.press('Enter');await esp();t(T('teclado'),await ls()===p);await g.keyboard.press('Escape');t(T('escape'),!(await g.isVisible('#hist')));
  await ev(()=>document.querySelector('#x-clerigo').click());await esp();t(T('desmarcar también'),(await g.textContent('#hist li:first-child')).startsWith('Desmarcado'));await g.focus('#deshacer');await g.keyboard.press('Enter');await esp();t(T('vuelve la marca'),(await ls()).includes('t-clerigo'));
  const s=await ev(()=>(e=>e.scrollWidth-e.clientWidth)(document.querySelector('#fijo nav .in')));if(w>=1280)t(T('menú entero '+s),s<=0);t(T('errores'),!er.length||console.log(er));await c.close()}));
 console.log('deshacer:',ok,'bien',ko,'mal');await b.close();process.exit()});

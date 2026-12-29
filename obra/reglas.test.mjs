import fs from 'fs';
const NS='demo-guias-default-rtdb',D='http://127.0.0.1:9000/',A='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:';let ok=0,ko=0;
const t=(n,c)=>{c?ok++:(ko++,console.log('FALLA',n))};
const J=o=>({method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)});
await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-guias/accounts',{method:'DELETE'});
let r=await fetch(D+'.settings/rules.json?ns='+NS,{method:'PUT',headers:{Authorization:'Bearer owner'},body:fs.readFileSync('/home/user/guias/sitio/reglas.json')});t('reglas válidas',r.ok||console.log(await r.text()));
await fetch(D+'.json?ns='+NS,{method:'DELETE',headers:{Authorization:'Bearer owner'}});
const cfg=fs.readFileSync(new URL('../sitio/comun/config.js',import.meta.url),'utf8'),[A1,A2]=['jugador1','jugador2'].map(j=>cfg.match(new RegExp('(\\w+): "'+j+'"'))[1]);
const alta=async(e,id)=>{await fetch(A.replace('/v1/accounts:','/v1/projects/demo-guias/accounts'),{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer owner'},body:JSON.stringify({localId:id,email:e,password:'clave-de-prueba-1'})});return(await(await fetch(A+'signInWithPassword?key=demo',J({email:e,password:'clave-de-prueba-1',returnSecureToken:true}))).json()).idToken};
const u1=await alta('uno@example.org',A1),u2=await alta('dos@example.org',A2),ex=await alta('jugador1@example.com','jugador1'),ex3=await alta('jugador3@example.com','jugador3'),an=(await(await fetch(A+'signUp?key=demo',J({returnSecureToken:true}))).json()).idToken;t('sesiones',u1&&u2&&ex&&ex3&&an);
const q=async(m,p,tk,b)=>(await fetch(D+p+'.json?ns='+NS+(tk?'&auth='+tk:''),{method:m,body:b===undefined?undefined:JSON.stringify(b)})).status;
const V={done:true,at:1},G='guias/bloodborne/';
t('propio',await q('PUT',G+'jugador1/checks/gem-1',u1,V)===200);t('propio 2',await q('PUT',G+'jugador2/checks/gem-1',u2,V)===200);
for(const [n,tk] of [['nadie',null],['extraño',ex],['jugador3',ex3],['anónimo',an]]){
 for(const p of ['','guias',G,G+'jugador1','jugadores',G+'jugador1/checks/gem-1'])t(n+' no lee /'+p,await q('GET',p,tk)===401);
 for(const p of [G+'jugador1/checks/gem-1',G+'jugador2/checks/x','guias/x/foo/checks/a','guias/x/jugador3/checks/a','jugadores/foo/nombre','jugadores/jugador1/nombre'])for(const m of ['PUT','DELETE'])t(`${n} no ${m} /${p}`,await q(m,p,tk,m==='PUT'?(p.endsWith('nombre')?'x':V):undefined)===401)}
for(const [y,o,tk] of [['jugador1','jugador2',u1],['jugador2','jugador1',u2]]){
 t(y+' lee',await q('GET',G,tk)===200);t(y+' lee nombres',await q('GET','jugadores',tk)===200);t(y+' no lee raíz',await q('GET','',tk)===401);
 t(y+' nombre',await q('PUT',`jugadores/${y}/nombre`,tk,'Ana')===200);t(y+' nombre largo',await q('PUT',`jugadores/${y}/nombre`,tk,'x'.repeat(25))===401);t(y+' nombre ajeno',await q('PUT',`jugadores/${o}/nombre`,tk,'Ana')===401);
 for(const [m,p,b] of [['PUT',G+o+'/checks/gem-1',{done:false,at:2}],['PUT',G+o+'/checks/nueva',V],['DELETE',G+o+'/checks/gem-1'],['DELETE',G+o],['PUT',G+o,null],['DELETE',G],['DELETE','guias'],['DELETE',''],['PATCH',G,{[o+'/checks/gem-1']:{done:false,at:2},[y+'/checks/gem-1']:V}],['PATCH','',{[`guias/bloodborne/${o}/checks/gem-1/done`]:false}]])t(`${y} no ${m} /${p} ajeno`,await q(m,p,tk,b)===401);
 for(const b of [true,{done:'si',at:1},{done:true},{done:true,at:1,x:1},{done:true,at:'a'}])t('mal formado '+JSON.stringify(b),await q('PUT',G+y+'/checks/a',tk,b)===401);
 t('fuera de sitio',await q('PUT',G+y+'/otra',tk,'x')===401);t('casilla larguísima',await q('PUT',G+y+'/checks/'+'a'.repeat(41),tk,V)===401);t('otra guía sí',await q('PUT','guias/nioh/'+y+'/checks/a',tk,V)===200)}
const f=await(await fetch(D+G+'.json?ns='+NS+'&auth='+u1)).json();t('nada cambió',f.jugador1.checks['gem-1'].done&&f.jugador2.checks['gem-1'].done&&Object.keys(f.jugador2.checks).length===1);
console.log('reglas:',ok,'bien',ko,'mal');

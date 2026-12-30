// Lo particular de esta guía: fotos, builds y recuento por zonas
ETAPAS.forEach(e=>e.img='e-'+e.id);
{const U={'m-p4':'estratos','d-todos':'mitos','r-maestro':'maestros','d-flores':'nigitama'};TROFEOS.forEach(t=>t.u=U[t.s])}
COLEC.forEach((c,i)=>c[6]=['Kodama','Chijiko','Sunekosuri','Mito','Maestro'][i]);
const PROPIO={fin:'Nioh 3, al 100 %',foto:s=>s.foto?[s.foto+'.webp',FOTO[s.foto]]:null,
 inicia:({$,tx})=>{
  $('zon').innerHTML='<thead><tr><th>Zona</th><th>Kodama</th><th>Chijiko</th><th>Sunekosuri</th></tr></thead><tbody>'+ZONAS.map(z=>`<tr><th>${z[0]}</th>${z.slice(1).map(v=>`<td class="${v?'':'ce'}">${v}</td>`).join('')}</tr>`).join('')+'</tbody>';
  $('bui').innerHTML=BUILDS.map(b=>`<article><h3>${b.n}</h3><small>${b.t}</small><p>${tx(b.q)}</p>${Array.isArray(b.eq)?`<ul class="pz">${b.eq.map(([i,n,t,d])=>`<li>${i?`<img src="img/${i}.webp" alt="" width="56" height="56" loading="lazy">`:'<i>sin foto</i>'}<div><b>${n}</b><small>${t}</small><p>${tx(d)}</p></div></li>`).join('')}</ul>`:`<p>${b.eq}</p>`}<p><b class="mas">A favor.</b> ${b.mas}</p><p><b class="men">En contra.</b> ${b.menos}</p><p><a href="${b.f[1]}" target="_blank" rel="noopener">Ver en ${b.f[0]}</a></p></article>`).join('')}};

// Vínculo entre trofeos y casillas, común a todas las guías y a la portada.
// Lo que demuestra un trofeo no se guarda como marcado: se calcula. Así, al quitar el trofeo, cada casilla vuelve a como estaba, y lo que cubre otro trofeo marcado sigue hecho.
// i = {trofeo u objeto: [casillas que demuestra]} · m = casillas marcadas a mano
window.VINCULO={
 efe(m,i={}){const r={...m},l=Object.keys(m).filter(k=>i[k]);while(l.length)for(const x of i[l.pop()])if(!r[x]){r[x]=1;if(i[x])l.push(x)}return r},
 quien(id,m,i={}){return Object.keys(i).find(k=>k!==id&&m[k]&&VINCULO.efe({[k]:1},i)[id])},
 // Hasta el 30/12/2026, marcar un trofeo guardaba también sus casillas, todas en la misma ráfaga. Da las que se guardaron así, para que al quitar el trofeo no se queden puestas
 rafaga(docs,i,hasta=1798650000000){const d=docs.filter(x=>x.done&&x.at<hasta).sort((a,b)=>a.at-b.at),f=new Set();d.forEach((x,n)=>{if(!i[x.id])return;for(const p of [-1,1])for(let j=n+p;d[j]&&Math.abs(d[j].at-d[j-p].at)<1500;j+=p)if(i[x.id].includes(d[j].id))f.add(d[j].id)});return [...f]}};

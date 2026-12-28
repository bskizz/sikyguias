# Pone ?v=<huella> a los .js y .css propios de cada index.html, para que el navegador no mezcle archivos viejos y nuevos tras una actualización
import re,hashlib,pathlib,sys
for p in pathlib.Path(sys.argv[1]).rglob('index.html'):
    def f(m):
        a=p.parent/m[2]
        return f'{m[1]}{m[2]}?v={hashlib.sha256(a.read_bytes()).hexdigest()[:8]}"' if a.exists() else m[0]
    s=p.read_text(); n=re.sub(r'((?:src|href)=")([\w./-]+\.(?:js|css))(?:\?v=\w+)?"',f,s)
    if n!=s: p.write_text(n)

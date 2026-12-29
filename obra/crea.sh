set -e; cd /home/user/guias; node obra/juegos.mjs
B="npx --prefix obra esbuild obra/nube.src.js --bundle --minify --format=iife --target=es2021 --legal-comments=eof"
$B --define:PRUEBA=false --outfile=sitio/comun/nube.js 2>&1 | tail -3
rm -rf /tmp/sp && cp -r sitio /tmp/sp && $B --define:PRUEBA=true --outfile=/tmp/sp/comun/nube.js --allow-overwrite 2>&1 | tail -1
echo 'window.GUIAS_FIREBASE={apiKey:"demo",projectId:"demo-guias",authDomain:"demo-guias.firebaseapp.com",databaseURL:"https://demo-guias-default-rtdb.europe-west1.firebasedatabase.app",appId:"1:1:web:1"};' > /tmp/sp/comun/config.js
sed -n '/GUIAS_JUGADORES/,$p' sitio/comun/config.js >> /tmp/sp/comun/config.js

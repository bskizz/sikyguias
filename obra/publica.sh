# Uso: publica.sh "mensaje". Copia sitio/ al repo, lo sube y guarda copia en los archivos del proyecto
set -e; cd /home/user/guias; bash obra/crea.sh >/dev/null; cp obra/*.{js,mjs,py,sh} sitio/obra/; python3 obra/version.py sitio
cp -r sitio/. /home/user/sikyguias/; cd /home/user/sikyguias; git add -A
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JLmuaMizvaaNiypTcEsFRi"; git push -q -u origin main; git log --oneline -1
cp -r /home/user/guias/sitio /home/user/guias/obra/dd2-catalogo /mnt/project-files/guias-web/; cp /home/user/guias/obra/*.{js,sh,py,mjs} /mnt/project-files/guias-web/

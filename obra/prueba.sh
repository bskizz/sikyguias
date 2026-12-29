# Prueba sin Firebase la guía común: bash obra/prueba.sh <anchos…>
cd /home/user/guias; bash obra/crea.sh >/tmp/crea.log 2>&1; python3 obra/version.py /tmp/sp; export NODE_PATH=$(npm root -g); cd obra; timeout 118 node guias.test.js "$@" 2>&1 | tail -30

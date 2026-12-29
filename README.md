# Guías de platino

Guías interactivas con checklist para dos jugadores. Cada uno marca lo suyo y ve lo del otro.

- `bloodborne/`: la guía (`datos.js` contenido, `motor.js` funcionamiento, `estilo.css` aspecto).
- `nioh-3/` y `dragons-dogma-2/`: contenido (`datos.js`, `como.js`) y lo particular de cada una (`propio.js`). El funcionamiento es `comun/guia.js`, compartido.
- `index.html`: portada para elegir juego. `comun/juegos.js` se genera con `obra/juegos.mjs`.
- `comun/`: entrada y guardado con Firebase, compartido por todas las guías. `nube.js` se genera desde `obra/nube.src.js`.
- `comun/config.js`: datos públicos del proyecto de Firebase.
- `reglas.json`: reglas de Realtime Database. Son las que impiden tocar la partida del otro.

Las imágenes son capturas del juego, propiedad de sus autores. Las fuentes están citadas en cada guía.

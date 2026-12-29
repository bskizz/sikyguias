// Contenido de la guía. Los id de paso y de acción son las claves de las casillas guardadas: no cambiarlos ni reutilizarlos.
// w = cuándo: ya (hazlo aquí) · libre (puede esperar) · op (opcional). ro = rodeo si lo dejas, 0 a 3, y rx = en palabras.
// r = casos de partida en los que sale el paso (sin r, en todos). COMO: q qué es · o dónde · h cómo · l hecho cuando · f si falla.
// PIN: puntos del mapa de All Things How (filtro, posición en su lista, x, y); incluye Norgan. En m y en [[ ]] vale un nombre de PIN o un número de MapMaster
// [[id|texto]] = pin del mapa · {{inglés|traducción}} = nombre sin confirmar en español
const PIN={"fundido":["lost-rites",9,12982,16601],"sepulcro":["lost-rites",10,15142,15022],"colofon":["lost-rites",11,14167,14154],"asentamiento":["portcrystals",2,2718,8256],"fortaleza":["caves-and-dungeons",106,2453,5037],"fortalezaeste":["caves-and-dungeons",110,3340,4535],"santuario":["portcrystals",3,898,5086],"estudio":["portcrystals",8,2068,3433],"guarida":["caves-and-dungeons",125,3806,5445],"muronorte":["portcrystals",0,1930,4200],"gagana":["portcrystals",4,6694,5421],"pasaje":["caves-and-dungeons",111,3524,5043],"lorade":["portcrystals",6,6388,3218],"mordria":["portcrystals",7,5266,2335],"alcazaba":["portcrystals",1,3001,2525],"cresta":["named-places",124,3839,3016],"lago":["districts-and-regions",23,1778,7722],"beorcano":["caves-and-dungeons",136,1820,6919],"fluvial":["portcrystals",5,2744,5790],"jiera":["appraisal-service",0,2768,8219],"oluc":["obelisks-of-benediction",0,3761,7643],"oarq":["obelisks-of-benediction",1,2318,6890],"omag":["obelisks-of-benediction",2,3211,8302],"olad":["obelisks-of-benediction",3,2488,5938],"ogue":["obelisks-of-benediction",4,1120,4565],"ohec":["obelisks-of-benediction",5,1414,7679],"odue":["obelisks-of-benediction",6,5001,5577],"oarm":["obelisks-of-benediction",7,4804,4629],"oilu":["obelisks-of-benediction",8,5920,4650]};
const TROFEOS=[
 {n:'Perdiendo el Norte',ic:'t-st1.webp',en:'The Forgotten North',m:'Bronce',q:'Llega a Norgan',s:'v-norgan',p:['v-brant','v-norgan'],a:'norgan',cu:'Al empezar',ro:0},
 {n:'Cien años de perdón',ic:'t-st6.webp',en:'Abominable Snowstash',m:'Bronce',q:'Recupera lo robado en la guarida del basajaun de las nieves',s:'n-bestia',p:['n-bestia'],a:'bestia',cu:'De paso, a mitad de historia',ro:1},
 {n:'Reunión',ic:'t-st5.webp',en:'Reunited',m:'Plata',q:'Cumple el deseo de Eir',s:'c-dama',p:['n-cuerpo','c-losas','c-voluntad','c-dama'],a:'cumbre',cu:'Solo con la historia',ro:0},
 {n:'Dogma defendido',ic:'t-st3.webp',en:'Dogma Defended',m:'Oro',q:'Atiende la petición del guardián de Norgan',s:'c-rencor',p:['c-rencor'],a:'vortice',cu:'Final de la historia',ro:0},
 {n:'Dile al Arisen que batee fuerte',ic:'t-st9.webp',en:'Strike!',m:'Bronce',q:'Rompe las barreras de 5 aojos de una sola vez',s:'m-ojos',p:['m-sepulcro','m-ojos'],a:'aojo',cu:'De paso, bajo el mar. También se puede en el mundo normal',ro:1},
 {n:'Dogma desafiado',ic:'t-st7.webp',en:'Dogma Defied',m:'Plata',q:'Acaba la liza del colofón sin recuperar el medidor de pérdida',s:'m-final',p:['m-fundido','m-sepulcro','m-descanso','m-final'],a:'liza',cu:'Lo más difícil y lo más largo: solo en el Mundo sin amarras',ro:3}];
const CASOS=[
 {id:'normal',b:'Mundo normal',h:'Puedes empezar el DLC hoy mismo',p:'Ve a Norgan antes de seguir con la historia base. Haces allí cuatro trofeos y luego terminas la historia base, porque «Dogma desafiado» solo se saca en el Mundo sin amarras.'},
 {id:'rojo',b:'Mundo sin amarras',h:'No la reinicies todavía',p:'Haz primero una prueba de cinco minutos: ve a la puerta de la primera liza del mar. <b>Lo más probable es que no se abra.</b> Tres páginas japonesas dicen que las lizas se piden a Brant en el mundo normal y que desde aquí ya no te las da. Si se abre, haz ahí los dos trofeos del mar y te ahorras repetir la historia base. Si no, elige «Terminada» aquí arriba y sigue ese orden.'},
 {id:'ng',b:'Terminada: toca Nueva Partida+',h:'Empiezas de cero con tu nivel y tu equipo',p:'Vas a Vernworth, haces Norgan entero y después la historia base hasta el Mundo sin amarras, donde están los dos últimos trofeos. Es lo más largo del DLC: una guía calcula menos de 10 horas para la historia base cuando ya la conoces.'}];
const AVISOS=[
 {t:'No entres en el Mundo sin amarras sin haber pisado Norgan',d:'Desde ese mundo el DLC no se puede empezar, y Brant tampoco te abre las lizas. Si ya habías hecho las dos cosas, sí puedes volver a Norgan. Si no, toca Nueva Partida+.',go:'v-norgan',r:1},
 {t:'Un trofeo te pide acabar otra vez la historia base',d:'«Dogma desafiado» solo se saca en el Mundo sin amarras, y hay que volver a llegar por el final verdadero. PowerPyx calcula menos de 10 horas para la historia cuando ya la conoces. Los seis trofeos juntos, 30 horas o más según una guía japonesa.',go:'r-azote'},
 {t:'Mira tu partida antes de reiniciar nada',d:'Si sigue en el Mundo sin amarras, prueba primero la puerta de la primera liza del mar. Lo más probable es que no se abra, pero son cinco minutos y, si se abre, te ahorras la historia base. Al empezar Nueva Partida+ la pierdes.',go:'p-mira'},
 {t:'Dentro de la última liza no uses nada que recupere el medidor de pérdida',d:'Es la parte gris de tu barra de vida. Curarte la vida normal sí se puede. Son diez combates seguidos, sin salir.',go:'m-final'},
 {t:'En el castillo, no dañes el cuerpo',d:'La otra opción acaba en fin de partida. No pierdes el trofeo: recarga y repite. Guarda antes y ya está.',go:'n-cuerpo'},
 {t:'No pongas el modo Informal',d:'El propio juego avisa de que en Informal hay un logro que no se puede sacar, sin decir cuál, y de que no se cambia hasta llegar al final. En Normal salen todos.',go:'p-mira'},
 {t:'Lo demás no se pierde',d:'Ninguna fuente encuentra otro trofeo del DLC perdible. Las secundarias, los obeliscos y las nueve primeras lizas no dan trofeo.',go:'n-extra'}];
const ETAPAS=[
{id:'antes',z:'taberna',a:'posada',n:'Antes de salir',sub:'Elige tu caso y la guía se ordena sola',
 w:'Según dónde se quedara tu partida, el orden que más te conviene cambia. Elige tu caso y la guía se recoloca sola.',s:[
 {id:'p-mira',a:'guardar',t:'Mira cómo está tu partida',w:'ya',ro:3,rx:'reiniciar sin mirar puede costarte toda la historia base',casos:1,
  c:[['p-mira-1','Carga la partida y mira en qué mundo estás'],['p-mira-2','Elige aquí abajo tu caso'],['p-mira-3','Guarda una copia antes de tocar nada']],
  alto:'<b>Sin confirmar, y con pocas opciones:</b> que las lizas del mar se abran en una partida que ya estaba en el Mundo sin amarras antes del DLC. Fue una deducción mía. Unas guías solo piden la espada, pero tres páginas japonesas dicen que hay que abrirlas con Brant en el mundo normal. Nadie cuenta haberlo logrado.'}]},
{id:'mar',z:'mar',a:'mar',n:'El fondo del mar',sub:'Dos trofeos · en el Mundo sin amarras',
 w:'Tres lizas en el lecho seco del mar. Las dos primeras abren la tercera. Hazlas <b>nada más llegar y sin dormir entre medias</b>: en este mundo los descansos están contados.',s:[
 {id:'m-fundido',a:'lava',t:'Primera liza: {{Molten Gauntlet|El guantelete fundido}}',w:'ya',ro:3,rx:'sin ella no se abre la última liza',m:['fundido','la entrada exacta'],
  x:'Pide la espada Azote de Dioses potenciada. <b>Si tu partida es anterior al DLC, está sin confirmar que esta puerta se abra.</b> Si no se abre, no pierdas más tiempo: toca Nueva Partida+.',
  c:[['m-fundido-1','Encuentra la entrada en el lecho seco, al oeste del estrecho'],['m-fundido-2','Limpia la primera sala y acciona las tres palancas verdes'],['m-fundido-3','Vence al ojo gigante del final']]},
 {id:'m-sepulcro',a:'tumba',t:'Segunda liza: {{Seafloor Sepulcher|El sepulcro del lecho marino}}',w:'ya',ro:3,rx:'abre la última liza y es el mejor sitio para el trofeo de los aojos',m:['sepulcro','la entrada exacta'],
  c:[['m-sepulcro-1','Entra con pocos peones, o solo con el tuyo'],['m-sepulcro-2','Consigue la {{Makeshift Gaol Key|llave improvisada de celda}}'],['m-sepulcro-3','Abre camino hasta la sala del ojo gigante, pero no lo mates aún'],['m-sepulcro-4','Al terminar, abre un cofre de arma con la {{Ephemeral Key|Llave efímera}}']]},
 {id:'m-ojos',a:'aojo',t:'Rompe cinco barreras de una vez',tr:'Dile al Arisen que batee fuerte',w:'ya',ro:1,rx:'la liza se puede repetir, pero hay que recorrerla entera otra vez',m:['sepulcro','la misma liza'],
  x:'<b>No es el único sitio.</b> Aquí te pilla de paso, porque la liza hay que hacerla igual. En el mundo normal también sale en dos lizas de Battahl: {{Mired Conduit|El conducto cenagoso}}, que pide superar antes otras cuatro y llegar por la misión {{Mercy Among Thieves|Piedad entre ladrones}}, y {{Wyrmsblood Arena|La arena de sangre de sierpe}}, en la tercera visita, combate 3, donde solo salen aojos.',
  c:[['m-ojos-1','Corta tentáculos del ojo gigante para que invoque aojos'],['m-ojos-2','Da vueltas a la sala hasta que cinco o seis se junten'],['m-ojos-3','Coge uno y espera a que los demás tengan la barrera puesta'],['m-ojos-4','Lánzalo contra el grupo'],['m-ojos-5','Ha saltado el trofeo «Dile al Arisen que batee fuerte»']],
  alto:'<b>Sin peones que maten aojos.</b> Si tu grupo los va eliminando, nunca juntas cinco. Despide a los de apoyo o lleva solo uno que cure.'},
 {id:'m-descanso',a:'hoguera',t:'Prepárate para la última liza',w:'ya',ro:2,rx:'son diez combates sin salida: si entras mal preparado, repites todos',
  c:[['m-descanso-1','Duerme para dejar la barra de vida entera'],['m-descanso-2','Guarda en la posada justo antes de ir'],['m-descanso-3','Saca de la mochila lo que recupera el medidor de pérdida'],['m-descanso-4','Lleva a tu peón principal y a un mago que cure']]},
 {id:'m-final',a:'liza',t:'La liza del colofón, sin recuperar el medidor de pérdida',tr:'Dogma desafiado',w:'ya',ro:3,rx:'solo existe en este mundo',m:['colofon','la entrada exacta'],
  c:[['m-final-1','Entra y activa el elevador de la primera sala'],['m-final-2','Supera los combates 1 a 5'],['m-final-3','Elige la mejora que te ofrecen a mitad'],['m-final-4','Supera los combates 6 a 10'],['m-final-5','Ha saltado el trofeo «Dogma desafiado»']],
  alto:'<b>No descanses, no uses {{Allheal Elixir|Elixir curalotodo}}, {{Regeneration Elixir|Elixir de regeneración}} ni {{Wakestone|Piedra del despertar}}.</b> Si tu barra gris encoge en cualquier momento, el intento ya no vale: sal cargando la partida.'}]},
{id:'nueva',z:'taberna',a:'guardar',r:['ng','rojo'],n:'Nueva Partida+',sub:'Conservas nivel, equipo, dinero y peón',
 w:'Se reinician las misiones. Norgan se abre muy pronto: basta con llegar a la capital.',s:[
 {id:'p-ng',a:'guardar',t:'Empieza la Nueva Partida+ y vuelve a Vernworth',w:'ya',ro:0,rx:'es la única puerta al DLC en tu caso',m:[12529,'Vernworth'],
  c:[['p-ng-1','Comprueba que no te queda nada por hacer en la partida vieja'],['p-ng-2','Reinicia conservando nivel y equipo, en Normal'],['p-ng-3','Recoge tus cosas del almacén en la primera posada'],['p-ng-4','Sigue la historia hasta entrar en Vernworth']],
  alto:'<b>Al reiniciar, la partida anterior deja de estar accesible.</b> Si tienes una ranura libre, úsala para la nueva y conserva la vieja.'}]},
{id:'viaje',z:'taberna',a:'posada',n:'De la taberna a la nieve',sub:'Un trofeo · empieza aquí el DLC',
 w:'El DLC no sale en el menú. Se abre hablando con un viejo conocido, de noche, en la taberna de la capital.',s:[
 {id:'v-brant',a:'posada',t:'Habla con Brant de noche',w:'ya',ro:0,rx:'es la única forma de empezar',m:[12405,'El Pequeño Lucero'],
  c:[['v-brant-1','Duerme hasta la noche en la posada de Shakir'],['v-brant-2','Elige «Sobre el nuevo Arisen...»'],['v-brant-3','Pregunta también por las ruinas']]},
 {id:'v-ritos',a:'cueva',t:'Consigue la Brújula de lizas',w:'ya',ro:2,rx:'en el Mundo sin amarras Brant ya no da este encargo',m:[14309,'Cueva Hordaoscura'],
  x:'Es la primera liza y marca las demás en tu mapa. No da trofeo, pero <b>una guía japonesa dice que sin abrir las lizas en el mundo normal no se puede entrar luego en las del mar</b>. No lo he podido confirmar con otra, y está a un paso de la capital: mejor hecha.',
  c:[['v-ritos-1','Entra en la cueva Hordaoscura y rompe la pared falsa'],['v-ritos-2','Vence a las oleadas y abre el cofre']]},
 {id:'v-norgan',a:'norgan',t:'Cruza a Norgan',tr:'Perdiendo el Norte',w:'ya',ro:3,rx:'si llegas antes al Mundo sin amarras, no podrás empezar el DLC',m:[12526,'Melve, para orientarte'],
  c:[['v-norgan-1','Vuelve de día a Vernworth y acércate al muro oeste'],['v-norgan-2','Ve al arroyo marcado, al suroeste de Melve'],['v-norgan-3','Habla con Pekdre y acepta el viaje'],['v-norgan-4','Llega al Asentamiento norgandino con Dorin'],['v-norgan-5','Ha saltado el trofeo «Perdiendo el Norte»']]}]},
{id:'norgan',z:'nieve',a:'fortaleza',n:'Norgan, primera mitad',sub:'Sin trofeos todavía · historia seguida',
 w:'Tres misiones principales hasta que se abre el camino del hielo. Ve a tu ritmo: nada de aquí es perdible para los trofeos.',s:[
 {id:'n-cantar',a:'fortaleza',t:'Cantar de Norgan',w:'ya',ro:0,rx:'historia obligatoria',m:['fortaleza','Fortaleza de la montaña'],
  c:[['n-cantar-1','Activa el cristal del campamento del norte'],['n-cantar-2','Sube a la Fortaleza de la montaña'],['n-cantar-3','Rompe las dos patas delanteras del enemigo del patio'],['n-cantar-4','Habla con Dorin en el asentamiento']]},
 {id:'n-sabia',a:'esfinge',t:'Buscando a la sabia',w:'ya',ro:0,rx:'historia obligatoria',m:['santuario','Santuario de la Sabiduría'],
  c:[['n-sabia-1','Sigue a Dorin y consigue el Gancho de escalada'],['n-sabia-2','Lleva Piedras de ascuas y sube al Santuario de la Sabiduría'],['n-sabia-3','Consigue el Ojo de la Esfinge'],['n-sabia-4','Resuelve los tres enigmas, en el orden que quieras'],['n-sabia-5','Vuelve y habla con Polyeidus']]},
 {id:'n-sellada',a:'libro',t:'Historia sellada',w:'ya',ro:0,rx:'historia obligatoria',m:['estudio','Estudio sellado'],
  c:[['n-sellada-1','Sigue el marcador de Polyeidus hasta cerrar la misión']]},
 {id:'n-extra',a:'obelisco',t:'Obeliscos y secundarias, si te apetece ir más fuerte',w:'op',ro:0,rx:'ninguna da trofeo y casi todas esperan',op:1,
  c:[['n-extra-1','Activa el obelisco de tu vocación'],['n-extra-2','Haz «Escapada nocturna» si te interesa verla'],['n-extra-3','Tasa reliquias con Jiera y ponte algo mejor']]}]},
{id:'castillo',z:'hielo',a:'castillo',n:'El castillo en el hielo',sub:'Un trofeo de paso y una elección',
 w:'Aquí sí hay un orden bueno: la guarida del ladrón queda a dos pasos del muro de hielo. Hazla antes de seguir.',s:[
 {id:'n-muro',a:'muro',t:'Llega al muro de hielo',w:'ya',ro:0,rx:'historia obligatoria',m:['fortalezaeste','lado este de la fortaleza'],
  c:[['n-muro-1','Habla con Wash en la salida este de la fortaleza'],['n-muro-2','Baja en el elevador y ayuda a Eir'],['n-muro-3','Respóndele «Necesito más tiempo»'],['n-muro-4','Pon un Cristal transportador de Norgan junto al muro']]},
 {id:'n-bestia',a:'bestia',t:'La bestia furtiva',tr:'Cien años de perdón',w:'ya',ro:1,rx:'se puede hacer después de los créditos, pero hay que volver hasta aquí',m:['guarida','la guarida'],
  x:'La guarida ya está confirmada: tres guías la sitúan al este de la fortaleza, con la entrada por el norte.',
  c:[['n-bestia-1','Entra en la guarida, al este de la fortaleza'],['n-bestia-2','Vence al basajaun de las nieves'],['n-bestia-3','Recoge los cinco suministros de la cueva'],['n-bestia-4','Entrégaselos a Wash hasta que diga que están todos'],['n-bestia-5','Ha saltado el trofeo «Cien años de perdón»']],
  alto:'<b>No salgas de la cueva con menos de cinco.</b> Wash acepta entregas a medias. Tres guías dicen que el trofeo salta al recoger el primero después de vencer a la bestia, y otras dos, al entregarlos todos. Con los cinco no hay duda.'},
 {id:'n-robo',a:'robo',t:'Plan B: deja que te roben',w:'op',ro:1,rx:'solo si el trofeo anterior no ha saltado',op:1,
  x:'Otras dos guías consiguen el trofeo así, sin la misión. Sáltatelo si ya lo tienes.',
  c:[['n-robo-1','Quítate cualquier pieza con {{Snatching-Beast\'s Foil|Freno de la bestia furtiva}} y despide a los peones'],['n-robo-2','Déjate agarrar por un basajaun cerca de su cueva'],['n-robo-3','Síguelo de lejos sin matarlo y entra en su guarida'],['n-robo-4','Coge tus cosas del montón de botín']]},
 {id:'n-cuerpo',a:'castillo',t:'Entra en el castillo y elige bien',w:'ya',ro:0,rx:'historia obligatoria, y abre el trofeo «Reunión»',m:['gagana','Gruta de la gagana'],
  c:[['n-cuerpo-1','Dile a Eir «Estoy listo» y ve a la Gruta de la gagana'],['n-cuerpo-2','Vence a la gagana y coge el Sebo de pájaro de fuego'],['n-cuerpo-3','Rompe el muro con la balista de la fortaleza'],['n-cuerpo-4','Guarda, entra y elige «Acceder a no dañar el cuerpo»'],['n-cuerpo-5','Pregunta a la Esfinge por el alma y por la voluntad']],
  alto:'<b>La otra respuesta acaba en fin de partida.</b> No bloquea nada: vuelve a cargar y elige la buena.'}]},
{id:'cumbre',z:'rencor',a:'cumbre',n:'La cumbre y el rencor',sub:'Dos trofeos · final de la historia de Norgan',
 w:'Dos misiones que se cruzan entre sí y, después, los dos últimos combates. Los dos trofeos salen solos jugando la historia.',s:[
 {id:'c-losas',a:'libro',t:'En busca del alma perdida',w:'ya',ro:0,rx:'historia obligatoria',m:['pasaje','una entrada del Pasaje abandonado'],
  c:[['c-losas-1','Copia las tres losas del Pasaje abandonado'],['c-losas-2','Entrégalas a Polyeidus y espera un día'],['c-losas-3','Rescata a Morgus en la zona marcada'],['c-losas-4','Vuela el pórtico del Estudio sellado con barriles'],['c-losas-5','Activa el cristal de Lorade y sube a la Cresta del Abismo']]},
 {id:'c-voluntad',a:'templo',t:'Donde hay voluntad, hay camino',w:'ya',ro:0,rx:'historia obligatoria, se cruza con la anterior',m:['lorade','Castillo de Lorade'],
  c:[['c-voluntad-1','Ayuda a Eir en el castillo, con al menos un peón'],['c-voluntad-2','Vuelve con Polyeidus y termina «En busca del alma perdida»'],['c-voluntad-3','Habla con la Esfinge y acepta ir al Templo de Mordria'],['c-voluntad-4','Consigue la Llave del templo y cierra la misión']]},
 {id:'c-dama',a:'cumbre',t:'Dama de un cuento infinito',tr:'Reunión',w:'ya',ro:0,rx:'sale solo con la historia',m:['mordria','Templo de Mordria'],
  c:[['c-dama-1','Prepárate antes de tocar el elevador del templo'],['c-dama-2','Descansa en la hoguera de arriba'],['c-dama-3','Vence al Dragón Exánime'],['c-dama-4','Ha saltado el trofeo «Reunión»']],
  alto:'<b>El elevador es un punto sin retorno hasta acabar el combate.</b> Cura, cambia de vocación y compra antes de subir. No hace perder ningún trofeo.'},
 {id:'c-rencor',a:'vortice',t:'Rencor hasta el amanecer',tr:'Dogma defendido',w:'ya',ro:0,rx:'empieza sola después de los créditos',m:['cresta','Cresta del Abismo'],
  c:[['c-rencor-1','Tras los créditos, sigue jugando y habla con Dorin'],['c-rencor-2','Busca a Polyeidus en el campamento de la alcazaba'],['c-rencor-3','Disipa cuatro Vórtices de rencor'],['c-rencor-4','Abre el camino en la Cresta del Abismo'],['c-rencor-5','Vence al jefe final de Norgan'],['c-rencor-6','Ha saltado el trofeo «Dogma defendido»']]}]},
{id:'legado',z:'legado',a:'corazon',r:['normal','ng'],n:'De vuelta a la historia base',sub:'Hasta el final verdadero',
 w:'Los dos trofeos que quedan están en el Mundo sin amarras. Ya lo conoces del platino: hay que llegar otra vez por el final verdadero. <b>Es lo más largo del DLC y no hay atajo</b>: PowerPyx calcula menos de 10 horas para la historia base cuando ya la conoces. Lo obliga «Dogma desafiado», que solo se saca allí.',s:[
 {id:'r-equipo',a:'yunque',t:'Sube tu equipo antes de irte de Norgan',w:'op',ro:1,rx:'desde el Mundo sin amarras puedes volver a Norgan si ya lo pisaste',m:['jiera','Jiera, para tasar'],op:1,
  x:'Con reliquias de nivel 5, los diez combates finales duran una fracción.',
  c:[['r-equipo-1','Reúne botín de nivel 5 y tásalo con Jiera'],['r-equipo-2','Consigue el {{Augmentum Scriptura|séptimo hueco de aumento}} con Dwayne'],['r-equipo-3','Gasta puntos en obeliscos']]},
 {id:'r-azote',a:'espada',t:'Avanza hasta el Azote de Dioses potenciada',w:'ya',ro:3,rx:'sin ella no hay final verdadero ni lizas del mar',m:[61379,'Concurrencia'],
  c:[['r-azote-1','Sigue la historia hasta «Concurrencia»'],['r-azote-2','Reúne quince {{Wyrmslife Crystal|Cristales de vida de dragón}}'],['r-azote-3','Duerme en una posada para dejar una copia'],['r-azote-4','Entrégalos en «Un nuevo Susurro Divino»']]},
 {id:'r-legado',a:'corazon',t:'Legado: el final verdadero',w:'ya',ro:3,rx:'es la única puerta al Mundo sin amarras',m:[17841,'Moonglint Tower, último punto antes del final'],
  c:[['r-legado-1','Confirma que ya has estado en Norgan y que Brant te abrió las lizas'],['r-legado-2','Cierra lo que quieras hacer en el mundo normal'],['r-legado-3','A lomos del dragón, ve hasta su corazón'],['r-legado-4','Usa el Azote de Dioses potenciada desde el inventario']],
  alto:'<b>Aquí no hay vuelta atrás.</b> Si no has pisado Norgan, para y ve antes: después no podrás empezar el DLC en esta partida. Lo mismo con las lizas: Brant ya no las da allí.'}]}];
const ORDEN={normal:['antes','viaje','norgan','castillo','cumbre','legado','mar'],ng:['antes','nueva','viaje','norgan','castillo','cumbre','legado','mar'],rojo:['antes','mar','nueva','viaje','norgan','castillo','cumbre']};

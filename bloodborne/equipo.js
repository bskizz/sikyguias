// Equipo y builds. Cifras y sitios de las fuentes enlazadas al pie de la página.
// Atributos: [nombre, icono, primer tope, segundo tope, qué da, detalle]
const ATR=[
 ['Vitalidad','a-vit',30,50,'Vida','Cada nivel da menos desde 30 y cae mucho después de 50. Con 40 tienes 1.325 de vida; con 50, 1.500; con 60, solo 1.588.'],
 ['Aguante','a-agu',25,40,'Aguante para esquivar y pegar','De 25 a 40 sube 2 o 3 puntos por nivel. Desde 40, un punto cada seis niveles.'],
 ['Fuerza','a-fue',25,50,'Daño con armas pesadas','Desde 50 casi no se nota.'],
 ['Habilidad','a-hab',25,50,'Daño con armas ágiles y ataques viscerales','Desde 50 casi no se nota.'],
 ['Viveza de sangre','a-san',25,50,'Daño de balas y armas de sangre','Desde 50 casi no se nota.'],
 ['Arcano','a-arc',25,50,'Daño elemental, herramientas y más objetos encontrados','Para armas, los topes son 25 y 50. Las herramientas siguen mejorando hasta 99.']];
const BASE=[40,25,50,13,7,6];
// Builds: at = Vit, Agu, Fue, Hab, Viv, Arc · dentro de cada grupo, de la que más encaja a la que menos
const BUILDS=[
 {id:'fa',n:'Fuerza y arcano',e:'Seguir con tu personaje',q:'Hachazos y magia a la vez. No pierdes nada de lo que llevas y abres casi todas las herramientas de cazador.',at:[50,25,50,13,7,25],ord:'Arcano hasta 15, Vitalidad hasta 50 y luego Arcano hasta 25. Si seguís subiendo, Arcano hasta 40 o 50.',
  d:['w-rueda','w-ludwig','w-hacha','w-tonitrus'],i:['w-pistola','w-rociador','w-romero'],h:['h-rugido','h-hueso','h-concha','h-campana'],r:['r-hor','r-ant','r-oed'],j:'r-ful',
  p:'Tarda en arrancar: hasta Arcano 15 solo puedes usar un par de cosas. La Concha no funciona con la Rueda ni con el Tonitrus.'},
 {id:'fp',n:'Fuerza pura con el Hacha',e:'Seguir con tu personaje',q:'Lo más directo. Mucho alcance, el golpe giratorio cargado tumba a casi todos y cada golpe recupera mucha de la vida que acabas de perder.',at:[50,25,50,20,7,6],ord:'Vitalidad hasta 50. Después, Habilidad hasta 20 o 25.',
  d:['w-hacha','w-ludwig','w-martillo','w-estacador'],i:['w-trabuco','w-canon'],h:[],r:['r-hor','r-ant','r-gar'],j:'r-ful',
  p:'No tiene casi nada de magia. El daño elemental sale de los papeles y las gemas.'},
 {id:'ha',n:'Habilidad y arcano',e:'Para otra partida',q:'Muy rápida y móvil, con daño arcano en cada golpe.',at:[50,15,25,50,5,25],d:['w-piedad','w-entierro'],i:['w-pistola','w-rociador'],h:['h-hueso','h-campana'],r:['r-hor','r-ant','r-gar'],p:'Hasta tener sus armas propias tiras de otras: la Hoja de piedad cuesta 40.000 ecos y la de entierro solo se compra al final. Corto alcance.'},
 {id:'ap',n:'Arcano puro',e:'Para otra partida',q:'Lo más parecido a un mago. Cualquier arma con gemas de fuego, rayo o arcano, y todas las herramientas a tope.',at:[50,15,10,9,5,81],d:['w-lanzad','w-hacha'],i:['w-rociador','w-romero'],h:['h-llamada','h-guantes','h-tonitrus','h-augurio'],r:['r-hor','r-oed','r-com'],p:'Floja hasta tener buenas gemas elementales, y gasta balas a toda velocidad.'},
 {id:'vi',n:'Sangre y habilidad con la Chikage',e:'Para otra partida',q:'Katana que se baña en tu propia sangre, y las pistolas que más daño hacen.',at:[50,15,10,37,50,8],d:['w-chikage'],i:['w-evelyn','w-repeticion'],h:[],r:['r-hor','r-ant','r-ext'],p:'La Chikage transformada te va quitando vida sin parar.'},
 {id:'ca',n:'Calidad',e:'Para otra partida',q:'Fuerza y habilidad por igual para usar bien casi cualquier arma física.',at:[50,15,46,46,7,6],d:['w-ludwig','w-hacha','w-lanzad'],i:['w-pistola'],h:[],r:['r-hor','r-ant','r-gar'],p:'Reparte muchos niveles: no destaca en nada hasta tarde.'}];
// Armas: req = Fue, Hab, Viv, Arc · es = escala a +10 en el mismo orden · a = ataque base a +10
const EQA=[
 ['w-hacha',[9,8],'B D – C','196','Extendida, el R2 cargado gira y tumba. Recupera mucha vida al contraatacar.','No hace daño extra a bestias ni a enemigos vulnerables a lo sagrado.'],
 ['w-ludwig',[16,12],'B B – A','200','Espada y mandoble en una. Es la que más aprovecha fuerza y arcano a la vez, y pega un 50 % más a los vulnerables a lo sagrado.','Cuesta 20.000 ecos. Como mandoble es lenta.'],
 ['w-rueda',[20,12,0,10],'S – – C','200 + 50 arcano','Girándola con L2 hasta cuatro veces, su daño arcano sube un 10, 20, 40 y 60 %.','Con L2 te va quitando vida, y sin arcano no compensa. No admite papeles ni la Concha.'],
 ['w-tonitrus',[12,8],'B E – D','160 + 80 rayo','Activada, el rayo se dispara: es la respuesta a Rom, el Renacido y la Nodriza.','La carga dura poco y hay que reactivarla. No admite papeles ni la Concha.'],
 ['w-martillo',[16,10],'A E – B','210','Espada rápida que se convierte en martillo enorme. Rompe la guardia de casi todos.','El martillo es muy lento, y muchas bestias resisten lo contundente.'],
 ['w-cuchilla',[8,7],'C D – C','180','Rápida y dentada: más daño a las bestias.','Corto alcance cerrada.'],
 ['w-lanzad',[7,8],'D C – C','170','Dentada en sus dos formas. Muy buena contra bestias.','Menos daño por golpe que las pesadas.'],
 ['w-estacador',[18,9],'C C – C','170','El golpe cargado transformado es de los más fuertes del juego.','Muy corto alcance y tarda muchísimo en cargar.'],
 ['w-garra',[14,12],'C D – D','150','Cuanto más pegas sin parar, más daño haces.','Muy corto alcance, y te deja recibiendo más.'],
 ['w-baston',[7,9],'E A – B','156','Bastón sagrado y látigo dentado: sirve contra casi todo.','Poco daño por golpe. Pide habilidad.'],
 ['w-piedad',[7,11],'– S – B','120 + 60 arcano','Dos hojas muy rápidas, con daño arcano.','Alcance mínimo. Pide habilidad.'],
 ['w-entierro',[10,12],'D B – B','160 + 60 arcano','Guadaña con mucho alcance y algo de arcano.','Solo se compra al final del juego. Pide habilidad.'],
 ['w-chikage',[10,14,12],'E B S D','184, o 184 de sangre','Transformada hace daño de sangre enorme.','Te quita vida mientras está transformada.']];
const EQF=[
 ['w-pistola',[7,9,5],'Rápida y con buen alcance: la más fácil para cortar un ataque a tiempo.','Poco daño sin viveza de sangre.'],
 ['w-trabuco',[7,9,5],'Abre el disparo: de cerca es más fácil acertar.','Corto alcance.'],
 ['w-rociador',[0,0,0,8],'Una llama continua que escala con arcano y no gasta aguante. Una bala cada segundo y medio.','No aturde y no lleva gemas.'],
 ['w-romero',[0,0,0,8],'Lo mismo, pero con niebla arcana.','Cuesta 60.000 ecos.'],
 ['w-canon',[30,13],'El disparo más bruto del juego.','Doce balas por disparo.'],
 ['w-evelyn',[9,11,18],'La pistola que mejor escala con viveza de sangre.','Con poca viveza, la normal es igual de útil.']];
// Herramientas: arcano, balas
const EQH=[
 ['h-hueso',15,4,'Convierte la esquiva en un paso rápido que casi no gasta.'],
 ['h-rugido',15,2,'Empuja a todos los que tienes encima. No hace daño: es para respirar.'],
 ['h-concha',15,3,'Unos 80 de daño arcano en el arma durante 60 segundos.'],
 ['h-campana',15,7,'Cura a los dos. La mejor para ir en pareja.'],
 ['h-regalo',10,1,'Te disfraza de mensajero. Sirve para pasar sin que te vean.'],
 ['h-augurio',18,1,'Tentáculos que cortan un ataque como un disparo. Por la espalda, también abre visceral.'],
 ['h-guantes',20,3,'Tres calaveras que persiguen al enemigo.'],
 ['h-tonitrus',25,6,'Rayos hacia delante. Contra lo débil al rayo.'],
 ['h-llamada',40,7,'Lluvia de estrellas. La más fuerte y la más cara.']];
const RUN=[
 ['r-hor','{{Metamorfosis horaria|Clockwise Metamorphosis}}','Más vida: +5, +10 o +15 %.','Va bien en cualquier build.','+5 %: Bosque Prohibido, cerca del jefe. +10 %: Frontera de la Pesadilla, en la cueva al otro lado del puente de piedra. +15 %: cáliz raíz de Ihyll.'],
 ['r-ant','{{Metamorfosis antihoraria|Anti-Clockwise Metamorphosis}}','Más aguante: +10, +15 o +20 %.','Va bien en cualquier build, y más con armas pesadas.','+10 %: Bosque Prohibido, detrás de dos criaturas celestiales. +15 %: hablando con Patches en el Aula. +20 %: cálices raíz.'],
 ['r-gar','Marca de garra','Los ataques viscerales hacen más daño: +10, +20 o +30 %.','Si cortas ataques con la pistola a menudo.','+10 %: el cazador de la garra de Yahar’gul. +20 %: tras Rom, la bestia que sale de casa de Gilbert.'],
 ['r-ext','Éxtasis de sangre','Cada visceral te cura 200, 250 o 300.','Si juegas agresivo y a disparo y visceral.','200: la suelta la Sombra de Yharnam. 300: el cazador de la Gran Catedral, al final de la historia de Eileen.'],
 ['r-oed','Oedon sin forma','Llevas más balas: de +1 a +5.','Para herramientas, el Rociador o el Cañón.','+4: en la azotea de la torre del Taller de la Iglesia, el mismo sitio de la herramienta de runas.'],
 ['r-com','Comunión','Llevas más viales de sangre: de +1 a +4.','Para jefes largos.','+1: cofre del Taller de la Iglesia. +2: Aula. +3: la clínica. +4: la suelta el Emisario celestial.'],
 ['r-lago','Gran lago','Todo el daño recibido baja un 3, 4 o 5 %.','Cuando no sepas qué daño te espera. El Lago normal solo protege del físico: 3, 5 o 7 %.','Gran lago +4 %: Distrito de la Catedral Superior, arriba a la derecha de la lámpara. Lago +3 %: Paso del Osario de Hemwick.'],
 ['r-mar','Mar profundo','Más resistencia al frenesí.','Para la Pesadilla de Mensis y la Frontera.','Bosque Prohibido: en la cueva, pasados dos grupos de serpientes.'],
 ['r-luna','Luna','Más ecos por enemigo: +10, +20 o +30 %.','Quítatela contra jefes difíciles.','+10 %: cárcel hipogea de Yahar’gul. +20 %: Pesadilla de Mensis, tras Micolash. +30 %: el cerebro caído de Mensis, haciendo el gesto «Establecer contacto» delante.'],
 ['r-ojo','Ojo','Encuentras más objetos: +50, +70 o +100.','Solo para buscar piedras o gemas.','+50: Pesadilla de Mensis. +70: Byrgenwerth, el maestro Willem.']];
const JUR=[
 ['r-caz','Cazador','Recuperas aguante un 6 % más rápido.','La da Eileen al acabar su historia.','No la lleves al jugar juntos: a veces, el invitado aparece como enemigo.'],
 ['r-ful','Fulgor','Los viales curan un 2 % más. Es poquísimo: de 40 a 40,8 %.','La da Alfred.','Choca con la de Corrupción.'],
 ['r-corr','Corrupción','Los golpes curan algo más cuando te queda muy poca vida.','La da Annalise, la reina de Cainhurst.','Choca con la de Fulgor.']];
const GEM=[
 ['g-tem','Templada','Más daño físico en porcentaje.','La primera opción para el Hacha, la Espada de Ludwig o la Cuchilla.','Una buena, de nivel 5: Yahar’gul, pasada la sala de los tres cazadores, bajando la escalera.'],
 ['g-ade','Adepta','Más daño contundente o más daño perforante, según la gema.','La contundente, para el martillo y el Tonitrus.'],
 ['g-nut','Nutritiva','Sube todos los daños a la vez.','Para armas de dos daños: Rueda, Tonitrus, las dos Hojas y Chikage.'],
 ['g-fue','Ígnea','Más daño de fuego.','La que convierte un arma física en una de fuego que escala con arcano.'],
 ['g-ray','De rayo','Más daño de rayo.','Lo mismo, con rayo.'],
 ['g-arc','Arcana','Más daño arcano.','Lo mismo, con arcano.']];
const ROP=[
 ['q-negro','Conjunto de la Iglesia, negro','La mejor mezcla para todo: buena defensa física, elemental y contra veneno.','Distrito Catedral: desde la verja del emblema, por el callejón de la izquierda.'],
 ['q-ceniza','Conjunto de ceniza de hueso','Fuego 350 y rayo 340. Contra el perro en llamas y lo que queme.','Tienda de lucidez, 10 puntos, tras el segundo jefe de Pthumeru Central.'],
 ['q-henryk','Conjunto de cazador de Henryk','Rayo 360, el que más. Contra Paarl.','Tienda de lucidez, 6 puntos, tras vencer a Henryk.'],
 ['q-coro','Conjunto del Coro','Arcano 370. Contra el Emisario y Ebrietas.','Distrito de la Catedral Superior.'],
 ['q-cain','Armadura de Cainhurst','Física 300 y sangre 320. Contra cazadores que disparan.','Tienda, 113.000 ecos en total, con la insignia de Cainhurst.'],
 ['q-blanco','Conjunto de la Iglesia, blanco','La que mejor aguanta los venenos.','Bosque Prohibido: tejado de la aldea, por la escalera junto a las perreras, con dos cuervos.']];
const OBJ=[
 ['o-pig','Papel ígneo','80 de fuego en el arma durante 60 segundos.','Tienda con la insignia de la espada radiante. 4.200 ecos tras Amelia y 8.400 tras Rom: compra antes.'],
 ['o-pray','Papel de rayo','80 de rayo en el arma durante 60 segundos.','Tienda con la insignia de la chispa. 5.000 ecos tras Amelia y 9.600 tras Rom.'],
 ['o-ant','Antídoto','Quita los venenos.','Tienda, 1.300 ecos tras Amelia.'],
 ['o-sed','Sedantes','Vacían la barra de frenesí.','Byrgenwerth, junto al lago. En la tienda, con la insignia del ojo cósmico.'],
 ['o-cve','Cuchillos envenenados','Dos o tres envenenan a casi cualquiera.','Bosque Prohibido, en el molino: 8 y 3. Distrito Catedral: 12. Tienda con el ojo cósmico.'],
 ['o-bru','Bruma soporífera','Impide curarse al enemigo durante 30 segundos.','Distrito Catedral: 6. Tienda de lucidez con la insignia de Cainhurst, 2 puntos.'],
 ['o-hue','Hoja de hueso de chamán','El enemigo se vuelve contra los suyos.','Junto a los chupacerebros. En la Pesadilla de Mensis hay 6.'],
 ['o-eaz','Elixir azul','Te hace casi invisible 30 segundos.','Bosque Prohibido: 4, en la casa junto a las perreras.'],
 ['o-epl','Elixir de plomo','Durante 30 segundos los golpes no te cortan el ataque. A cambio andas muy lento y tus golpes hacen la mitad de daño.','Tienda de lucidez, 2 puntos.'],
 ['o-cen','Ceniza de tuétano','Tu siguiente disparo hace más daño. Con el Rociador y el Romero dura mientras no sueltes L2.','Tienda con la espada radiante, 1.800 ecos tras Amelia.'],
 ['o-mol','Cóctel molotov','Bola de fuego a distancia.','Tienda. También hay 4 junto a la antorcha, bajo el gran puente de Yharnam Central.'],
 ['o-acre','Cóctel de sangre acre','Las bestias van a por él y te dejan en paz.','Tienda con la insignia de la sierra, 5.000 ecos tras Amelia.']];
const FEQ=[['Fextralife','https://bloodborne.wiki.fextralife.com/Builds','armas, runas, gemas, ropa y objetos'],['Bloodborne Wiki','https://www.bloodborne-wiki.com/p/builds.html','reparto de atributos de cada build'],['Wikidot','https://bloodborne.wikidot.com/stats','topes de los atributos'],['GamersDecide','https://www.gamersdecide.com/articles/bloodborne-best-builds','orden de builds'],['SegmentNext','https://segmentnext.com/bloodborne/builds/pve','builds para jugar contra el juego'],['Vandal','https://vandal.elespanol.com/guias/introduccion-a-bloodborne/runas-de-caryll','nombres en español y sitios de las runas']];

// Catálogo completo de «Mi build». Una línea por pieza: id|inglés|traducción|tipo|vocaciones|qué hace|encaja con|pega|cómo
// cómo: rN = rango en que se compra · ob = obelisco · +X = mejora de X. El equipo va en equipo-datos.js, que se genera
const CATALOGO=`
flagr|High Flagration|Gran llamarada|h|mag hec|Chorro de fuego continuo hacia delante. Ignora la defensa y atraviesa a varios.|Enemigos de hielo y grupos en fila. Puedes andar mientras lo lanzas.|Hay que estar cerca.|r4+Flagration
levin|High Levin|Gran relámpago|h|mag hec|Rayos desde arriba. Gastando aguante caen más.|Voladores y enemigos mojados.|Se come el aguante si abusas.|r4+Levin
faffin|Fire Affinity|Afinidad de fuego|h|mag|Pone fuego en tu arma o en la de un aliado durante bastante rato.|Peones cuerpo a cuerpo en Norgan.|Uno a uno, salvo con el efecto Elemental Pact.|r5+Fire Boon
iaffin|Ice Affinity|Afinidad de hielo|h|mag|Pone hielo en tu arma o en la de un aliado.|Enemigos de fuego y del desierto.|Floja en Norgan, donde casi todo resiste el hielo.|r5+Ice Boon
laffin|Lightning Affinity|Afinidad de rayo|h|mag|Pone rayo en tu arma o en la de un aliado.|Subir el daño de todo el grupo.|Uno a uno, salvo con el efecto Elemental Pact.|r5+Lightning Boon
solemn|High Solemnity|Gran solemnidad|h|mag|Silencia a los enemigos de una zona: no pueden conjurar.|Liches y otros magos.|No hace daño.|r8+Solemnity
tonic|Argent Tonic|Tónico argénteo|h|mag|Cura toda la vida de golpe, a ti o a un aliado.|Salvar a alguien a punto de caer.|No recupera el medidor de pérdida.|r5
empyr|High Empyrean|Gran empíreo|h|mag|Orbe de luz sagrada que daña a todos los de alrededor y sigue activo un rato.|No muertos y enemigos que se te echan encima.|Alcance corto.|r7+Empyrean
hagol|High Hagol|Gran ventisca|h|hec|Ventisca a tu alrededor que daña y congela.|Frenar grupos mientras te recolocas.|En Norgan muchos resisten el hielo.|r6+Hagol
seism|High Seism|Gran seísmo|h|hec|Columnas de piedra que hacen daño físico.|Enemigos que resisten la magia.|No sirve contra voladores.|r7+Seism
decant|High Decanter|Gran drenaje|h|hec|Roba vida al objetivo mientras la mantienes.|Jugar sin mago que cure.|Tienes que quedarte quieto.|r7+Decanter
tmine|High Thundermine|Gran mina de trueno|h|hec|Bola de rayos que ataca sola a quien se acerque y tumba a los pequeños.|Cubrirte mientras conjuras otra cosa.|Poco daño a jefes.|r5+Thundermine
maels|Maelstrom|Vorágine|hm|hec|Torbellino que arrastra y destroza todo lo que pilla.|Sitios cerrados y enemigos grandes.|No puedes moverte mientras conjuras y Quickspell no lo acelera.|Maestra del Hechicero: libro Myrddin's Chronicle.
candes|Candescent Orb|Orbe candente|h|arm|Orbe de fuego que se pega a paredes y enemigos, quema y alumbra.|Cuevas oscuras y enemigos que arden.|El fuego tarda en prender.|r4+Irradiant Orb
flame|Blazefang Arrow|Flecha colmillo ardiente|h|arm|Flecha de fuego que guías tú y explota al chocar.|Puntos débiles difíciles de alcanzar.|Mientras la guías, tú estás quieto.|r7+Flamefang Arrow
arctic|Arctic Bolt|Saeta ártica|h|arm|Bola de hielo que crece al cargarla y pega un golpe seco.|Tumbar enemigos de un disparo.|Cargarla del todo lleva tiempo.|r7+Hailstone Bolt
chain|Boltchain Stake|Estaca de rayos encadenados|h|arm|Clavas estacas y saltan rayos entre las que estén cerca.|Pasillos y jefes grandes a los que clavarles varias.|Pide preparar el sitio.|r8+Sparkchain Stake
lifet|Lifetaking Arrow|Flecha robavidas|h|arm|Quita vida a los enemigos que atraviesa y se la da a tus peones.|Peones cuerpo a cuerpo contra grupos.|A ti no te cura.|r6+Vimtaking Arrow
sopor|Soporific Bolt|Saeta soporífera|h|arm|Suma sueño al objetivo. Varias seguidas funcionan mejor.|Parar a un enemigo suelto y peligroso.|Los jefes apenas se duermen.|r6+Sedative Bolt
shadef|Shadefetter Bolt|Saeta grilletes de sombra|ho|arm|Ralentiza a un enemigo un buen rato, y así acumula antes los estados.|Prepararlo para hielo, fuego o sueño.|Por sí sola casi no hace daño.|ob+Shadebind Bolt
burst|Burst Strike|Embestida fulgurante|h|luc|Te lanzas contra el enemigo y acabas con un golpe fuerte.|Acortar distancia.|Si fallas, te quedas metido en medio.|r4+Blink Strike
cloudw|Cloudward Slash|Tajo hacia las nubes|h|luc|Salto con tajo hacia arriba. También en el aire.|Voladores y cabezas altas.|Es la que pide el efecto Cloudfall Strike.|r5+Airward Slash
fmoon|Full Moon Slash|Tajo de luna llena|h|luc|Giro con la espada que corta a todos los de alrededor.|Grupos.|Es la que pide el efecto Plenilune Slash.|r6+Compass Slash
gutsk|Gutting Skewer|Ensarte destripador|h|luc|Clavas la espada y encadenas estocadas. Te quedas agarrado a los grandes.|Puntos débiles de un jefe caído.|Mientras dura no te cubres.|r7+Gouging Skewer
hinds|Hindsight Sweep|Barrido en retroceso|h|luc|Retrocedes y vuelves con varios tajos. Si esquivas con ella, pega más.|Ataques que se ven venir.|Pide buen momento.|r8+Hindsight Slash
hurri|Hurricane Strike|Golpe huracán|ho|luc|Carga hacia el enemigo con una ráfaga de tajos.|Empezar el combate con daño.|Te mete dentro del grupo.|ob+Whirlwind Strike
venge|Vengeful Slash|Tajo vengativo|h|luc|Paras con el escudo y devuelves un corte rápido.|Enemigos de golpes claros.|Gasta aguante mientras te cubres.|r8+Counter Slash
divdef|Divine Defense|Defensa divina|h|luc|Para cualquier ataque que venga de frente.|Ataques enormes que no puedes esquivar.|Gasta muchísimo aguante y no cubre la espalda.|r9+Perfect Defense
flawl|Flawless Guard|Guardia impecable|h|luc|Giras y paras golpes de todos lados, incluso tambaleándote.|Salir cuando te rodean.|No hace daño.|r7+Impeccable Guard
pummel|Shield Pummel|Aporreo de escudo|h|luc|Dos golpes de escudo que desequilibran.|Abrir la guardia de enemigos con escudo.|Poco daño.|r4+Shield Bash
drum|Shield Drum|Redoble de escudo|h|luc|Haces ruido con el escudo y todos van a por ti, también los lejanos.|Proteger a magos y arqueros.|Mejor con mucha vida y defensa.|r5+Shield Summons
launchb|Launchboard|Plataforma de lanzamiento|h|luc|Lanzas a un aliado por los aires con el escudo.|Que un peón se suba a un jefe.|Jugando solo con la máquina, se aprovecha poco.|r6+Springboard
tusk|Tusk Toss|Lanzada de colmillo|h|luc|Tajo hacia arriba que levanta a los enemigos ligeros.|Enemigos pequeños.|Los pesados ni se mueven.|r2
riotf|Riotous Fury|Furia desatada|hm|luc|Lluvia de golpes brutal sobre un objetivo.|Jefes tumbados.|Si falla el primer golpe, quedas vendido.|Maestra del Luchador: libro Soldier's Code.
manif|Manifold Shot|Disparo múltiple|h|arq|Muchas flechas seguidas a un objetivo, sin dejar de moverte.|Tu disparo de siempre.|Poco derribo.|r4+Barrage Shot
tempe|Tempest Shot|Disparo tempestad|h|arq|Ráfaga que se acelera con cada flecha.|Enemigos sujetos o tumbados.|No puedes moverte. Es la que pide Cataract Shot.|r7+Torrent Shot
casca|Cascade Shot|Disparo cascada|h|arq|Abanico de flechas para dar a varios.|Grupos cercanos.|Contra uno solo se pierde la mitad. Es la que pide Stampede Shot.|r4+Sweep Shot
death|Deathly Arrow|Flecha mortífera|h|arq|Un disparo fortísimo que clava a los pequeños en la pared.|Puntos débiles desde lejos.|Hay que tensar del todo.|r5+Dire Arrow
spiral|Spiral Arrow|Flecha espiral|h|arq|Flecha que gira y da muchos golpes.|Puntos débiles y enemigos pequeños.|Es la que pide Corkscrew Arrow.|r8+Whirling Arrow
erupt|Erupting Shot|Disparo eruptivo|h|arq|Flecha explosiva que se clava y revienta.|Tumbar jefes. Agarrado a ellos se la clavas directa.|Gasta flechas especiales.|r5+Exploding Shot
incen|Incendiary Shot|Disparo incendiario|h|arq|Cubre de alquitrán al objetivo y a los de cerca.|Un mago o hechicero que ponga el fuego.|Gasta flechas especiales.|r6+Tarring Shot
deluge|Deluging Shot|Disparo diluvio|h|arq|Moja al objetivo y a los de cerca.|Hechicero de rayo o de hielo en el grupo.|Gasta flechas especiales.|r7+Drenching Shot
nocuo|Nocuous Shot|Disparo nocivo|h|arq|Suma veneno al objetivo.|Jefes con mucha vida.|Gasta flechas especiales.|r9+Blighting Shot
lync|Lyncean Sight|Vista de lince|h|arq|Zum para disparar a enemigos muy lejanos.|Empezar el combate sin que te vean.|Gasta aguante mientras apuntas.|r6+Keen Sight
kite|Kite Arrow|Flecha del milano|ho|arq|Te impulsas en el enemigo, saltas atrás y disparas. Si está tumbado, le caes encima.|Enemigos que se te pegan.|Hay que estar cerca.|ob+Falcon Arrow
heaven|Heavenly Shot|Tiro de Edén|hm|arq|Una flecha enorme a cambio de todo el aguante.|Rematar a un jefe tumbado.|Te deja sin aguante. No se la des a un peón.|Maestra del Arquero: libro Hunter's Secret.
cutwind|Cutting Wind|Viento cortante|h|lad|Pasas al lado del enemigo con las dagas abiertas y sigues cortando.|Moverte sin dejar de pegar.|Es la que pide Shearing Wind.|r4+Biting Wind
skull|Skull Splitter|Partecráneos|h|lad|Salto y bajada girando con las dagas. Cuanto más alto, más daño.|Cabezas y lomos de jefes.|Sin altura pierde fuerza.|r5+Helm Splitter
implic|Implicate|Lazo implacable|h|lad|Echas una cuerda y tiras: acercas a los pequeños y tumbas a los grandes desequilibrados.|Bajar voladores y tumbar jefes.|Con enemigos firmes no hace nada.|r7+Ensnare
powder|Powder Blast|Estallido de pólvora|h|lad|Carga explosiva que haces estallar cuando quieras. También agarrado a un jefe.|Trepar y volar puntos débiles.|Es la que pide Powder Barrage.|r6+Powder Charge
draw|Draw and Quarter|Descuartizar|h|lad|Agarrado al enemigo, lo apuñalas y sales despedido.|Puntos débiles al trepar.|Solo sirve agarrado o encima. Es la que pide Detonate and Dash.|r8+Gut and Run
mkill|Masterful Kill|Muerte magistral|h|lad|Desvías el golpe, apareces detrás y degüellas. También en el aire.|Enemigos humanos.|Pide buen momento. Es la que pide Effortless Kill.|r9+Easy Kill
ignit|Ignited Blades|Hojas encendidas|h|lad|Prende fuego a tus dagas durante un buen rato.|Norgan, donde casi todo teme el fuego.|No contra enemigos de fuego.|r4+Enkindled Blades
shroud|Smoke Shroud|Sudario de humo|h|lad|Bomba de humo que ciega a los de alrededor.|Huir o levantar a un peón.|No hace daño.|r7+Smoke Screen
sveil|Shadow Veil|Velo de sombra|h|lad|Te escondes y a los enemigos les cuesta verte.|Pasar de largo o atacar por la espalda.|Gasta aguante y al atacar pierde efecto.|r5+Shadow Cloak
cleap|Concussive Leap|Salto explosivo|h|lad|Sales hacia atrás con una explosión.|Escapar, también en el aire.|Poco daño.|r6+Concussive Step
plund|Plunder|Saqueo|h|lad|Robas objetos a enemigos desequilibrados o desprevenidos, y a veces raros.|Buscar materiales.|No ayuda en combate.|r8+Pilfer
frift|Fanged Rift|Grieta de colmillos|ho|lad|Tajo hacia arriba y explosión. Manteniendo, das un salto antes.|Daño directo sin trepar.|Es la que pide Fanged Rupture.|ob+Fanged Schism
pyre|Blades of the Pyre|Hojas de la pira|hm|lad|Dagas envueltas en un fuego tan fuerte que te quema a ti también.|Con Formless Feint, que esquiva ese fuego.|Sin la finta, te vas quemando.|Maestra del Ladrón: libro Legend's Opus.
mbreak|Mountain Breaker|Rompemontañas|h|gue|Golpe hacia arriba que desequilibra o deja inconsciente.|Tumbar jefes.|Hay que cargarlo.|r8+Knoll Breaker
hsund|Heavenward Sunder|Hendidura celestial|h|gue|Salto con tajo hacia arriba.|Voladores, cabezas y puntos altos.|Hay que cargarlo.|r4+Skyward Sunder
indom|Indomitable Lash|Azote indomable|h|gue|Un golpe cargado devastador.|Jefes tumbados y el estado de Blood Pact.|Lento si no llevas nada que acorte la carga.|r7+Savage Lash
razing|Razing Sweep|Barrido arrasador|h|gue|Giro que corta a todos los de alrededor.|Hordas.|Es la que pide Razing Ruin.|r4+Rending Sweep
dstrike|Diluvian Strike|Golpe diluviano|h|gue|Salto y caída con todo el peso.|Desde sitios altos.|Es la que pide Diluvian Tremor.|r7+Surging Strike
windst|Windstorm Slash|Tajo vendaval|h|gue|Giros cada vez más rápidos si llevas el ritmo.|Enemigos grandes que no se mueven.|Pide ritmo y espacio.|r9+Gale Slash
rlunge|Ravening Lunge|Arremetida voraz|h|gue|Cargas de frente y ensartas. Contra una pared hace más daño.|Pasillos y cuevas.|En campo abierto pierde fuerza.|r5+Goring Lunge
twrath|Tidal Wrath|Ira de la marea|h|gue|Contraataque brutal si te pegan justo al activarla.|Golpes que se ven venir.|Contra enemigos rápidos cuesta. Es la que pide Tidal Rage.|r8+Tidal Fury
inspir|Inspirit|Segundo aliento|h|gue|Te quitas fuego, congelación, sueño, silencio e inconsciencia.|Jugar sin mago.|Ocupa un hueco de daño.|r6+Revivify
roar|Roar|Rugido|h|gue|Atraes a los enemigos con un grito.|Proteger a los de atrás.|Mejor con mucha vida.|r5+Bellow
catap|Catapult Launch|Catapulta|h|gue|Lanzas a un aliado desde los hombros.|Que un peón se suba a un jefe.|Con la máquina, se aprovecha poco.|r6+Ladder Launch
cleave|Steel Cleave|Hendidura de acero|ho|gue|Avanzas arando el suelo y acabas con un tajo hacia arriba. Recibes menos daño mientras.|Acercarte a un jefe sin parar.|Es la que pide Titanic Cleave.|ob+Iron Cleave
arcm|Arc of Might|Arco de poder|hm|gue|Toda tu fuerza en un solo golpe.|Rematar a un jefe tumbado.|Gasta todo el aguante y corta Blood Pact.|Maestra del Guerrero: libro Champion's Fable.
offri|Devout Offringe|Ofrenda devota|h|due|Levantas objetos o enemigos pequeños y los lanzas al más cercano.|Sitios con barriles y rocas.|Depende de lo que haya cerca.|r5+Humble Offringe
heven|Unto Heven|Hacia el cielo|h|due|Mandas lejos a los enemigos pequeños. A los grandes les das un buen golpe.|Quitarte gente de encima.|Los que salen volando no dan experiencia ni botín.|r7+Unto Skie
schar|Moment's Charge|Carga instantánea|h|due|Carga al máximo Forbeding Bolt al instante.|Aturdir y saltar encima enseguida.|Cuesta vida y aguante.|r9+Swift Charge
seching|Seching Storm|Tormenta buscadora|h|due|Hojas mágicas que vuelan solas hacia el enemigo mientras haces otra cosa.|Sumar daño sin parar.|Cada hoja pega poco.|r4+Seching Blade
supr|Suffocating Shroud|Sudario asfixiante|h|ilu|Humo amplio que atrae a los enemigos hacia tu simulacro, o hacia ti si no lo hay.|El centro de toda build de Ilusionista.|Sin simulacro, te los echas encima.|r4+Sweeping Shroud
binde|Binding Effigy|Efigie vinculante|h|ilu|Lanzas el simulacro y posee a un enemigo.|Volver a un enemigo contra los suyos.|Si falla, el simulacro desaparece.|r8+Latching Effigy
falar|Fragrant Alarum|Alarma fragante|h|ilu|Te avisa de los enemigos que hay cerca.|Explorar.|No ayuda en combate.|r9+Scented Alarum
tterr|Tricky Terrace|Terraza tramposa|h|ilu|Hasta dos plataformas falsas en el aire.|Que los enemigos se tiren al vacío.|Los jefes de Norgan ya no pican.|r7+Fickle Floor
idivi|Illusive Divider|Muro ilusorio|h|ilu|Hasta dos muros falsos que tapan la vista y el paso.|Separar grupos.|No hace daño.|r4+Delusory Screen
aroma|Aromatic Resurgence|Resurgir aromático|h|ilu|Tus peones pegan mucho más y siguen en pie aunque se queden sin vida.|La forma de hacer daño del Ilusionista.|Les va quitando vida mientras dura.|r5+Aromatic Rally
visit|Visitant Aura|Aura visitante|h|ilu|Tu espíritu sale del cuerpo y explora sin que lo vean.|Mirar qué hay más adelante.|Tu cuerpo se queda solo.|r6+Espial Incense
rousi|Rousing Aroma|Aroma enardecedor|ho|ilu|Da más Fuerza a tus peones y hace que los poseídos vayan a por ellos.|Peones fuertes cuerpo a cuerpo.|Los enemigos van contra tus peones.|ob+Diverting Fume
vapor|Vitalizing Vapor|Vapor vivificante|ho|ilu|Devuelve vida al simulacro desde lejos.|Combates largos sin perder el simulacro.|Se paga con tu vida.|ob+Curing Cloud
pommel|Dream Giant's Pommel|Pomo del gigante onírico|ho|ilu|Brazos gigantes ilusorios que hacen tambalearse a todos.|Parar a un jefe enorme.|No hace daño.|Obelisco del Ilusionista, 5.000 puntos.
delus|Dragon's Delusion|Delirio de dragón|hm|ilu|Un dragón falso que asusta, hace tropezar y espanta.|Ganar tiempo contra jefes.|No hace daño y gasta mucho aguante.|Maestra del Ilusionista: libro Theurgist's Rite.
rearm|Rearmament|Rearme|h|ada|Cambias de arma al instante.|Sin ella no hay Adalid: es la que da sentido a la vocación.|Ocupa un hueco.|Maestra del Adalid: libro Grandmaster's Path.
brupt|Fanged Rupture|Ruptura de colmillos|hr|lad|Grieta de colmillos con más explosiones y más daño.|Daño directo sin trepar.|Sale al azar.|+Fanged Rift
ekill|Effortless Kill|Muerte sin esfuerzo|hr|lad|Muerte magistral con más golpes y más margen para acertar.|Contraataques.|Sale al azar.|+Masterful Kill
shear|Shearing Wind|Viento segador|hr|lad|El segundo corte pega más y puedes derribar al enemigo.|Moverte pegando.|Sale al azar.|+Cutting Wind
detdash|Detonate and Dash|Detonar y huir|hr|lad|Al soltarte del enemigo dejas una explosión y sales lejos.|Trepar jefes.|Sale al azar.|+Draw and Quarter
bidole|Bataille Lich|Lich de batalla|hr|due|La sombra dura más, llega más lejos y acaba con un golpe fuerte.|Pegar más sin arriesgar.|Sale al azar.|+Bataille Idole
flete|Seching Flete|Flota buscadora|hr|due|Más hojas mágicas, y atraviesan a varios.|Grupos.|Sale al azar.|+Seching Storm
balist|Magike Sperebaliste|Balista de lanza|hr|due|El cañón de lanza explota al chocar y lanza a los pequeños.|Builds de control.|Sale al azar.|+Magike Speregonne
whitout|Sagittate Whiteout|Ventisca de saetas|hr|arm|El alud no se corta: pulsando sigues soltando flechas mágicas.|Jefes tumbados. Es tu mayor daño.|Gasta mucho aguante. Sale al azar.|+Sagittate Avalanche
glacial|Glacial Bolt|Saeta glacial|hr|arm|Carga antes y, cargada del todo, atraviesa a varios.|Tumbar enemigos en fila.|Sale al azar.|+Arctic Bolt
snare|Shadesnare Bolt|Saeta trampa de sombra|hr|arm|Ralentiza también a los que estén cerca del objetivo.|Controlar grupos.|Sale al azar.|+Shadefetter Bolt
shock|Shockchain Stake|Estaca de descarga|hr|arm|Las estacas de rayo también suman inconsciencia.|Aturdir jefes.|Sale al azar.|+Boltchain Stake
fortar|Fortifying Arrow|Flecha fortificante|hr|arm|Cura o levanta a más peones a la vez y los deja más duros.|Jugar de apoyo.|Sale al azar.|+Recovery Arrow
gbront|Grand Brontide|Rugido supremo|hr|hec|Látigo de rayo con más daño y cada vez más rápido.|La build del trueno.|Sale al azar.|+High Brontide
gdecan|Grand Decanter|Drenaje supremo|hr|hec|Roba vida también a los de alrededor y te vacía el medidor de pérdida.|Aguantar sin mago.|Hay que quedarse quieto. Sale al azar.|+High Decanter
gspell|Grand Spellhold|Reserva suprema|hr|mag hec|Guardar un hechizo ya no frena tu aguante ni cuesta más soltarlo.|Conjuros largos.|Sale al azar.|+High Spellhold
gsala|Grand Salamander|Salamandra suprema|hr|hec|El fuego lanza a los pequeños y rebrota.|Norgan.|Sale al azar.|+High Salamander
ghagol|Grand Hagol|Ventisca suprema|hr|hec|Añade esquirlas: más daño y más congelación.|Con el efecto Ice Elemental.|En Norgan muchos resisten el hielo. Sale al azar.|+High Hagol
gseism|Grand Seism|Seísmo supremo|hr|hec|Más columnas y deja rocas que puedes lanzar.|Enemigos que resisten la magia.|Sale al azar.|+High Seism
solace|Argent Solace|Consuelo argénteo|hr|mag|La cura gradual dura más y acelera el aguante.|El mejor apoyo del grupo.|Sale al azar.|+Argent Succor
epact|Elemental Pact|Pacto elemental|hr|mag|La afinidad de fuego, hielo o rayo pasa a todo el grupo.|Grupos con varios cuerpo a cuerpo.|Sale al azar.|+una de las tres Affinity
ghalid|Grand Halidom|Reliquia sagrada suprema|hr|mag|Quita todos los estados, hasta petrificación y control mental.|Medusas y Norgan.|Sale al azar.|+High Halidom
deific|Deific Bolt|Saeta divina|hr|mag|Más espíritus, y sus disparos atraviesan a varios.|Mago que ataca.|Sale al azar.|+Exalted Bolt
torna|Tornadic Strike|Golpe tornado|hr|luc|Golpe huracán con más alcance y más daño.|Abrir combate.|Sale al azar.|+Hurricane Strike
cloudf|Cloudfall Strike|Golpe desde las nubes|hr|luc|Tajos arriba y abajo que castigan a los que están en el aire.|Voladores.|Sale al azar.|+Cloudward Slash
evisc|Eviscerating Skewer|Ensarte visceral|hr|luc|Más estocadas y más rápidas. Los pequeños no se escapan.|Jefes tumbados.|Sale al azar.|+Gutting Skewer
corks|Corkscrew Arrow|Flecha sacacorchos|hr|arq|Más golpes por flecha y explota al final.|Grupos y puntos débiles.|Sale al azar.|+Spiral Arrow
myriad|Myriad Shot|Disparo infinito|hr|arq|Aún más flechas seguidas.|Daño constante en movimiento.|Sale al azar.|+Manifold Shot
stamp|Stampede Shot|Disparo estampida|hr|arq|Abanico con muchas más flechas.|Grupos, y enemigos enormes de cerca.|Sale al azar.|+Cascade Shot
eagle|Eagle Arrow|Flecha del águila|hr|arq|Flecha del milano con más disparos.|Enemigos que se te pegan.|Sale al azar.|+Kite Arrow
rruin|Razing Ruin|Ruina arrasadora|hr|gue|Barrido con golpes de más.|Hordas y jefes.|Sale al azar.|+Razing Sweep
dtrem|Diluvian Tremor|Temblor diluviano|hr|gue|La caída daña alrededor y levanta a los pequeños.|Grupos.|Sale al azar.|+Diluvian Strike
rcoil|Ravening Coil|Espiral voraz|hr|gue|Más daño contra paredes y puedes acabar girando.|Cuevas.|Sale al azar.|+Ravening Lunge
tcleave|Titanic Cleave|Hendidura titánica|hr|gue|Remate hacia arriba con más golpes y más daño.|Jefes grandes.|Sale al azar.|+Steel Cleave
deffig|Dwelling Effigy|Efigie moradora|hr|ilu|Posees sin tener simulacro, no se pierde al fallar y aguanta más.|La base del Ilusionista de Norgan.|Sale al azar.|+Binding Effigy
ffacad|Figmental Facade|Fachada imaginaria|hr|ilu|Hasta tres muros falsos.|Partir grupos.|Sale al azar.|+Illusive Divider
gauze|Gliding Gauze|Gasa flotante|hr|ilu|El simulacro no pierde vida durante un rato.|Combates largos.|Sale al azar.|+Vitalizing Vapor
bbrid|Beguiling Bridge|Puente engañoso|hr|ilu|Hasta tres plataformas falsas.|Tirar enemigos al vacío.|Los jefes de Norgan ya no pican. Sale al azar.|+Tricky Terrace
palar|Pungent Alarum|Alarma penetrante|hr|ilu|Detecta también Seeker's Tokens, Ducados de Norgan, obeliscos y peones con dracoplaga.|Buscar coleccionables.|No ayuda en combate. Sale al azar.|+Fragrant Alarum
aggrec|Aggressive Recovery|Recuperación agresiva|hr|*|Al hacer daño puedes recuperar vida.|Armas rápidas, que tiran más veces.|Cuánto y cada cuánto depende del arma.|
frenzy|Battle Frenzy|Frenesí de batalla|hr|*|Haces más daño, pero también lo recibes. Va del I al IV.|Quien esquiva casi todo, o con mucha vida.|A nivel IV te tumban muy rápido.|
blight|Blighting Strike|Golpe infecto|hr|*|Cada golpe suma veneno.|Jefes con mucha vida.|Los no muertos ni se enteran.|
chaotic|Chaotic Strike|Golpe caótico|hr|luc lad arq gue due ilu ada|El daño físico puede congelar, quemar, dormir o silenciar.|Dagas y otras armas rápidas.|No sale en bastón, archibastón ni arco mágico.|
forcef|Forceful Strikes|Golpes contundentes|hr|*|Más poder de derribo.|Tumbar jefes.|No sube el daño.|
frosted|Frosted Edge|Filo escarchado|hr|*|Tu arma lleva hielo siempre.|Enemigos de fuego y del desierto.|En Norgan casi todo resiste el hielo.|
knock|Knockout Strike|Golpe noqueador|hr|*|Tus golpes pueden dejar inconsciente.|Armas rápidas.|Los jefes resisten mucho.|
cabom|Abomination Counter|Contra abominaciones|hr|*|Más daño a abominaciones. Hasta nivel III.|Si sabes a qué vas.|Contra lo demás, nada.|
cbeast|Beast Counter|Contra bestias|hr|*|Más daño a lobos, ogros, minotauros, gigantes y quimeras. Hasta nivel II.|Mucho bicho de Norgan.|Contra lo demás, nada.|
ccorr|Corrupted Foe Counter|Contra corrompidos|hr|*|Más daño a los corrompidos por la Salmuera. Hasta nivel III.|Mundo sin amarras.|Contra lo demás, nada.|
cdemon|Demon Counter|Contra demonios|hr|*|Más daño a demonios. Hasta nivel III.|El tramo final de Norgan.|Contra lo demás, nada.|
chuman|Humanoid Counter|Contra humanoides|hr|*|Más daño a cíclopes, goblins, rezagados y beorcanos. Hasta nivel II.|Los beorcanos, que son los que sueltan botín para tasar.|Contra lo demás, nada.|
csaur|Saurian Counter|Contra saurios|hr|*|Más daño a saurios. Hasta nivel II.|Zonas de agua.|Contra lo demás, nada.|
cwing|Winged Beast Counter|Contra bestias aladas|hr|*|Más daño a grifos y arpías. Hasta nivel II.|Voladores.|Contra lo demás, nada.|
cspir|Spirit Counter|Contra espíritus|hr|*|Más daño a seres de otro mundo. Hasta nivel II.|Fantasmas y liches.|Contra lo demás, nada.|
vertig|Vertiginous Strike|Golpe vertiginoso|hr|due|Los remates de Winding Cut pegan más girando a tope.|Pelear pegado con la lanza.|Hay que mantener el giro.|
exburst|Extended Burst|Estallido extendido|hr|due|El estallido mágico de Magike Cut pega más y llega más lejos.|Usar el ataque básico a menudo.|Solo cuenta para esa habilidad básica.|
nimble|Nimble Tread|Paso ágil|hr|lad|Trepas más rápido con dagas.|Ladrón de bombas.|Solo al trepar.|
escal|Piercing Escalade|Escalada perforante|hr|lad|Más daño mientras estás agarrado a un enemigo.|Ladrón de bombas.|Solo agarrado.|
mchain|Mighty Chain|Cadena poderosa|hr|gue|Mighty Sweep pega más y encadena mejor con Chain of Blows.|El estado de Blood Pact.|Pide tener Chain of Blows.|
swift|Swift Strike|Golpe veloz|hr|gue|Los ataques cargados tardan menos. Hasta nivel II.|Todo Guerrero.|Con Blood Pact despierto sobra: ya no hay carga.|
empale|Improved Empale|Empalar mejorado|hr|luc|Empale pega más.|Quien use mucho esa básica.|Solo cuenta para ella.|
breakn|Breakneck Toss|Lanzada frenética|hr|luc|Tusk Toss carga antes y pega más.|Enemigos pequeños.|Solo cuenta para esa habilidad.|
debil|Debilitating Bolts|Saetas debilitantes|hr|arm|Más inconsciencia, fuego y congelación con el arco mágico.|Hielo que persigue y orbe de fuego.|Los jefes resisten mucho.|
restor|Restorative Bolts|Saetas restauradoras|hr|arm|Tus habilidades de Arquero mágico curan más.|Jugar de apoyo.|No sube el daño.|
riotm|Riotous Magick|Magia desatada|hr|due arm mag hec ada|A veces un hechizo pega muchísimo más.|Quien suelta muchos proyectiles mágicos.|Depende de la suerte.|
crit|Critical Shot|Disparo crítico|hr|arq|Más daño a puntos débiles con arco.|Apuntar bien.|Si no das en el punto débil, nada.|
fullb|Full Bend|Tensado completo|hr|arq|Puncture Dart pega más.|Disparar cargado con la básica.|Solo cuenta para ella.|
exrec|Extended Recovery|Recuperación extendida|hr|mag|La cura básica, Anodyne, dura más.|Todo Mago que cure.|No sube el daño.|
fortinv|Fortified Invocation|Invocación fortificada|hr|mag hec|Conjurando recibes menos daño y cuesta más tumbarte.|Conjuros largos.|Solo mientras conjuras.|
ebolt|Enhanced Burst|Estallido mejorado|hr|hec|Bursting Bolt tumba más. En su versión buena también pega más.|Usar la básica entre hechizos.|Solo cuenta para ella.|
perdur|Perdurable Illusion|Ilusión perdurable|hr|ilu|Tus simulacros aguantan más.|Todo Ilusionista.|No hace daño.|
tome|Phantasmal Tome|Tomo fantasmal|hr|ilu|Los grimorios a veces no se gastan.|La única forma de hacer daño tú mismo.|Necesitas grimorios.|
pcount|Punishing Counter|Contra castigadora|hs|luc|Tajo vengativo que lanza por los aires a los pequeños.|Contraataques.|Sale al azar.|+Vengeful Slash
batter|Battering Shield|Escudo ariete|hs|luc|Los golpes de escudo hacen mucho más daño.|Shield Pummel.|Sin golpes de escudo no hace nada.|
thaw|Thawing Shield|Escudo deshelador|hs|luc|Si paras un aliento de hielo, no te congela.|Los dragones de Norgan.|Solo contra hielo.|
endef|Enduring Defense|Defensa duradera|hs|luc|Cubrirte gasta menos aguante.|Todo Luchador que se cubra.|No sube el daño.|
dstri|Deflect Strike|Golpe tras desvío|hs|luc|Tras un desvío perfecto, tu siguiente golpe pega más.|Shield Precision, que desvía sola.|Pide desviar.|
dimp|Deflected Impact|Impacto desviado|hs|luc|El desvío perfecto daña al que te ataca.|Shield Precision, que desvía sola.|Pide desviar.|
fward-b|Fiendish Ward|Protección contra lo maligno|pa/cu|*|Menos daño mágico de seres malignos. Hasta nivel III.|El final de Norgan.|Contra lo demás, nada.|
fire-c|Fire Resistance|Resistencia al fuego|pa/ca|*|Menos daño de fuego. Hasta nivel II.|Dragones y Molten Gauntlet.|En Norgan sirve poco.|
fire-b|Fire Resistance|Resistencia al fuego|pa/cu|*|Menos daño de fuego. Hasta nivel II.|Dragones y Molten Gauntlet.|En Norgan sirve poco.|
fire-l|Fire Resistance|Resistencia al fuego|pa/pi|*|Menos daño de fuego. Hasta nivel II.|Dragones y Molten Gauntlet.|En Norgan sirve poco.|
ice-c|Ice Resistance|Resistencia al hielo|pa/ca|*|Menos daño de hielo. Hasta nivel II.|Todo Norgan.|Fuera de Norgan sirve poco.|
ice-b|Ice Resistance|Resistencia al hielo|pa/cu|*|Menos daño de hielo. Hasta nivel II.|Todo Norgan.|Fuera de Norgan sirve poco.|
ice-l|Ice Resistance|Resistencia al hielo|pa/pi|*|Menos daño de hielo. Hasta nivel II.|Todo Norgan.|Fuera de Norgan sirve poco.|
lig-c|Lightning Resistance|Resistencia al rayo|pa/ca|*|Menos daño de rayo. Hasta nivel II.|Quimeras y grifos.|Muy concreto.|
lig-b|Lightning Resistance|Resistencia al rayo|pa/cu|*|Menos daño de rayo. Hasta nivel II.|Quimeras y grifos.|Muy concreto.|
lig-l|Lightning Resistance|Resistencia al rayo|pa/pi|*|Menos daño de rayo. Hasta nivel II.|Quimeras y grifos.|Muy concreto.|
hp-b|Health Boost|Más salud|pa/cu|*|Más vida máxima. Hasta nivel III.|Todas.|Ninguna.|
hp-l|Health Boost|Más salud|pa/pi|*|Más vida máxima. Hasta nivel III.|Todas. Se suma a la del cuerpo.|Ninguna.|
st-b|Stamina Boost|Más aguante|pa/cu|*|Más aguante máximo. Hasta nivel III.|Todas. Es la alternativa sana a Gigantus's Vim.|Sube menos que Gigantus's Vim.|
st-l|Stamina Boost|Más aguante|pa/pi|*|Más aguante máximo. Hasta nivel III.|Todas. Se suma a la del cuerpo.|Sube menos que Gigantus's Vim.|
sla-c|Slashing Resistance|Resistencia al corte|pa/ca|*|Menos daño de cortes. Hasta nivel II.|Todas.|Nada contra golpes ni magia.|
sla-b|Slashing Resistance|Resistencia al corte|pa/cu|*|Menos daño de cortes. Hasta nivel II.|Todas.|Nada contra golpes ni magia.|
str-c|Striking Resistance|Resistencia al golpe|pa/ca|*|Menos daño de golpes. Hasta nivel II.|Enemigos grandes.|Nada contra cortes ni magia.|
str-b|Striking Resistance|Resistencia al golpe|pa/cu|*|Menos daño de golpes. Hasta nivel II.|Enemigos grandes.|Nada contra cortes ni magia.|
advap|Adventurous Appetite|Apetito aventurero|pa/ca|*|La comida en mal estado no te envenena y te cura, a ti y algo al grupo.|Con Carnivore y filetes podridos.|Hay que llevar comida.|
arcane|Arcane Wisdom|Sabiduría arcana|pa/ca|*|Los grimorios pueden pegar mucho más y sus mejoras llegan a todo el grupo.|Ilusionista con grimorios.|Sin grimorios no hace nada.|
carni|Carnivore|Carnívoro|pa/ca|*|Al comer carne, dejas de gastar aguante un rato.|Quien gasta aguante sin parar.|Hay que comer a menudo.|
cush|Cushioned Fall|Caída amortiguada|pa/ca|*|Mucho menos daño al caer.|Explorar y builds aéreas.|En combate normal, nada.|
desp|Desperate Evasion|Evasión desesperada|pa/ca|*|Si estás en el suelo, los golpes se reparten entre el grupo.|Quien cae mucho.|Lo pagan tus peones.|
ejump|Enhanced Jump|Salto mejorado|pa/ca|*|Saltas más y tus ataques físicos a distancia o en el aire pueden pegar más.|Arquero y Duelista aéreo.|No cuenta para hechizos.|
imper|Imperiled Reflexes|Reflejos en apuros|pa/ca|*|A veces te recuperas al instante cuando te desequilibran.|Todas.|Depende de la suerte.|
effic|Improved Efficacy|Eficacia mejorada|pa/ca|*|Los objetos de vida y aguante curan algo más.|Jugar sin mago.|Poca diferencia.|
morrec|Moribund Recovery|Recuperación agónica|pa/ca|*|Te levantas antes cuando estás a punto de morir.|Quien cae mucho.|No evita caer.|
aura|Provoking Aura|Aura provocadora|pa/ca|*|Los enemigos van más a por ti.|Luchador y Guerrero con mucha vida.|Mala idea si eres frágil.|
relic|Relic Hunter|Cazador de reliquias|pa/ca|*|A veces consigues botín de más para tasar.|Mientras buscas equipo.|No ayuda a ganar el combate.|
anim|Animated Recovery|Recuperación animada|pa/cu|*|Sales antes de sueño, congelación e inconsciencia.|Norgan.|Solo si te afectan.|
bret|Blighted Retort|Réplica infecta|pa/cu|*|Si estás envenenado, tus golpes envenenan.|Muy raro de aprovechar.|Tienes que estar envenenado.|
bols|Bolstered Outset|Comienzo reforzado|pa/cu|*|Más defensas al empezar el combate.|Combates cortos.|Dura poco.|
breath|Breath Resistance|Resistencia al aliento|pa/cu|*|Menos daño y menos estados de los alientos.|Dragones.|Muy concreto.|
elus|Elusive|Escurridizo|pa/cu|*|Te sueltas antes de los agarres.|Luchador, porque los agarres atraviesan su escudo.|Solo si te agarran.|
equan|Equanimity|Ecuanimidad|pa/cu|*|Si te encadenan golpes, cada uno duele menos.|Cuerpo a cuerpo.|Nada si no te tambaleas.|
fsoul|Frozen Soul|Alma helada|pa/cu|*|Anula el granizo, a veces la magia, y baja el daño de los dragones.|Los dragones de Norgan.|Fuera de ahí rinde menos.|
ftherm|Full Thermal|Térmica completa|pa/cu|*|Pone tu abrigo al máximo.|Explorar Norgan sin pensar en la ropa.|En combate no hace nada.|
hail|Hailproof|A prueba de granizo|pa/cu|*|El granizo no te hace daño.|Norgan.|Solo eso.|
odds|Improved Odds|Contra todo pronóstico|pa/cu|*|Más defensa si te rodean cinco o más.|Hordas.|Contra jefes solos, nada.|
intact|Intact Fortitude|Entereza intacta|pa/cu|*|Menos daño con la vida llena.|A distancia o con cura constante.|En cuanto te rozan, se va.|
molten|Molten Spirit|Espíritu fundido|pa/cu|*|Abrigo al máximo, sin daño de granizo ni de fuego.|Molten Gauntlet, y Hojas de la pira.|Recibes más daño de rayo.|
morfr|Moribund Frenzy|Frenesí agónico|pa/cu|*|Con poca vida, todo te sube mucho un rato.|Quien juega al límite.|Vivir con poca vida.|
prone|Prone Defense|Defensa en el suelo|pa/cu|*|La mitad de daño cuando estás en el suelo.|Quien cae mucho.|Nada si no te tumban.|
resil|Resilient|Resistente|pa/cu|*|Un golpe que te mataría de una te deja con un hilo de vida.|Vocaciones frágiles.|Solo salva de golpes mayores que toda tu vida.|
shadowb|Shadowbound|Ligado a la sombra|pa/cu|*|Más defensas de noche y a oscuras.|Cuevas y noche.|A la luz, tienes menos.|
wknight|Wicked Knight|Caballero maligno|pa/cu|*|Los ataques cargados de cerca van más rápido y recibes algo menos de los malignos.|Guerrero.|A distancia no cuenta.|
airb|Airborne Reflexes|Reflejos en el aire|pa/pi|*|Menos daño cuando te dan en el aire.|Duelista aéreo.|En el suelo, nada.|
climb|Climber's Agility|Agilidad de escalador|pa/pi|*|Trepar gasta menos aguante.|Ladrón de bombas.|Solo al trepar.|
caperl|Endless Caper|Brinco sin fin|pa/pi|*|Saltar corriendo no gasta aguante.|Explorar.|En combate, poco.|
grip|Enduring Grip|Agarre duradero|pa/pi|*|Agarrarte a enemigos gasta menos aguante.|Ladrón y quien trepe.|Solo agarrado.|
edash|Extended Dash|Carrera extendida|pa/pi|*|Correr gasta menos aguante.|Todas, para moverse.|No ayuda en combate parado.|
hill|Hill Strider|Andacolinas|pa/pi|*|No pierdes velocidad en cuestas.|Norgan, todo cuestas.|Solo movimiento.|
homing|Homing Instinct|Instinto de regreso|pa/pi|*|Puedes usar piedras de retorno en plena ventisca.|Norgan.|Comodidad, no combate.|
iceel|Ice Elemental|Elemental de hielo|pa/pi|*|Abrigo al máximo, más daño de magia de hielo y muchas más defensas con mal tiempo.|Hechicero y Arquero mágico de hielo.|Sin ventisca pierde la mitad.|
leap|Leaping Strike|Golpe saltarín|pa/pi|*|Los ataques normales pegan más saltando.|Duelista, Luchador, Ladrón.|No cuenta para habilidades.|
foil|Snatching-Beast's Foil|Burlaladrones|pa/pi|*|Pesas una categoría menos y no te roban. En su versión buena, dos.|Armas y armaduras pesadas.|Si ya vas ligero, no notas nada.|
spfeint|Spectral Feint|Finta espectral|pa/pi|*|A veces el daño físico no te afecta.|Quien tiene vida de sobra.|Te baja la vida máxima.|
surv-l|Survival Instinct|Instinto de supervivencia|pa/pi|*|El medidor de pérdida se llena mucho más despacio.|Blood Pact. Se suma al del cuerpo.|La wiki solo lo lista en el cuerpo, pero una build lo enseña puesto en unas piernas.|
wrider|Wind Rider|Jinete del viento|pa/pi|*|Con viento a favor saltas más y pegas más en el aire.|Duelista aéreo.|Depende del viento.|
ambus|Ambuscade|Emboscada|au|*|Más daño a enemigos que no están en guardia.|Arquero y Ladrón que empiezan escondidos.|En pleno combate, nada.|r2 arq
amelio|Amelioration|Mejoría|au|*|Tus peones caídos se levantan antes.|Arquero mágico y Mago de apoyo.|Si no caen, sobra.|r9 arm
avid|Avidity|Avidez|au|*|Trepas más rápido.|Ladrón de bombas.|Solo al trepar.|r9 arq
catal|Catalysis|Catálisis|au|*|Más daño cuando aciertas la debilidad elemental.|Quien puede cambiar de elemento.|Si no atacas su debilidad, nada.|r8 hec
convey|Conveyance|Acarreo|au|*|Te mueves más rápido cargando cosas.|Misiones de transportar.|En combate, nada.|r2 due
detect|Detection|Detección|au|*|Aviso con luz y sonido de Seeker's Tokens y trozos de Piedra vital.|Buscar coleccionables.|En combate, nada.|r2 ilu
dilig|Diligence|Diligencia|au|*|Te levantas antes del suelo.|Quien cae mucho.|No evita caer.|r9 luc
dominion|Dominion|Dominación|au|*|Sujetas a los enemigos más rato.|Luchador y Guerrero que agarran.|Muy concreto.|r8 luc
dynam|Dynamism|Dinamismo|au|*|El peso te frena menos.|Guerrero y armaduras pesadas.|Si vas ligero, sobra.|r9 ada
enligh|Enlightenment|Iluminación|au|*|A veces sale un objeto de más al combinar.|Preparar curas.|En combate, nada.|r4 ilu
fugac|Fugacity|Fugacidad|au|*|Menos emboscadas al acampar y en carro.|Viajar.|En combate, nada.|r6 ilu
impact|Impact|Impacto|au|*|Empujas y tiras con más fuerza al agarrar.|Tumbar cíclopes a mano.|Muy concreto.|r4 gue
interv|Intervention|Intervención|au|*|Los estados te duran menos.|Norgan, por la congelación.|Si llevas un mago que limpie, sobra.|r6 mag
lethal|Lethality|Letalidad|au|*|Más daño a puntos débiles.|Todas las que hacen daño, sobre todo a distancia.|Hay que apuntar.|r8 arq
obfus|Obfuscation|Ofuscación|au|*|Cuesta más que te vean fuera de combate.|Pasar de largo.|En combate, nada.|r8 ilu
opul|Opulence|Opulencia|au|*|Más oro en las bolsas.|Ahorrar.|En combate, nada.|r4 due
perpet|Perpetuation|Perpetuación|au|*|Las mejoras y encantamientos duran más.|Mago, Ilusionista y quien reciba afinidades.|Sin mejoras activas, nada.|r8 mag
pertin|Pertinacity|Pertinacia|au|*|Rompes mejor la guardia.|Enemigos con escudo.|Muy concreto.|r6 gue
poise|Poise|Aplomo|au|*|Soltarte de un agarre gasta menos.|Luchador, por los agarres.|Muy concreto.|r6 lad
prolif|Prolificity|Prolijidad|au|*|Los enemigos pequeños sueltan más cosas.|Buscar materiales.|En combate, nada.|r6 arm
radian|Radiance|Resplandor|au|*|El farol gasta menos y alumbra más.|Cuevas y noche.|En combate, nada.|r6 arq
reful|Refulgence|Refulgencia|au|*|Más cristales de falla.|Tasar mucho con Jiera, que cobra en ellos.|En combate, nada.|r8 due
stasis|Stasis|Estasis|au|*|La comida y los objetos tardan más en estropearse.|Llevar carne fresca.|La build de carne podrida quiere justo lo contrario.|r4 hec
thew|Thew|Musculatura|au|*|Puedes cargar 10 kg más.|Guerrero y quien lleva armadura pesada.|Si vas ligero, sobra.|r6 luc
vorac|Voracity|Voracidad|au|*|Recuperas algo de aguante al rematar enemigos.|Grupos.|Contra un jefe solo, nada.|r4 arm
allure|Allure|Encanto|au|*|Caes mejor a la gente.|Romances y favores.|En combate, nada.|r9 ilu
advert|Treatise on Advertence|Tratado de la advertencia|au|*|Los objetos que sueltan los enemigos salen en el minimapa.|Buscar materiales.|En combate, nada.|Cofre grande de la Fortaleza Beorcana de Norgan. Pide las dos mitades de la Beorcan Twinned Key.
fortu|Treatise on Fortuity|Tratado de la fortuna|au|*|Más oro en cofres y más carne de animales.|Ahorrar, y builds que comen carne.|En combate, nada.|Cofre grande de la Fortaleza Beorcana de Norgan. Pide las dos mitades de la Beorcan Twinned Key.
lupin|Treatise on Lupinity|Tratado del lobo|au|*|Correr y saltar gasta menos si vas con el lobo.|Explorar Norgan con Freki.|Sin el lobo, nada.|Misiones de los lobos Freki y Skoll, en Norgan.
allev|Ring of Alleviation|Anillo de alivio|an|*|Los estados se acumulan la mitad.|Quien no lleva mago.|No sube el daño.|Lo suelta el Mal de ojo (Evil Eye).
frostb|Frostbright Ring|Anillo escarcha viva|an|*|No te congelas y el frío no te baja el aguante.|Norgan entero.|Fuera del frío, nada.|Búsqueda del tesoro de Hal: cuatro postes en el nevazal y una cueva junto al Paso de las avalanchas.
acclam|Ring of Acclamation|Anillo de aclamación|an|*|+200 de vida máxima.|Vocaciones frágiles.|Nada más que eso.|Cofres y, muy raro, minotauros y liches.
exult|Ring of Exultation|Anillo de júbilo|an|*|Algo más de vida máxima.|Al principio.|Ring of Acclamation da más.|Misión Medicament Predicament, en Melve.
accru|Ring of Accrual|Anillo de acopio|an|*|Puedes cargar algo más de peso.|Armaduras pesadas al empezar.|Ring of Profusion da más.|Misión An Unsettling Encounter y Bjorn's Armory, en Vernworth.
profu|Ring of Profusion|Anillo de profusión|an|*|Puedes cargar bastante más peso.|Guerrero con armadura pesada.|No sube el daño.|Cofre al final del acantilado, al este de Ancient Battleground.
aggre|Ring of Aggression|Anillo de agresión|an|*|Más Fuerza.|Las que pegan con el arma.|Inútil en magia pura.|Dudley, en Melve.
brawn|Ring of Brawn|Anillo de musculatura|an|*|Más Fuerza cuanto menos peso lleves.|Ladrón y Arquero ligeros.|Con armadura pesada pierde el efecto.|Cofre en Sandspire Den, al sur de Battahl, y afinidad con Beren.
predom|Ring of Predominance|Anillo de predominio|an|*|Más Fuerza con la vida llena.|Arquero y quien esquiva todo.|Al primer golpe se va.|La wiki no dice dónde sale.
recomp|Ring of Recompense|Anillo de recompensa|an|*|Más Fuerza con poca vida.|Quien juega al límite.|Vivir con poca vida.|Cofre en Tomb of Renu'Lebarr.
requi|Ring of Requital|Anillo de desquite|an|*|Más Fuerza un rato tras desviar un golpe.|Luchador con Shield Precision, que desvía sola.|Sin desviar, nada.|Sobre una lápida, en Trembling Hollow.
proxi|Ring of Proximity|Anillo de cercanía|an|*|El arco pega más cuanto más cerca estás.|Arquero que se arrima.|Contradice disparar desde lejos. Solo sube la Fuerza: el arco mágico no la usa.|Cofre entre Vernworth y Sacred Arbor.
projec|Ring of Projection|Anillo de proyección|an|*|Más daño con proyectiles.|Arquero.|No está confirmado si cuenta para las flechas mágicas.|Cofre escondido en Daemons' Corral, de los Ritos perdidos.
skuld|Ring of Skullduggery|Anillo de alevosía|an|*|Más daño por la espalda.|Ladrón, y Arquero con un peón que atraiga.|De frente, nada.|Cofre escondido en Volcanic Island y misión The Jadeite Orb.
dragb|Ring of Dragonsbane|Anillo contra dragones|an|*|Más daño a todos los dragones.|Dragones de Norgan.|Contra lo demás, nada.|Lo sueltan dragones y dracos. También en el piso oculto de Shrouded Warren.
exorc|Ring of Exorcism|Anillo de exorcismo|an|*|Más daño a seres de otro mundo.|Fantasmas y liches.|Contra lo demás, nada.|Piso oculto de Shrouded Warren: el suelo se rompe si vas «Muy pesado».
audac|Ring of Audacity|Anillo de audacia|an|*|Las habilidades no gastan aguante.|Atacar sin parar.|Si dejas de atacar, pierdes vida hasta agotarla.|Combinar 8 Sinister Scarthes; el resultado es al azar.
enerv|Ring of Enervation|Anillo de enervación|an|*|Si el primer golpe de una habilidad acierta, te devuelve parte del aguante.|Quien usa muchas habilidades seguidas.|Si fallas, nada.|Combinar 10 Pulsating Scarthes; el resultado es al azar.
triumph|Ring of Triumph|Anillo del triunfo|an|*|+100 de vida, +100 de aguante y algo de peso.|Todas. El comodín.|En cada cosa hay otro mejor.|15 Seeker's Tokens en un gremio de vocaciones.
tenac|Ring of Tenacity|Anillo de tenacidad|an|*|Algo más de aguante máximo.|Al principio.|Ring of Momentum da más.|Celeste's Smithy, en Checkpoint Rest Town.
artic|Ring of Articulacy|Anillo de elocuencia|an|*|Conjuras algo más rápido.|Mago y Hechicero que no quieren perder vida.|Ring of Recitation acelera más.|Cofre en el piso de arriba de Strange Corridor, en Misty Marshes.
resol|Ring of Resolution|Anillo de resolución|an|*|Cuesta más tumbarte o desequilibrarte.|Conjuros largos y golpes cargados.|No protege de los agarres.|Dudley, en Melve, y los gólems.
ambit|Ring of Ambition|Anillo de ambición|an|*|Algo más de experiencia.|Subir nivel.|En combate, nada.|Un acertijo de la Esfinge.
endeav|Ring of Endeavor|Anillo de empeño|an|*|+50 % de puntos de disciplina.|Subir vocaciones para sacar aumentos.|En combate, nada.|220 Seeker's Tokens en un gremio de vocaciones.
reass|Ring of Reassurance|Anillo de consuelo|an|*|El peón que levantas aguanta más un rato.|Arquero mágico y Mago de apoyo.|Si no caen, sobra.|Cofre en la cámara del castillo de Vernworth.
benev|Ring of Benevolence|Anillo de benevolencia|an|*|Tras un golpe fuerte, recuperas vida poco a poco.|Cuerpo a cuerpo.|No evita el golpe.|Regalo de Wilhelmina al acabar su historia.
regen|Ring of Regeneration|Anillo de regeneración|an|*|Recuperas vida al rematar enemigos.|Hordas.|Contra un jefe solo, nada.|Philbert's Sundries, en Vernworth.
amplif|Ring of Amplification|Anillo de amplificación|an|*|Los objetos de cura curan más.|Jugar sin mago.|Gastas objetos igual.|Cofre entre Checkpoint Rest Town y Vernworth.
assur|Ring of Assurance|Anillo de seguridad|an|*|Algo más de defensa y defensa mágica.|Al principio.|Se queda corto enseguida.|Misión Home Is Where the Hearth Is.
resilr|Ring of Resiliency|Anillo de resiliencia|an|*|Más Defensa.|Cuerpo a cuerpo.|Nada contra magia.|Cofre en Coastal Cavern.
conser|Ring of Conservation|Anillo de conservación|an|*|Más Defensa mágica.|Jefe final y vórtices.|Nada contra golpes.|Cofre en The Gracious Hand's Vaults, en Vernworth.
deflec|Ring of Deflection|Anillo de desvío|an|*|Menos daño de cortes.|Cuerpo a cuerpo.|Nada contra lo demás.|Cofre en Sandsear Cave.
indif|Ring of Indifference|Anillo de indiferencia|an|*|Menos daño de golpes.|Enemigos grandes.|Nada contra lo demás.|Cofre en el camino de Melve a Vernworth.
galla|Ring of Gallantry|Anillo de gallardía|an|*|Menos daño de proyectiles de frente.|Avanzar contra arqueros.|Por la espalda recibes más.|Cofre sobre un campamento de bandidos. Los minotauros lo sueltan poco.
grit|Ring of Grit|Anillo de coraje|an|*|Parar con el escudo gasta menos aguante.|Luchador.|Sin escudo, nada.|Altar en Worldsend Cavern.
levity|Ring of Levity|Anillo de levedad|an|*|Pesas una categoría menos. Dos anillos, dos categorías.|Guerrero y armaduras pesadas.|Si ya vas ligero, nada.|Combinar 5 Ephemeral Scarthes; el resultado es al azar.
conting|Ring of Contingency|Anillo de contingencia|an|*|Te salva de un golpe mortal y se rompe.|Dogma desafiado, como seguro.|Un solo uso.|Combinar 10 Pulsating Scarthes; el resultado es al azar.
impercp|Ring of Imperception|Anillo de imperceptibilidad|an|*|En apuros, los enemigos dejan de verte un rato.|Vocaciones frágiles.|Solo con poca vida.|Lo suelta el Dullahan.
glide|Ring of Gliding|Anillo de planeo|an|*|Con viento a favor, saltas y lanzas más lejos.|Explorar Norgan.|En combate, casi nada.|Combinar 8 Frostbitten Scarthes; el resultado es al azar.
noctur|Ring of Nocturnality|Anillo de nocturnidad|an|*|De noche te curas sin parar.|Salir de noche.|De día pierdes vida sin parar.|Combinar 8 Sinister Scarthes; el resultado es al azar.
revers|Ring of Reversal|Anillo de reversión|an|*|Los golpes enemigos te curan.|Muy arriesgado: solo si te pegan a propósito.|En combate pierdes vida sin parar.|Combinar 5 Ephemeral o 8 Sinister Scarthes; el resultado es al azar.
retal|Ring of Retaliation|Anillo de represalia|an|*|Al recibir un golpe, a veces frena al atacante.|Luchador y Guerrero.|Depende de la suerte.|Combinar 5 Ephemeral u 8 Sinister Scarthes; el resultado es al azar.
rearr|Ring of Rearrival|Anillo de regreso|an|*|Tu peón principal vuelve al acampar aunque lo hayas perdido.|Viajes largos.|Lo lleva el peón, no tú.|Combinar 10 Pulsating Scarthes; el resultado es al azar.
myrmi|Ring of Myrmidon|Anillo del mirmidón|an|*|Con el Ring of Master puesto en ti, levantas a tu peón mucho más rápido.|Ponérselo a tu peón.|En ti no hace nada.|Dwayne, por 10 Ducados de Norgan.
virtue|Ring of Virtue|Anillo de virtud|an|*|Vence con él al jefe final de Norgan y se transforma: cada vez caen más materiales raros.|Repetir jefes.|En combate, nada.|Dwayne, por 1 Ducado de Norgan.
appet|Ring of Wicked Appetite|Anillo de apetito maligno|an|*|Los materiales raros caen algo más. Es la primera mejora del Ring of Virtue.|Repetir jefes.|En combate, nada.|Vencer una vez al jefe final de Norgan con el anillo puesto.
wfare|Ring of Wicked Fare|Anillo de vianda maligna|an|*|Los materiales raros caen algo más que con Wicked Appetite.|Repetir jefes.|En combate, nada.|Seguir venciendo al jefe final de Norgan con el anillo puesto.
wfeed|Ring of Wicked Feed|Anillo de pasto maligno|an|*|Los materiales raros caen más.|Repetir jefes.|En combate, nada.|Seguir venciendo al jefe final de Norgan con el anillo puesto.
wfeast|Ring of Wicked Feast|Anillo de banquete maligno|an|*|Los materiales raros caen mucho más.|Repetir jefes.|En combate, nada.|Seguir venciendo al jefe final de Norgan con el anillo puesto.
wgore|Ring of Wicked Gore|Anillo de sangre maligna|an|*|La máxima probabilidad de materiales raros. Es la última forma.|Repetir jefes.|En combate, nada.|Seguir venciendo al jefe final de Norgan con el anillo puesto.
avari|Ring of Avarice|Anillo de avaricia|an|*|Los enemigos sueltan más oro.|Ahorrar.|Te dan menos experiencia.|Combinar 5 Ephemeral Scarthes; el resultado es al azar.
plunr|Ring of Plunderage|Anillo de saqueo|an|*|Los golpes normales a veces roban botín para tasar.|Buscar equipo.|Muy pocas veces.|Combinar 5 Ephemeral o 10 Pulsating Scarthes; el resultado es al azar.
cunic|Ring of Cunicular Curiosity|Anillo de curiosidad conejil|an|*|Al agacharte a registrar, se te acercan conejos.|Cazar carne.|En combate, nada.|Lo sueltan los conejos.
eterna|Eternal Bond|Vínculo eterno|an|*|Caes mejor a la gente. Regalado, estrecha la relación.|Romances.|En combate, nada.|120 Seeker's Tokens y un acertijo de la Esfinge.
turq|Turquoise Ring|Anillo turquesa|an|*|Prueba tu amistad con Trysha.|Recuerdo de la historia.|No hace nada más.|Misión Spellbound, dándole los tomos a Trysha.
brawl|Ring of Brawling|Anillo de pugilato|an|*|Más Fuerza a puñetazos.|Pelear sin arma.|Con arma en la mano, nada.|Misión When the Culling Gets Tough.
evasi|Ring of Evasion|Anillo de evasión|an|*|Puedes esquivar peleando sin arma.|Pelear sin arma.|Con arma en la mano, nada.|Dwayne, por 3 Ducados de Norgan.
toppl|Ring of Toppling|Anillo de derribo|an|*|Más derribo a puñetazos.|Pelear sin arma.|Con arma en la mano, nada.|Misión Village Defense.
deris|Ring of Derision|Anillo de escarnio|an|*|Tus ataques pegan lo mínimo posible.|Solo para no matar a alguien por accidente.|Te deja sin daño.|Un acertijo de la Esfinge.
disfav|Ring of Disfavor|Anillo de disfavor|an|*|Los enemigos van más a por ti.|Luchador, Guerrero e Ilusionista con experiencia.|Mala idea si eres frágil.|Cofres en Highland Cavern y en el escondite de los Coral Snakes.
offen|Ring of Offense|Anillo de ofensiva|an|*|Más Fuerza si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Lo sueltan Skeleton Lord, Dullahan y el jefe final de Norgan.
preser|Ring of Preservation|Anillo de preservación|an|*|Más defensas si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Lo sueltan Skeleton Lord, Dullahan y el jefe final de Norgan.
seren|Ring of Serenity|Anillo de serenidad|an|*|Te recuperas antes al agotarte, si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Lo sueltan Skeleton Lord, Dullahan y el jefe final de Norgan.
solil|Ring of Soliloquy|Anillo de soliloquio|an|*|Conjuras algo más rápido si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Combinar 8 Frostbitten Scarthes; el resultado es al azar.
spellc|Ring of Spellcraft|Anillo de hechicería|an|*|Algo más de Magia si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Combinar 8 Frostbitten Scarthes; el resultado es al azar.
sprint|Ring of Sprinting|Anillo de carrera|an|*|Correr gasta menos si vas sin peones.|Jugar solo del todo.|Con un peón en el grupo, nada.|Combinar 10 Pulsating Scarthes; el resultado es al azar.
coolr|Ring of Cooling|Anillo refrescante|an|*|Menos daño de fuego.|Dragones y Molten Gauntlet.|Contra lo demás, nada.|Cofre en el acantilado al este de Melve.
tepid|Ring of Tepidity|Anillo templado|an|*|Menos daño de hielo.|Norgan.|Fuera de ahí, poco.|Grisha's Armory, en Sacred Arbor.
insul|Ring of Insulation|Anillo aislante|an|*|Menos daño de rayo.|Quimeras y grifos.|Contra lo demás, nada.|Cofre en Seafloor Sepulcher.
aware|Ring of Awareness|Anillo de vigilia|an|*|Acumulas menos sueño.|Muy concreto.|Ring of Insomnolence lo anula del todo.|Cofre en la torre de la balista, junto a Vernworth.
insom|Ring of Insomnolence|Anillo de insomnio|an|*|No te duermen.|Enemigos que duermen.|Solo eso.|Ines, en Harve Village.
clarit|Ring of Clarity|Anillo de lucidez|an|*|No te dejan inconsciente.|Jefes que aturden.|Solo eso.|Aymond, por 10.000 de oro.
loqua|Ring of Loquacity|Anillo de locuacidad|an|*|No te silencian.|Mago y Hechicero contra liches.|Sin hechizos, sobra.|Volcanic Island Armory.
motil|Ring of Motility|Anillo de movilidad|an|*|No te petrifican.|Medusas.|Solo eso.|Agamen Ruins Apothecary, 20.000 de oro.
plian|Ring of Pliancy|Anillo de flexibilidad|an|*|Acumulas menos petrificación.|Medusas.|Ring of Motility la anula del todo.|La wiki no dice dónde sale.
purif|Ring of Purification|Anillo de purificación|an|*|No te envenenan.|Pantanos y serpientes.|Solo eso.|Zonna, en la estación central del funicular de Battahl.
quench|Ring of Quenching|Anillo ignífugo|an|*|No ardes.|Dragones y Molten Gauntlet.|Solo eso.|Volcanic Island Armory.
desic|Ring of Desiccation|Anillo de desecación|an|*|No te mojas.|Zonas de agua, y contra rayo.|Solo eso.|Bodas's Armory, en Bakbattahl.
repel|Ring of Repellency|Anillo repelente|an|*|No te cubren de alquitrán.|Enemigos con alquitrán y fuego.|Solo eso.|Bodas's Armory, en Bakbattahl.
thawr|Ring of Thawing|Anillo de deshielo|an|*|No te congelas.|Norgan.|Frostbright Ring hace esto y además protege el aguante.|Bodas's Armory, en Bakbattahl, 10.000 de oro.
`;
// Lo que se recomienda a cada vocación y por qué. Sale de las guías citadas en Fuentes; el equipo se recomienda solo, por sus cifras
const RECOMIENDA={
todas:`imper:Te levantas al instante si te desequilibran.
sla-c:Lo que más te van a dar son cortes.
relic:Mientras buscas equipo: cae más botín para tasar.
hp-b:Vida, que a todos les falta en Norgan.
st-b:Aguante sin nada malo a cambio.
survival:El medidor de pérdida tarda mucho más en llenarse.
siege:Tras un golpe, el siguiente duele menos.
hp-l:Se suma a la vida del cuerpo.
st-l:Se suma al aguante del cuerpo.
triumph:Vida, aguante y peso en un solo anillo.
endur:Más aguante: lo usan todas las habilidades.
exalt:Aguante de vuelta antes.`,
due:`shelde:Tu mejor defensa, y cubre también a los peones.
foin:Acercarte y pegar. La necesita Dragoun's Pounce.
feste:Esquiva y castiga. La necesita Skiedragoun's Edacite.
hond:Te devuelve aguante.
speregonne:Tu disparo fuerte tras sujetar a alguien.
furie:Para cuando el jefe caiga.
twinne:La sombra pega mientras tú te mueves.
pounce:El primero que hay que buscar.
bidole:La sombra dura más y remata.
edacite:Más alcance al caer.
vertig:Si peleas pegado.
exburst:Si tiras de Magike Cut.
airb:Pasas media pelea en el aire.
momentum:Vives del aguante.
vehem:Tumbas antes a los jefes.
percip:Media de tu daño es magia.
enerv:Encadenas habilidades sin vaciarte.
polar:Usas Fuerza y Magia: siempre te sube una.
athle:Correr te cuesta menos.
verve:Sube tu mitad física.
sagac:Sube tu mitad mágica.
lethal:Más daño a puntos débiles.`,
hec:`brontide:El látigo pega mientras conjuras otra cosa.
augural:El mayor daño contra un solo jefe.
hfrigor:Daño y derribo contra casi todo.
hsala:Fuego, que en Norgan hace falta.
levin:Voladores.
spellhold:Tener un hechizo listo.
meteoron:Para cuando el jefe caiga.
gbront:La versión buena de tu látigo.
gdecan:Te cura y vacía el medidor de pérdida.
gspell:Guardar hechizos sin gastar de más.
fortinv:Aguantas de pie mientras conjuras.
iceel:Si vas de hielo: sube ese daño.
recit:Conjuras un 25 % antes. Te quita vida: no para «Dogma desafiado».
percip:Magia directa. Se pueden llevar dos.
quick:Aguante de vuelta antes.
momentum:Más aguante para conjurar.
sagac:Magia directa.
catal:Cambias de elemento a voluntad: aciertas la debilidad.
const:Que no te corten el conjuro.
subtle:Que miren a otro.
asper:Hielo y fuego prenden antes.`,
mag:`succor:La cura que mantiene a todos en pie.
halidom:Quita congelación y demás.
pallad:Para golpes a todo el grupo.
exalted:Daño sagrado sin dejar de apoyar.
paean:Aguante y velocidad para el grupo.
laffin:Sube el daño del grupo.
hfrigor:El hechizo que más pega de los tuyos.
solace:La cura dura más y da aguante.
exrec:Tu cura básica dura más.
fortinv:Aguantas de pie mientras conjuras.
epact:La afinidad pasa a todos.
recit:Conjuras un 25 % antes. Te quita vida: no para «Dogma desafiado».
quick:Aguante de vuelta antes.
momentum:Más aguante para conjurar.
beat:Curas más.
perpet:Tus mejoras duran más.
interv:Los estados te duran menos.
subtle:Que miren a otro.
ascen:Tus peones son tu daño.
sustain:Tus peones caen menos.`,
arm:`ricochet:La reina de cuevas y lizas.
frosth:Persigue sola: daño constante mientras te mueves.
avalanche:Mucho daño a un punto. La necesita Sagittate Whiteout.
arctic:Tumba de un disparo. La necesita Glacial Bolt.
candes:Prende fuego y alumbra.
recovery:Curas y levantas peones desde lejos.
pentad:Magia sagrada para todo el grupo.
martyr:Para rematar. Te baja la vida: no para «Dogma desafiado».
whitout:El que más daño te da.
glacial:Carga antes y atraviesa.
snare:Frena a grupos enteros.
debil:Quemas, congelas y aturdes antes.
restor:Si juegas de apoyo.
percip:Magia directa. Se pueden llevar dos.
momentum:Más aguante, sin tocar tu magia.
quick:Aguante de vuelta antes.
sagac:Magia directa.
lethal:Tus flechas van a puntos débiles.
asper:Hielo y fuego prenden antes.
subtle:Que miren a otro.
ascen:Tus peones pegan más.
sustain:Tus peones caen menos.
amelio:Levantas peones antes.`,
arq:`manif:Tu disparo de siempre, en movimiento.
death:Un golpe fortísimo a un punto débil.
erupt:Tumba jefes.
spiral:Muchos golpes. La necesita Corkscrew Arrow.
tempe:Contra enemigos quietos. La necesita Cataract Shot.
kite:Para cuando se te pegan.
incen:Prepara el fuego de un mago.
heaven:Para rematar.
cataract:El que más daño hace a uno solo.
corks:Daño a grupos.
crit:Más daño a puntos débiles.
fullb:Tu disparo cargado básico pega más.
carni:Come carne y dispara sin gastar aguante.
hill:Te recolocas bien en cuesta.
vehem:Tumbas antes a los jefes.
skuld:Con un peón que atraiga, disparas por la espalda.
quick:Aguante de vuelta antes.
momentum:Más aguante para tensar.
aggre:Fuerza directa.
lethal:Vives de los puntos débiles.
subtle:Que miren a otro.
domin:Tumbas antes.
ambus:Primer disparo sin que te vean.`,
lad:`folly:La de la build de bombas: ahí van Carnivore y Adventurous Appetite.
feint:Esquiva todo: es la vocación entera.
powder:Trepar y volar. La necesita Powder Barrage.
mkill:Contraataque. La necesita Effortless Kill.
implic:Tira jefes al suelo.
caper:Explosivos mientras corres.
pyre:Mucho fuego, y la finta evita que te quemes.
frift:Daño sin trepar. La necesita Fanged Rupture.
barrage:El mayor daño agarrado a un jefe.
brupt:El mayor daño desde el suelo.
ekill:Contraataque más fácil.
shear:Pegar en movimiento.
chaotic:Das muchos golpes: salta a menudo.
escal:Pegas más agarrado.
nimble:Trepas antes.
carni:Come carne y la finta no gasta.
advap:La carne podrida te cura en vez de envenenarte.
climb:Trepar cuesta menos.
grip:Agarrarte cuesta menos.
rejuv:Cada golpe te devuelve aguante.
demons:Para lizas y final de Norgan.
aggre:Fuerza directa.
verve:Fuerza directa.
vigor:Aguantas más agarrado.
lethal:Vas a puntos débiles.
mettle:Más defensa.
domin:Tumbas antes.`,
gue:`antlers:La lleva la guía del Pacto de sangre, con Carnivore.
bpact:Quita la carga de tus golpes. Llena el medidor de pérdida: no para «Dogma desafiado».
indom:Tu golpe fuerte de siempre.
twrath:Contraataque. La necesita Tidal Rage.
hsund:Voladores y cabezas altas.
razing:Hordas. La necesita Razing Ruin.
mbreak:Tumba jefes.
arcm:Para rematar.
inspir:Te limpias sin mago.
rruin:El centro de tu daño.
tidal:Contraataque con más margen.
swift:Cargas antes.
mchain:Golpes básicos más fuertes y fáciles de encadenar.
aggrec:Te curas pegando.
carni:Come carne y Blood Pact no se corta.
surv-l:Frena la pega de Blood Pact.
inversion:Más vida para alimentar Blood Pact. Te parte el aguante: llévalo con Rejuvenescence.
rejuv:Cada golpe te devuelve aguante.
aggre:Fuerza directa.
levity:Tu equipo pesa mucho.
domin:Tumbas antes.
vital:Más vida.
mettle:Más defensa.
const:Que no te corten la carga.
thew:Llevas equipo pesado.
dynam:El peso te frena menos.
verve:Fuerza directa.`,
luc:`sprec:Desvía sola: la vocación entera.
fmoon:Grupos. La necesita Plenilune Slash.
cloudw:Voladores. La necesita Cloudfall Strike.
hurri:Abre el combate. La necesita Tornadic Strike.
drum:Que vayan a por ti.
flawl:Salir cuando te rodean.
riotf:Para cuando el jefe caiga.
pleni:El más completo.
torna:Más alcance al abrir.
cloudf:Castiga a los voladores.
breakn:Enemigos pequeños.
forcef:Alternativa: tumbas antes.
pcount:Mejor contraataque.
dimp:Cada desvío hace daño.
batter:Tus golpes de escudo pegan de verdad.
thaw:No te congelan los dragones de Norgan.
vim:Solo junto al Ring of Inversion: te devuelve el aguante, y tú no usas magia.
inversion:Doble vida. Solo junto al efecto Gigantus's Vim.
quick:Aguante de vuelta antes.
vehem:Tumbas antes a los jefes.
aggre:Fuerza directa.
grit:Cubrirte cuesta menos.
mettle:Más defensa.
vital:Más vida.
verve:Fuerza directa.
provo:Que vayan a por ti y no a por los magos.
domin:Tumbas antes.`,
ada:`rearm:Sin ella no hay Adalid.
shelde:La mejor defensa del juego, y tú puedes llevarla.
hsund:Derriba. El escudo espejo cubre su carga.
frosth:Daño a distancia que persigue solo.
draw:Contra jefes que se escalan.
erupt:Tumba jefes desde lejos.
fortalice:Protege a un peón y devuelve golpes.
ignit:Fuego para Norgan.
acclam:Más vida: esta vocación tiene poca.
momentum:Usas habilidades de todo tipo.
zeal:Habilidades más baratas.
vital:Más vida: esta vocación tiene poca.
polar:Usas Fuerza y Magia: siempre te sube una.
intrep:El medidor de pérdida se llena menos.
verve:Si pegas sobre todo con armas.
sagac:Si pegas sobre todo con magia.`,
ilu:`aroma:Así haces daño: tus peones pegan mucho más.
binde:Posees a un enemigo. La necesita Dwelling Effigy.
supr:Junta a todos sobre tu simulacro.
vapor:Mantiene vivo el simulacro. La necesita Gliding Gauze.
idivi:Parte grupos. La necesita Figmental Facade.
delus:Frena a los jefes.
pommel:Hace tambalearse a los gigantes.
deffig:Posees sin simulacro y sin perderlo.
ffacad:Tres muros.
gauze:Tu simulacro no pierde vida un rato.
tome:Los grimorios son tu único daño propio.
perdur:Simulacros más duros.
arcane:Los grimorios pegan más.
momentum:Más aguante para el dragón falso.
ascen:Tus peones son tu daño.
sustain:Tus peones caen menos.
perpet:Tus mejoras duran más.
zeal:Habilidades más baratas.
intrep:El medidor de pérdida se llena menos.`};
// Lo que perjudica o no sirve: ids > vocaciones («*» todas, «!» todas menos) > motivo
const PERJUDICA=`vim>hec arm due>Te baja mucho el daño mágico y recibes mucho más de magia.
vim>mag>Te baja mucho el daño mágico. Solo vale en un Mago que cure y no ataque.
inversion>hec arm due>Te deja con la mitad de aguante, y el efecto que lo compensa, Gigantus's Vim, te baja la magia.
verve aggre brawn predom recomp>hec mag arm ilu>Sube la Fuerza, y tu daño no sale de ahí.
sagac percip>gue luc lad arq>Sube la Magia, y tu daño sale de la Fuerza.
recit>! hec mag ada>Solo acorta conjuros, y encima te quita vida.
artic>! hec mag ada>Solo acorta conjuros, y tú no conjuras.
loqua>! hec mag ada>El silencio solo corta conjuros.
audac>hec mag>Te quita vida mientras no atacas, y conjurando no atacas.
proxi>! arq ada>Solo cuenta para la Fuerza del arco.
projec>gue luc>Solo cuenta para proyectiles.
grit>! luc ada>Sin escudo no hace nada.
requi>! luc ada>Pide desviar golpes con el escudo.
provo aura disfav>hec mag arm arq>Atrae a los enemigos, y tú aguantas poco.
provo aura disfav>lad>Te interesa que miren a otro.
ejump>hec mag arm ilu>No cuenta para la magia: solo saltarás más.
leap>hec mag arm ilu>Solo mejora golpes normales saltando.
wknight>hec mag arm arq ilu>Solo mejora ataques cargados de cerca.
spfeint>hec mag arm>Te baja la vida máxima, y ya tienes poca.
offen preser seren solil spellc sprint>*>Solo funciona si vas sin peones.
brawl evasi toppl>*>Solo sirve a puñetazos, sin arma.
deris>*>Tus ataques pegan lo mínimo posible.
revers>*>En combate pierdes vida sin parar.
myrmi rearr>*>Es para tu peón, no para ti.`;

// Catálogo que comparten el panel y la página para clientes.
// Precios por sesión del menú de Be Center (dic 2026) o de Reservo. Tatuaje, estrías y despigmentación son desde ese precio. Inventados: precio de 2 y 20 a 23, duración de depilación y de 39 y 40. En faciales el menú dice 60 a 90 minutos y se apartan 90. 42 a 44 son los paquetes combinados; su precio suelto es la suma. cu: qué textos de indicaciones y cuidados le tocan.
// id, nombre, minutos, precio, cabina que se propone
const servicios=[[1,'Masaje relajante',60,500,2],[2,'Facial',60,600,1],
[5,'Depilación axila',15,300,3],[6,'Depilación abdomen',15,400,3],[7,'Depilación barba',15,300,3],[8,'Depilación bigote',15,300,3],[9,'Depilación bikini pubis',15,300,3],[10,'Depilación bikini brasileño',15,450,3],[11,'Depilación brazos completos',30,500,3],[12,'Depilación cara completa',15,500,3],[13,'Depilación media línea abdominal',10,200,3],[14,'Depilación media pierna',30,350,3],[15,'Depilación piernas completas',45,650,3],[16,'Depilación espalda completa',30,500,3],[17,'Depilación glúteos',30,450,3],[18,'Depilación pecho',30,500,3],
[19,'Anticelulitis',30,350,2],[20,'Celluma antiacné',30,250,1,'n'],[21,'Masaje posquirúrgico de papada',30,250,2],[22,'Masaje reductivo',60,690,2],[23,'Posquirúrgico 360',60,650,2],
[24,'Limpieza facial profunda',90,600,1],[25,'H2O hydra',90,750,1],[26,'Hidratación profunda',90,650,1],[34,'Antiacné',90,750,1],[27,'Hollywood peel',90,800,1],[28,'Lifting antiage',90,750,1],
[29,'Microneedling',90,1000,1,'m'],[30,'Factores de crecimiento',90,1500,1,'m'],[31,'PDRN + exosomas',90,1500,1,'m'],[32,'Eliminación de tatuaje',30,350,2,'t'],[33,'Eliminación de estrías',45,350,2,'t'],
[35,'Limpieza profunda de espalda',90,650,1,'n'],[36,'Limpieza profunda de espalda y glúteos',90,750,1,'n'],[37,'Descarga muscular',60,550,2],[38,'Masaje descontracturante',60,600,2],[39,'Drenaje linfático',60,750,2],[40,'Despigmentación corporal',45,350,2,'n'],
[41,'Depilación medio brazo',15,300,3],[42,'Depilación axila + bikini brasileño',30,750,3],[43,'Depilación axila + bikini brasileño + piernas completas + bigote',90,1700,3],[44,'Depilación bigote + barba',30,600,3]].map(([id,n,d,p,k,cu])=>{const l=id>4&&id<19||id>40;return {id,n,d,p,k,eq:l?1:0,seg:l,web:id<42,cu:cu||(l?'d':k===1?'f':'c')}});
// t: texto para clientes; dt: duración que ve la clienta, si no es la de la agenda; des: el precio es desde; sp: solo se vende en paquete.
const TEXTOS_S={"1":"Presiones suaves y movimientos lentos para relajar los músculos y aliviar el estrés.",
"2":"Limpieza y cuidado del rostro según tu tipo de piel.",
"19":"Ayuda a que la piel luzca más firme, lisa y tonificada. El paquete es para una zona, con masaje, aparatología y una aplicación de activos.",
"20":"Terapia de luz para piel con tendencia al acné.",
"21":"Consulta antes con el médico que te operó.",
"22":"Para una zona del cuerpo, como glúteos o abdomen.",
"23":"Consulta antes con el médico que te operó.",
"24":"Elimina las impurezas, el exceso de grasa y las células muertas que se acumulan en la piel del rostro.",
"25":"Limpieza profunda, exfoliación e hidratación en tres pasos, con hidrodermoabrasión.",
"26":"Nutre, renueva e hidrata la piel, para un rostro más luminoso y con una textura suave.",
"27":"Peeling mineral para pieles con imperfecciones, manchas, poro dilatado, exceso de grasa o un tono apagado.",
"28":"Radiofrecuencia no invasiva que ayuda a tensar la piel y a mejorar su firmeza y elasticidad.",
"29":"Mejora el aspecto y la textura de la zona a tratar.",
"30":"Mejora la textura de la piel. Ideal para secuelas de acné.",
"31":"Ayuda a mejorar la hidratación, la luminosidad, la elasticidad y la textura de la piel.",
"32":"Con láser picosegundo. El precio se da después de valorar el tatuaje.",
"33":"Micropuntura que ayuda a disminuir la apariencia de las estrías. El precio se da después de valorar la zona.",
"34":"Limpia profundamente la piel, reduce la grasa y elimina puntos negros.",
"37":"Alivia la tensión de los músculos causada por ejercicio, esfuerzo físico o malas posturas.",
"38":"Presiones profundas y movimientos específicos para soltar las zonas tensas.",
"39":"Masaje suave que favorece la eliminación de líquidos retenidos y da ligereza al cuerpo.",
"40":"Ayuda a reducir la apariencia de manchas y a unificar el tono de la piel.",
"42":"",
"43":"",
"44":""};
for(const s of servicios){s.t=TEXTOS_S[s.id]||'';if(s.d===90&&s.id<37)s.dt='60 a 90 minutos';if([32,33,40].includes(s.id))s.des=true;if(s.id>41&&s.id<45)s.sp=s.web=true}
// Fotos del menú de Be Center, en servicios/. f: nombre del archivo o foto que subió Carol.
for(const s of servicios)if([1,2,19,22,23,24,25,26,27,28,29,30,31,32,33,34,37,38,39,40].includes(s.id))s.f=String(s.id);
const fotoS=(s,base)=>s.f?s.f.startsWith('data:')?s.f:`${base}servicios/${s.f}.webp`:'';
// Servicio y precio del paquete, del menú de Be Center (dic 2026); 12, 13 y 20, de Reservo. Son de 10 sesiones, menos 19, de 8. El costo es inventado.
const planes=[[20,2500],[6,3500],[5,2500],[7,2500],[8,2500],[10,4000],[9,2500],[11,4500],[12,5500],[16,4500],[17,4000],[13,2000],[14,3000],[18,4500],[15,6000],[21,3000],[22,5500],[23,6500],[19,3500],[41,2500],[42,6000],[43,11000],[44,4000]].map(([id,p])=>({id,n:servicios.find(s=>s.id===id).n,s:id,ses:id===19?8:10,p,c:Math.round(p*.12/50)*50}));
planes.forEach(p=>{if(p.s>41&&p.s<45)p.t='Paquete combinado de 10 sesiones.'});
// Textos de la página para clientes. Carol los cambia en Ajustes.
const PAG={titulo:'Un momento para ti',tittrat:'Tratamientos',titprod:'Productos para cuidado en casa',intro:'Faciales, masajes y depilación láser. Escríbenos, resolvemos tus dudas y te agendamos.',horario:'Lunes a domingo de 9:00 a.m. a 8:00 p.m.',dir:'Paseo de las Ceibas 75, Real Hacienda, Villa de Álvarez, Colima',ig:'becenter.col',tel:'3122019983',
tjtit:'Tu tarjeta de regalo',tjtx:'Junta 10 sellos con tus visitas y recibe un regalo sorpresa.',tjreg:'Cuando llegas a tu cita ganas un sello, uno por día.\nTambién cuentan las sesiones de tu paquete.\nAl completar 10 sellos te damos tu regalo sorpresa.\nDespués del regalo empieza una tarjeta nueva.',
quient:'Quiénes somos',quien:"Be Center Spa nace de una convicción clara: tu piel merece algo más que cosmética. Merece ciencia, cuidado y compromiso.\n\nNuestro spa no es un espacio de belleza convencional. Somos un centro especializado en el cuidado integral de la piel con un enfoque clínico, donde cada tratamiento está respaldado por protocolos rigurosos y tecnología avanzada.\n\nNuestro objetivo es simple pero profundo: que te sientas bien con tu propia piel. Ya sea que necesites tratar una afección como acné o melasma, recuperarte de una cirugía plástica, o simplemente regalarte un momento de bienestar, en Be Center Spa encontrarás un equipo que te escucha, te entiende y te acompaña.\n\nPorque la piel no solo se ve. Se siente. Y cuando está sana, tú también lo estás.\n\nBienvenido a Be Center Spa. Bienvenido a tu mejor versión.\n\n— QFB., Cosmetóloga y Cosmiatra., Carol Barreda, Fundadora.",
preg:[['¿Cómo me preparo para la depilación láser?','Rasura la zona a tratar con rastrillo limpio y evita exfoliantes, ácidos y productos irritantes 5 días previos. Acude con la piel limpia, sin cremas, aceites, desodorantes, perfumes ni maquillaje en la zona. Informa si presentas heridas, irritación, quemaduras solares, infecciones o lesiones activas, y cualquier cambio en tu salud o medicación.'],['¿Y si estoy embarazada o tengo alguna condición de salud?','Cuéntanos al escribirnos. Algunos tratamientos se adaptan y otros conviene consultarlos antes con tu médico.']]};
// En esta muestra, los cambios de Carol al catálogo viven en la pestaña del navegador: se ven en las dos páginas y se borran al cerrarla.
const MEM={lee(k){try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}},pon(k,v){try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const GUARDADO=MEM.lee('bc-cat'),JEFA=MEM.lee('bc-adm')===1;
if(GUARDADO){GUIA.splice(0,GUIA.length,...GUARDADO.guia);servicios.splice(0,servicios.length,...GUARDADO.servicios);planes.splice(0,planes.length,...GUARDADO.planes);Object.assign(PAG,GUARDADO.pag)}
// Dibujos de los sellos de la tarjeta de fidelidad.
const HOJA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22V10M12 15C7 15 5 11 5 6c5 0 7 4 7 9ZM12 12c0-5 2-8 7-9 0 5-2 9-7 9Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',MONO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6C9 6 7 5 7 3.5S10 2 12 6c2-4 5-4 5-2.5S15 6 12 6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';

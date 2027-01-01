// Dos calabozos para farmear (nivel 6 a 10): Nido de Seda (n1 a n3, arañas y troles) y Catacumbas Saqueadas (k1 a k3, orcos fáciles y esqueletos). Zona suelta: NO está enlazada al mundo.
// Hechos en circuito: se puede dar vueltas sin regresar, y los enemigos reaparecen más o menos al completar una. Para enlazarlos: cargar después de mundo.js y dar destino a las salidas V
// Mismo formato que cueva.js; los dibuja bake_t.js N ./web/zonas.js
const ZONAS=(A=>{
const E0=(S,cx,cy,rx,ry,c='.')=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.08)S(c,x,y);};
const DIA=['226,240,214','120,150,110'],PAL=['196,206,236','70,80,120'],NOM={n:'Nido de Seda',k:'Catacumbas Saqueadas'};
const mir={hoguera:'una hoguera. Alguien acampa aquí',brasero:'un brasero de hierro. Alguien lo mantiene encendido',marmita:'una marmita. Mejor no preguntar de qué es',lena:'leña apilada',col:'una columna de roca',jaula:'una jaula con huesos. Alguien esperó demasiado',cama:'un montón de pieles. Huele a trol',
 capullo:'un capullo de seda. Tiene forma de trol',huevos:'un racimo de huevos. Algo se mueve adentro',pilar:'un pilar tallado. Los nombres ya no se leen',sarc:'un sarcófago de piedra. La tapa está corrida',osario:'un pilar de cráneos, acomodados con cuidado',tierra:'tierra recién removida y una pala',estatua:'un rey de piedra. Le arrancaron la corona','-':'un sarcófago de piedra. La tapa está corrida'};
const zona=(id,w,h,OBJ,f,o)=>{OBJ=OBJ.flatMap(q=>q[2]==='sarc'?[q,[q[0],q[1]+1,'-']]:[q]);const L=A.nivel(id,NOM[id[0]]+', piso '+id[1],w,h,(R,P,S)=>{f(P,S,(...a)=>E0(S,...a),R);for(const[x,y]of OBJ)S('#',x,y);},{an:1,dh:4,dl:6.4,pe:.45,vuelve:130,...o,obj:OBJ,ti:NOM[id[0]]+' '+id[1]});
 L.obj=OBJ;L.ve=1;L.piso=+id[1];L.lugar='en '+(id[0]==='n'?'el ':'las ')+NOM[id[0]]+', piso '+id[1];L.arte={piel:[],totem:[],hueso:[],barril:[],caja:[],cristal:[],liq:()=>'abismo',...o.arte};L.mar=o.arte.boca?9:1;L.focos=o.focos||[];
 const F=OBJ.filter(q=>q[2]==='hoguera'||q[2]==='brasero');L.focos.push(...F.map(([x,y,k])=>[x+.5,y+.2,k==='hoguera'?150:96]));L.fuego=F.map(([x,y,k])=>[x+.5,y+(k==='hoguera'?.6:-.1),k==='hoguera'?6:16]);
 const C={V:id[0]==='n'?'la boca del nido. Entra aire fresco':'la entrada. Los orcos tiraron la puerta',U:'una escalera que sube',D:'un pozo con escalera',C:'un cofre','=':'un puente de seda. Aguanta más de lo que parece','~':'el abismo. No se ve el fondo'};
 L.mira=(x,y,c)=>{const q=OBJ.find(q=>q[0]===x&&q[1]===y);if(q)return mir[q[2]];if(c==='#'&&L.hoyos.some(h=>h[0]===x&&h[1]===y+1))return id[0]==='n'?'un agujero forrado de seda. Algo respira':'un nicho roto. Algo rasca por dentro';return C[c]||(c==='#'?id[0]==='n'?'roca cubierta de hilos':'un muro de la catacumba':id[0]==='n'?'tierra con hilos sueltos':'losas gastadas');};
 return L;};
const boca=[[1.4,32.5,130,DIA],[-4.6,32.4,270,DIA],[-7,27,220,DIA],[-7,37.5,220,DIA]];
const sed={pal:{cue:[262,.09,.35,.95],cue2:[250,.11,.29,.9],pisoC:[268,.09,.29,.75],pisoD:[262,.11,.23,.75],liq:[270,.2,.26]},seda:1,puente:'seda'};
const cat={pal:{cue:[38,.13,.4,1],cue2:[32,.16,.33,.95],pisoC:[34,.12,.35,.8],pisoD:[30,.15,.28,.8],liq:[84,.26,.26]},muro:'sillar',nicho:1};
return[
// === Nido de Seda ===
zona('n1',48,38,[[13,26,'capullo'],[19,28,'huevos'],[8,13,'huevos'],[13,16,'capullo'],[20,5,'capullo'],[25,9,'huevos'],[42,10,'capullo'],[36,6,'huevos'],[42,19,'huevos'],[35,30,'capullo'],[41,27,'capullo']],(P,S,E)=>{
 E(26,18,7.6,5.4,'~');
 E(6,32,3.4,2.4);P(1,32,6,32);P(8,32,15,32,15,29);E(16,27,4.2,2.8);                    // boca y primer claro
 P(16,24,16,21,12,21,12,17);E(11,14,4.4,3.2);P(11,11,11,7,17,7);E(22,7,5,3);           // vuelta por el oeste
 P(27,7,34,7);E(39,8,5,3.4);P(39,11,39,15);E(40,18,3.6,3);P(40,21,40,25);E(38,28,5,3.2);P(33,29,27,29,27,32,15,32); // este y regreso
 P(15,15,17,15,17,18,37,18);P(24,9,24,27,27,27,27,29);                                 // cruces sobre el abismo
 S('V',1,32);S('D',42,7);},
 {s:19,hoyos:12,n:27,k:['aranita'],emb:['aranita','aranita','aranac'],luz:[150,146,168],
 zona:(x,y,i)=>y>28&&x<30?(i%2?'aranita':'trolecillo'):x>33&&y>13?['trolecillo','aranac','trol'][i%3]:['aranac','aranita','aranita','trolecillo'][i%4],focos:[...boca,[26,15,130,PAL],[26,21,130,PAL]],
 arte:{...sed,boca:1,tela:[[16.4,27.4,44],[11.2,14.6,50],[22.6,7.4,54],[39.6,8.6,52],[40.2,18.4,40],[38.4,28.6,52]],hueso:[[17.4,26.2],[12.4,13.4],[23.4,6.4],[37.6,29.4],[39,17.2]]}}),
zona('n2',44,34,[[4,8,'capullo'],[22,5,'huevos'],[39,6,'capullo'],[33,9,'huevos'],[5,18,'huevos'],[21,16,'hoguera'],[18,18,'lena'],[24,18,'marmita'],[38,17,'capullo'],[5,29,'capullo'],[11,27,'huevos'],[20,30,'capullo'],[25,28,'capullo'],[33,30,'huevos'],[39,26,'capullo']],(P,S,E)=>{
 E(6,6,3.8,2.8);E(20,6,4.4,2.6);E(36,7,5,3.4);E(7,17,3.6,3.2);E(21,17,5.4,3.4);E(36,18,4,3);E(8,28,4.6,3);E(22,29,4.6,2.6);E(36,28,5.2,3.4);
 P(9,6,12,6,12,8,15,8,15,6,17,6);P(24,6,27,6,27,4,31,4,31,7);P(10,17,13,17,13,15,16,15,16,17);P(26,17,29,17,29,20,32,20,32,18);P(12,28,15,28,15,31,18,31,18,29);P(26,29,29,29,29,27,31,27);
 P(6,8,6,14);P(20,8,20,14);P(37,10,37,15);P(7,20,7,25);P(22,20,22,27);P(35,20,35,25);P(39,19,42,19,42,22);
 S('U',5,4);S('D',38,29);S('C',42,23);},
 {s:33,hoyos:13,n:27,k:['aranac'],emb:['aranita','aranac','aranac'],luz:[142,138,164],
 zona:(x,y,i)=>x>14&&x<28&&y>12&&y<22?['trol','hondero','trolecillo'][i%3]:x>30?['aranac','escupidora','aranac'][i%3]:y>23?['escupidora','aranac','aranita'][i%3]:['aranac','aranita','trolecillo'][i%3],
 arte:{...sed,tela:[[6.4,6.2,40],[20.4,6.4,44],[36.4,7.4,54],[7.4,17.4,44],[36.6,18.4,46],[8.4,28.4,48],[22.6,29.4,46],[36.6,28.4,56]],piel:[[19.4,16.4,0],[23,16.2,1]],totem:[[17.2,15.2]],hueso:[[35.4,8.4],[8,16.2],[7,28.4],[23.6,29.6],[37.4,27.4]],barril:[[23.2,14.6]],caja:[[18.4,14.5]]}}),
zona('n3',44,38,[[5,8,'huevos'],[39,8,'capullo'],[34,5,'huevos'],[4,32,'capullo'],[10,30,'huevos'],[40,32,'huevos'],[35,29,'capullo'],[18,16,'huevos'],[26,16,'huevos'],[18,20,'capullo'],[26,20,'capullo']],(P,S,E)=>{
 E(22,18.5,15,11,'~');E(7,6,4.4,3.2);E(37,6,4.6,3.2);E(7,31,4.4,3.2);E(37,31,4.6,3.2);E(22,18,6.2,4.4);
 P(11,5,33,5);P(3,8,3,29);P(41,8,41,29);P(11,33,33,33);P(3,18,16,18);P(28,18,41,18);P(22,5,22,14);P(22,22,22,33);
 E(11,18,1.7,1.4);E(33,18,1.7,1.4);E(16,33,2.4,1.6);E(28,5,2.4,1.6);E(3,18,1.5,2.4);E(41,18,1.5,2.4);
 S('U',6,3);S('C',22,15);},
 {s:47,hoyos:12,n:21,k:['aranac'],emb:['aranac','aranita','escupidora'],luz:[134,130,160],jefe:[22,18],jk:'vezhra',
 zona:(x,y,i)=>x>8&&x<36&&y>8&&y<29?['aranac','escupidora'][i%2]:x>30?['trol','aranac','hondero'][i%3]:y>27?['aranac','trol','escupidora'][i%3]:['aranac','aranac','escupidora'][i%3],focos:[[22,18,190,PAL],[11,18,90,PAL],[33,18,90,PAL],[22,10,90,PAL],[22,27,90,PAL]],
 arte:{...sed,tela:[[22.5,18.6,92],[7.4,6.4,48],[37.4,6.4,50],[7.4,31.4,48],[37.4,31.4,50],[11.5,18.5,24],[33.5,18.5,24]],hueso:[[20.4,17.2],[24.4,19.6],[21.2,20.2],[8,5.4],[36.4,32],[38.4,5.4],[7,32.2]]}}),
// === Catacumbas Saqueadas ===
zona('k1',48,38,[[14,30,'pilar'],[18,30,'pilar'],[13,21,'sarc'],[16,21,'sarc'],[6,9,'sarc'],[9,9,'sarc'],[21,7,'osario'],[25,7,'osario'],[36,6,'sarc'],[39,6,'sarc'],[27,19,'hoguera'],[25,17,'lena'],[29,21,'jaula'],[38,18,'tierra'],[41,20,'tierra'],[34,30,'pilar'],[39,30,'pilar'],[34,33,'pilar'],[39,33,'pilar'],[24,21,'marmita']],(P,S,E,R)=>{
 E(6,32,3.4,2.4);P(1,32,6,32);P(8,32,13,32);R(13,29,19,34);
 R(11,19,18,24);R(5,8,12,13);R(19,5,27,10);R(34,4,42,9);R(36,16,43,22);R(32,28,41,34);R(24,16,30,22);
 P(16,28,16,25);P(11,22,7,22,7,14);P(8,7,8,4,16,4,16,7,18,7);P(28,7,33,7);P(38,10,38,15);P(39,23,39,27);P(31,31,20,31);P(19,20,23,20);P(27,15,27,11);P(31,19,35,19);P(27,23,27,31);
 S('V',1,32);S('D',41,5);},
 {s:61,hoyos:11,n:25,k:['saqueador'],emb:['soldado','soldado','saqueador'],luz:[164,152,136],
 zona:(x,y,i)=>x>22&&x<32&&y>14&&y<24?'saqueador':x<14&&y<15||x>17&&x<29&&y<12?['soldado','soldado','saqueador'][i%3]:x>33&&y>13&&y<24?['saqueador','cavador'][i%2]:['saqueador','soldado'][i%2],focos:[...boca],
 arte:{...cat,boca:1,piel:[[26,20.6,0],[28.8,18.4,1]],hueso:[[8,11.8],[23.4,8.8],[37.6,8.6],[15.2,23.6],[36.6,32]],barril:[[17.9,33],[24.2,16.2],[37,16.3]],caja:[[13.1,33],[13.4,32.9,8],[30,16.2],[42.2,16.2],[41.6,16.3]]}}),
zona('k2',45,36,[[20,15,'osario'],[24,15,'osario'],[20,19,'osario'],[24,19,'osario'],[5,29,'sarc'],[38,29,'sarc'],[39,5,'tierra'],[14,8,'sarc'],[18,8,'sarc'],[26,8,'sarc'],[30,8,'tierra'],[14,25,'sarc'],[18,25,'sarc'],[37,7,'brasero'],[22,17,'brasero']],(P,S,E,R)=>{
 R(3,3,7,7);R(36,3,41,8);R(3,27,8,32);R(35,27,41,32);R(17,13,27,21);R(14,7,18,10);R(26,7,30,10);R(14,24,18,27);
 P(8,5,35,5);P(5,8,5,26);P(38,9,38,26);P(9,31,34,31);P(5,17,16,17);P(28,17,38,17);P(22,5,22,12);P(22,22,22,31);P(11,5,11,31);P(33,5,33,31);P(16,5,16,7);P(28,5,28,7);P(16,27,16,31);P(22,25,33,25);P(38,13,41,13);
 S('U',4,3);S('D',40,31);S('C',42,13);},
 {s:73,hoyos:14,n:28,k:['soldado'],emb:['soldado','soldado','soldado','huesero'],luz:[152,144,140],
 zona:(x,y,i)=>x>33?['cavador','saqueador','soldado'][i%3]:y<12?['saqueador','soldado','huesero'][i%3]:x>16&&x<28&&y>12&&y<22?['soldado','huesero'][i%2]:['soldado','saqueador','huesero','soldado'][i%4],
 arte:{...cat,hueso:[[18.4,14.4],[25.6,20.4],[23,13.8],[4.4,30.4],[36.6,28.4],[15.8,9.4],[28,9.6],[16.4,24.6]],caja:[[36.1,3.4],[36.6,3.3,8]],barril:[[41,7.8]]}}),
zona('k3',43,39,[[16,23,'pilar'],[16,27,'pilar'],[16,31,'pilar'],[26,23,'pilar'],[26,27,'pilar'],[26,31,'pilar'],[21,30,'sarc'],[19,23,'brasero'],[23,23,'brasero'],[14,21,'estatua'],[28,21,'estatua'],[19,5,'osario'],[23,5,'osario'],[4,18,'sarc'],[7,18,'sarc'],[35,18,'sarc'],[38,18,'sarc'],[37,5,'tierra']],(P,S,E,R)=>{
 R(3,3,8,7);R(17,3,25,9);R(34,3,39,8);R(3,16,8,21);R(34,16,39,21);R(13,20,29,33);
 P(9,5,16,5);P(26,5,33,5);P(5,8,5,15);P(36,9,36,15);P(9,19,11,19,11,25,13,25);P(33,19,31,19,31,25,29,25);P(5,22,5,35,21,35,21,33);P(36,22,36,35,21,35);P(21,10,21,20);
 S('U',4,3);S('C',14,33);},
 {s:89,hoyos:12,n:20,k:['soldado'],emb:['soldado','huesero'],luz:[142,134,142],jefe:[21,27],jk:'edhrek',mas:[[18,25],[24,25]],kmas:'soldado',
 zona:(x,y,i)=>x>12&&x<30&&y>19?['soldado','huesero'][i%2]:x>32?['cavador','soldado','cavador'][i%3]:['soldado','huesero','cavador','soldado'][i%4],
 arte:{...cat,pal:{...cat.pal,cue:[226,.08,.38,1],cue2:[220,.1,.31,.95],pisoC:[222,.08,.33,.8],pisoD:[220,.1,.26,.8]},alfombra:[18.5,20,24.5,30],hueso:[[18.2,8],[24,8.2],[22.4,25.8],[17.6,29],[25.4,29.6],[5,20.6],[37,20.6]]}})];
})(typeof ALC!=='undefined'?ALC:require('./mapas.js'));
if(typeof module!=='undefined')module.exports=ZONAS;
else{
window.ZONAS_ESC=()=>{const r=[],P=(L,c)=>L.esc.find(e=>e.c===c);for(const i of[0,1,3,4]){const a=ZONAS[i],b=ZONAS[i+1],d=P(a,'D'),u=P(b,'U'),c=a.id+b.id;r.push({m:a.id,x:d.x,y:d.y,c,a:b.id,t:'Bajar al piso '+b.piso},{m:b.id,x:u.x,y:u.y,c,a:a.id,t:'Subir al piso '+a.piso});}return r;};
ALC.push(...ZONAS);for(const L of ZONAS)AGUA[L.id]=[];window.MAPA_T??=(id,w)=>AGUA[id].push(...w);
// criaturas: hoja b3 bloques 11 a 16 y bj filas 6 y 7. Sin equipo nuevo (DECISIÓN DEL USUARIO: las armas y ropas de estas zonas se ven después): solo oro y pociones
const zn='Nido de Seda',zk='Catacumbas Saqueadas',pon=(T,o)=>{for(const k in o)T[k]??=o[k];};
pon(FOES,{
trolecillo:{arroja:'piedra',n:'Trolecillo',b:25,nv:4,z:'Cueva de Trolls',exp:20,hp:78,def:5,mdef:4,spd:.3,h:26,dmg:14,cd:1.15,con:['trolecillo','trolecillo'],bot:['oro','manzana','rojac'],d:'Chico, orejón y rápido. Se ríe mientras te rodea.'},
hondero:{n:'Trol hondero',b:26,nv:5,z:'Cueva de Trolls',exp:38,hp:125,def:8,mdef:6,spd:.5,h:42,dmg:19,cd:2,r:5,tiro:'piedra',con:['trol'],bot:['oro','verde','pantalont'],d:'Tira piedras desde lejos. Del otro lado de un puente es un problema.'},
aranac:{n:'Araña de cueva',b:34,nv:6,z:zn,exp:21,hp:125,def:8,mdef:6,spd:.34,h:28,dmg:22,cd:1.3,pois:4,con:['aranita','aranita'],bot:['oro','roja'],d:'Más grande que las del bosque, y sin miedo al fuego.'},
escupidora:{n:'Araña escupidora',b:35,nv:7,z:zn+', piso 2',exp:26,hp:125,def:6,mdef:12,spd:.5,h:30,dmg:22,cd:2,r:5,tiro:'tela',ab:['tela'],sk:6,con:['aranac'],bot:['oro','azul'],d:'Escupe seda desde lejos y te deja pegado mientras llegan las otras.'},
vezhra:{n:'Vezhra, la Hilandera',b:40,jefe:1,vuelve:480,nv:9,z:zn+', piso 3',exp:300,hp:1000,def:14,mdef:9,spd:.4,h:46,dmg:36,cd:1.4,pois:5,ab:['tela','invoca','carga'],trae:'aranita',sk:3.2,bot:['oro','rojaf','azulf'],d:'Todo lo que cuelga aquí lo tejió ella. Incluidos los troles.'},
saqueador:{arroja:'hacha',n:'Orco saqueador',b:36,nv:6,z:zk,exp:21,hp:140,def:8,mdef:4,spd:.44,h:40,dmg:23,cd:1.4,con:['saqueador'],bot:['oro','roja'],d:'Vino por el oro de los muertos. Pelea mal, pero nunca viene solo.'},
cavador:{n:'Orco cavador',b:37,nv:7,z:zk,exp:34,hp:215,def:10,mdef:4,spd:.58,h:44,dmg:35,cd:2,ab:['tajo'],sk:5,con:['saqueador'],bot:['oro','verde'],d:'Usa el pico igual para abrir tumbas que cabezas. Lento.'},
soldado:{n:'Esqueleto soldado',b:38,nv:6,z:zk,exp:23,hp:130,def:14,mdef:5,spd:.46,h:38,dmg:25,cd:1.4,con:['soldado'],bot:['oro','roja'],d:'Se levantó cuando los orcos rompieron las tumbas. No distingue a unos de otros.'},
huesero:{n:'Esqueleto arquero',b:39,nv:7,z:zk+', piso 2',exp:26,hp:110,def:8,mdef:6,spd:.5,h:38,dmg:24,cd:2,r:5,tiro:'arco',con:['soldado'],bot:['oro','azul'],d:'Ya no tiene ojos y todavía apunta bien.'},
edhrek:{n:'Edhrek, el Rey sin Tumba',b:41,jefe:1,vuelve:480,nv:10,z:zk+', piso 3',exp:380,hp:1450,def:20,mdef:10,spd:.44,h:58,dmg:46,cd:1.6,ab:['tajo','invoca','carga'],trae:'soldado',sk:3.2,bot:['oro','rojaf','verdef'],d:'Fue rey antes de que hubiera reino. En su tumba no hay nombre, y no le gusta que lo busques.'}});
pon(BOTIN,{trolecillo:[['oro',.6,3,8],['rojac',.06]],trol:[['oro',.8,8,16],['roja',.09],['verde',.07]],hondero:[['oro',.7,6,14],['verde',.09]],
aranac:[['oro',.55,3,8],['roja',.05],['azul',.04]],escupidora:[['oro',.55,4,9],['azul',.08],['verde',.05]],vezhra:[['oro',1,90,130],['rojaf',.5],['azulf',.5]],
saqueador:[['oro',.75,4,10],['roja',.06]],cavador:[['oro',.8,6,14],['verde',.09],['roja',.05]],soldado:[['oro',.5,3,8],['roja',.06],['verde',.04]],huesero:[['oro',.5,4,9],['azul',.08]],edhrek:[['oro',1,110,160],['rojaf',.5],['verdef',.5]]});
// ropa y piezas únicas (plan de objetos): solo en estos mapas
suma('n',{aranac:[['botasr',.015]],escupidora:[['calzasm',.02]],trol:[['luna',.03]],hondero:[['estrellas',.04]],vezhra:[['huso',.1]]});
suma('k',{saqueador:[['ent4',.015]],soldado:[['ent3',.01]],huesero:[['ent1',.015]],cavador:[['ent2',.03]],edhrek:[['sello',.1]]});
// cofres: 2 por calabozo (DECISIÓN DEL USUARIO: pocos). Al enlazar la zona van al final de COFRES
for(const[i,n,...q]of[[1,'Cofre entre hilos',['oro',60],['azul',2]],[2,'Ajuar de Vezhra',['oro',130],['rojaf',2]],[4,'Cofre sin saquear',['oro',80],['rojaf',1]],[5,'Ofrenda a Edhrek',['oro',160],['verdef',2],['rojaf',1]]])COFRES.push({n,m:ZONAS[i].id,t:[ZONAS[i].cof[0]],i:q});
}

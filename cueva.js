// Cueva de Trolls: 5 pisos (t1 a t5). Zona suelta: NO está enlazada al mundo. Para enlazarla: cargar este archivo después de mundo.js y darle destino a la salida V
// # roca, . piso, ~ abismo, agua o lava, = puente, C cofre, V boca de la cueva, U subir, D bajar, Z grieta que regresa a la entrada
// L.arte es lo que lee bake_t.js para dibujar cada piso; L.focos, L.fuego y L.mira los usa el juego
const CUEVAS=(A=>{
const R0=(S,cx,cy,rx,ry,c='.')=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.08)S(c,x,y);};
const FUE=['255,176,96','190,70,20'],HON=['96,236,240','40,130,150'],DIA=['226,240,214','120,150,110'],LAVA=['255,120,40','170,40,10'],AZU=['150,196,255','50,80,150'];
const cueva=(id,ti,w,h,OBJ,f,o)=>{const L=A.nivel(id,'Cueva de Trolls, piso '+id[1],w,h,(R,P,S)=>{f(P,S,(...a)=>R0(S,...a),R);for(const[x,y]of OBJ)S('#',x,y);o.tras?.(S);},{an:+(id!=='t5'),dh:4,dl:6.2,luz:[150,138,132],pe:.4,vuelve:200,...o,obj:OBJ,ti});
 L.obj=OBJ;L.ve=1;L.piso=+id[1];L.arte=o.arte;L.mar=o.mar||1;L.ola=o.ola;L.focos=o.focos||[];
 L.focos.push(...OBJ.filter(q=>q[2]==='hoguera'||q[2]==='brasero').map(([x,y,k])=>[x+.5,y+.2,k==='hoguera'?150:96]));L.fuego=OBJ.filter(q=>q[2]==='hoguera'||q[2]==='brasero').map(([x,y,k])=>[x+.5,y+(k==='hoguera'?.6:-.1),k==='hoguera'?6:16]);
 L.focos.push(...(o.arte.hongo||[]).map(([x,y,r])=>[x-.5,y,r*24,HON]));
 const mir={hoguera:'una hoguera. Los troles dejaron la carne a medio asar',brasero:'un brasero de hierro. Alguien lo mantiene encendido',marmita:'una marmita. Mejor no preguntar de qué es',lena:'leña apilada',trono:'el trono de Grumdahl, de roca y pieles',col:'una columna de roca',cama:'un montón de pieles. Huele a trol',jaula:'una jaula con huesos. Alguien esperó demasiado',hongo:'un hongo más alto que tú. Brilla solo',yunque:'un yunque del tamaño de una mesa',craneo:'un cráneo de toro, enorme. No es una advertencia: es un trofeo'};
 const C={V:'la boca de la cueva. Entra aire fresco',U:'una escalera que sube',D:'un pozo con escalera. Se oyen gruñidos abajo',Z:'una grieta angosta. Se ve luz arriba',C:'un cofre',...o.dice};
 L.mira=(x,y,c)=>{const q=OBJ.find(q=>q[0]===x&&q[1]===y);if(q)return mir[q[2]];if(c==='#'&&L.hoyos.some(h=>h[0]===x&&h[1]===y+1))return'una madriguera. Se oyen risitas adentro';const v=C[c];return typeof v==='function'?v(x,y):v||(c==='#'?'roca viva':'tierra pisoteada');};
 return L;};
const tribu=['trol','chaman','trolecillo'];
return[
// 1. La boca: la tribu, sin rey
cueva('t1','Cueva de Trolls 1',52,38,[[22,24,'hoguera'],[18,22,'marmita'],[26,26,'lena'],[14,4,'trono'],[9,7,'col'],[19,7,'col'],[9,11,'col'],[19,11,'col'],[5,23,'cama'],[11,21,'jaula'],[45,33,'hongo'],[41,34,'hongo'],[47,23,'col']],(P,S,E)=>{
 E(6,32,3.4,2.4);P(1,32,6,32);P(8,32,14,32,14,28,8,28,8,24);P(14,28,18,28,18,25);      // boca y primer cruce
 E(8,21,4.2,3);P(6,19,6,16,10,16,10,13);                                              // madriguera y paso escondido al trono
 E(22,24,6.4,4);P(22,20,22,17,28,17,28,13,32,13);                                     // campamento y subida
 E(14,8,9.2,5);P(22,9,27,9,27,11,32,11);P(6,8,3,8,3,5);                               // sala del trono vacío
 E(37,12,6.4,4.4);E(38,12,3,1.9,'~');                                                 // laguna
 E(36,24.4,6.3,5.7,'~');P(28,24,45,24);P(36,16,36,33);                                // abismo con dos puentes que se cruzan
 E(45,24,3.6,3);P(45,27,45,31);E(43,33,6,2.6);P(36,33,38,33);                         // islote y hongos
 P(24,28,24,33,30,33,36,33);                                                          // rodeo por abajo
 S('C',12,22);S('C',3,4);S('C',48,34);S('C',47,25);S('V',1,32);S('D',14,6);},
 {s:83,hoyos:15,n:26,k:['trolecillo'],emb:['trolecillo','trolecillo','trolecillo','trol'],mar:9,ola:'#a8f4ee',
 zona:(x,y,i)=>x<18&&y>25?(i%3?'murcielago':'trolecillo'):x>14&&x<30&&y>19&&y<30||x<25&&y<14?tribu[i%3]:x>40&&y>19&&y<28?'hondero':y>29?(i%2?'murcielago':'trol'):x>29&&y<18?['hondero','trol','trolecillo'][i%3]:i%2?'trol':'trolecillo',
 dice:{'=':'unas tablas angostas. No mires abajo','~':(x,y)=>y<18?'una laguna helada':'el abismo. No se ve el fondo'},
 focos:[[1.4,32.5,130,DIA],[-4.6,32.4,270,DIA],[-7,27,220,DIA],[-7,37.5,220,DIA]],
 arte:{boca:1,liq:(x,y)=>y<18?'laguna':'abismo',hongo:[[45.5,33.4,4.6],[41,33.6,4],[33.4,13.6,2.6],[42,13.4,2.8]],
  piel:[[20.3,26.3,0],[25.2,23,1],[19.6,24.4,1],[24.2,26.6,0],[8.6,21.4,0],[14.5,9.4,1],[12.2,8.4,0]],totem:[[17.3,23.1],[27.2,22.4],[21.8,6.2]],hueso:[[16.2,5.5],[17.4,10.4],[10.6,9.4],[20.6,5.7]],barril:[[16.6,26.6],[12.4,5.2]],caja:[[24.2,20.55],[24.7,20.4,8],[10.9,4.4]],cristal:[[33.2,9.4],[41.6,10.6],[33.4,14.6]]}}),
// 2. Las madrigueras: túneles angostos y un solo Grumdahl
cueva('t2','Cueva de Trolls 2',47,35,[[17,17,'hoguera'],[14,15,'marmita'],[20,18,'lena'],[36,25,'trono'],[31,26,'col'],[41,26,'col'],[31,30,'col'],[41,30,'col'],[7,5,'col'],[27,5,'cama'],[24,7,'cama'],[40,6,'hongo'],[36,9,'hongo'],[5,28,'jaula'],[8,30,'jaula'],[30,17,'col']],(P,S,E)=>{
 E(6,7,4,3);E(16,6,3.4,2.4);E(26,7,4,3);E(38,8,4.8,3.2);
 E(6,18,3.4,3);E(17,17,5,3.4);E(29,17,3.6,2.8);E(41,18,2.8,2.6);
 E(7,29,4.4,3);E(20,29,4,2.6);E(36,29,8,4.6);
 P(9,7,13,7);P(19,6,22,6);P(30,8,34,8);P(38,11,38,14,41,14,41,16);P(6,10,6,15);P(9,18,12,18);P(22,16,26,16);P(16,8,16,14);
 P(27,10,27,12,22,12,22,14,20,14);P(32,18,35,18,35,20,41,20);P(18,20,18,23,13,23,13,29,11,29);P(6,21,6,26);P(24,29,28,29);P(20,26,20,23,24,23,24,20,29,20);P(41,20,41,22,44,22,44,27,43,28);
 P(3,18,2,18,2,23,4,23);
 S('U',5,4);S('D',36,27);S('C',4,23);S('C',42,9);S('C',21,31);S('C',43,31);S('C',23,8);},
 {s:29,hoyos:15,n:23,jefe:[36,29],jk:'grumbo',k:['trolecillo'],emb:['trolecillo','trolecillo','trol','trol'],pe:.45,
 zona:(x,y,i)=>x>10&&x<24&&y>12&&y<22?tribu[i%3]:x>33&&y<13?['trolecillo','hondero'][i%2]:x<13&&y>24?['trol','trolecillo'][i%2]:x>24&&y>12&&y<22?['hondero','trol'][i%2]:i%3?(i%2?'trol':'trolecillo'):'murcielago',
 arte:{pal:{cue:[20,.2,.35,.95],cue2:[27,.26,.31,.9],pisoC:[25,.28,.29,.75],pisoD:[20,.32,.23,.75]},hongo:[[38.5,8.2,5]],liq:()=>'abismo',
  piel:[[15.4,18.9,0],[19.6,15.6,1],[25.6,8.4,0],[28,7.2,1],[35,31,0],[38.4,30.6,1],[5.6,18.6,0],[7.2,17,1],[29.6,18.8,0]],totem:[[33.6,26.4],[39.4,26.4],[13.4,18.2],[25.6,15.4]],hueso:[[34.4,30.4],[39,28.4],[7.4,28.4],[6,30.6],[33,28.4],[18.4,29.4]],barril:[[20.4,15.6],[22.6,28.4],[30.2,16.6]],caja:[[28.6,5.1],[17.4,28],[18,27.9,8],[3.2,17.2]],cristal:[[15,5.4],[41.6,17]]}}),
// 3. Las aguas negras: un lago con islas; tres Grumdahls
cueva('t3','Cueva de Trolls 3',50,36,[[7,5,'col'],[43,6,'hoguera'],[40,8,'lena'],[24,16,'brasero'],[28,16,'brasero'],[24,20,'brasero'],[28,20,'brasero'],[5,28,'cama'],[8,30,'jaula'],[45,31,'hongo'],[40,31,'hongo'],[14,18,'col'],[38,20,'hongo'],[27,5,'marmita']],(P,S,E)=>{
 E(26,18,18.5,10.4,'~');E(7,7,4.6,3.4);E(26,5.6,6,2.4);E(43,7,4.6,3.2);E(7,28,4.6,3.6);E(43,29,4.8,3.6);E(26,31.4,6,2.2);
 E(26,18,4.4,3.2);E(14,19,2.6,2);E(38,19,2.6,2);E(20,11,1.8,1.3);E(33,25,1.8,1.3);
 P(11,7,20,7);P(31,6,38,6);P(5,10,5,13,4,13,4,20,6,20,6,24);P(4,17,12,17,12,19);P(16,19,22,19);P(30,18,36,18);P(40,19,47,19);P(46,10,46,14,47,14,47,23,46,23,46,26);
 P(26,8,26,14);P(26,21,26,29);P(20,7,20,18);P(33,25,33,18);P(11,30,20,30);P(32,31,38,31);P(33,26,33,30);
 S('U',5,4);S('D',43,29);S('~',14,17);S('~',14,21);S('~',38,21);S('C',9,31);S('C',20,12);S('C',46,8);S('C',33,24);S('C',14,20);},
 {s:51,hoyos:14,n:21,jefe:[26,18],jk:'grumdahl',k:['trol'],emb:['trol','trol','trolecillo','acorazado'],pe:.4,mas:[[42,27],[41,8]],ola:'#8fc4e8',
 zona:(x,y,i)=>y>10&&y<27&&x>10&&x<42?(i%2?'hondero':'trol'):x>36&&y>24?['acorazado','chaman','trol'][i%3]:x<13&&y>22?['trol','acorazado','hondero'][i%3]:['trol','chaman','hondero','trolecillo'][i%4],
 luz:[128,140,164],dice:{'=':'tablas sobre el agua. Crujen','~':'agua negra. Algo se mueve muy abajo'},focos:[[26,11,120,AZU],[17,15,110,AZU],[34,21,110,AZU],[20,24,110,AZU]],
 arte:{pal:{cue:[212,.14,.36,.95],cue2:[206,.16,.31,.9],pisoC:[214,.12,.31,.75],pisoD:[222,.14,.25,.75],agua:[208,.52,.2,1],liq:[150,.3,.25]},liq:()=>'laguna',hongo:[[42.6,30.6,5],[38.4,19.4,3]],
  piel:[[43.6,8.8,0],[41.4,5.6,1],[6,29.6,1],[26,18.4,0]],totem:[[23.4,5],[45.8,27.4],[40.4,27]],hueso:[[25.2,19.4],[27.4,17.2],[42.6,27.6],[7,26.6],[24.6,31.2]],barril:[[29.6,5],[10,28.4]],caja:[[22,4.7],[45.8,5.6]],cristal:[[7.6,8.6],[13.4,18],[24.6,30.6],[28.6,31.4],[20.6,10.6],[33.4,25.4]]}}),
// 4. Las fraguas: dos ríos de lava y puentes de piedra; cinco Grumdahls
cueva('t4','Cueva de Trolls 4',50,38,[[7,5,'col'],[25,18,'yunque'],[22,21,'brasero'],[28,21,'brasero'],[22,17,'brasero'],[28,17,'brasero'],[5,20,'cama'],[8,32,'lena'],[26,5,'marmita'],[42,17,'col'],[42,21,'col'],[38,17,'col'],[38,21,'col'],[27,33,'jaula'],[41,5,'cama']],(P,S,E,R)=>{
 for(let y=2;y<36;y++)for(const c of[15.2,33.6]){const m=c+Math.sin(y*.42+c)*1.5;for(let x=Math.round(m-1.4);x<=m+1.4;x++)S('~',x,y);}
 E(15,11,3,2.2,'~');E(34,27,3.2,2.4,'~');
 E(7,7,4.6,3.4);E(7,19,4.6,3.6);E(7,31,4.6,3);E(25,7,4.8,3.2);E(25,19,5.2,4);E(25,32,5,2.8);E(41,7,4.4,3.2);E(40,19,4.8,3.8);E(41,31,4.8,3.4);
 P(7,10,7,16);P(6,22,6,28);P(11,31,20,31);P(25,29,25,23);P(25,15,25,10);P(29,7,37,7);P(41,10,41,15);P(40,22,40,28);P(11,19,20,19);P(30,20,36,20);P(3,31,2,31,2,25,4,25);P(45,7,47,7,47,12,45,12);P(29,32,37,32);
 S('U',5,4);S('D',42,32);S('C',4,25);S('C',45,12);S('C',22,8);S('C',44,30);S('C',9,18);},
 {s:67,hoyos:14,n:19,jefe:[25,20],jk:'grumdahl',k:['trol'],emb:['trol','acorazado','acorazado'],pe:.4,mas:[[40,19],[26,7],[41,30],[7,30]],ola:'#ffd070',
 zona:(x,y,i)=>x<12?['acorazado','trol','hondero'][i%3]:x>36?['acorazado','chaman','hondero'][i%3]:['acorazado','hondero'][i%2],
 luz:[176,132,112],dice:{'=':'un puente de piedra tibia','~':'lava. El calor te seca los ojos'},
 focos:[...[3,8,13,18,23,28,33].flatMap(y=>[15.2,33.6].map(c=>[c+.5+Math.sin(y*.42+c)*1.5,y,118,LAVA]))],
 arte:{pal:{cue:[14,.16,.31,.95],cue2:[8,.2,.26,.9],pisoC:[16,.17,.28,.75],pisoD:[10,.2,.22,.75],liq:[12,.5,.24]},liq:()=>'lava',puente:'piedra',
  piel:[[6,20.8,0],[8.6,18.4,1],[42.6,6.6,0],[24,8.4,1]],totem:[[22.4,5.2],[44.4,28.6],[37.8,29]],hueso:[[24.6,21.8],[41,20.4],[8,30.4],[39.4,31.6],[26,31]],barril:[[29.2,18.4],[22,31.2],[9.6,30]],caja:[[20.6,18.2],[21,18.1,8],[39,5.2]],cristal:[],picos:1}}),
// 5. El laberinto: casi puros Grumdahls y el Minotauro al centro
cueva('t5','Cueva de Trolls 5',49,43,[[19,19,'brasero'],[29,19,'brasero'],[19,24,'brasero'],[29,24,'brasero'],[24,17,'craneo'],[4,4,'brasero'],[44,4,'brasero'],[4,38,'brasero'],[44,38,'brasero']],(P,S,E,R)=>{
 P(3,3,45,3,45,39,3,39,3,3);P(8,8,40,8,40,34,8,34,8,8);P(13,13,35,13,35,29,13,29,13,13);R(18,18,30,25);
 for(const[x,y]of[[2,2],[42,2],[2,37],[42,37]])R(x+1,y+1,x+3,y+3);
 // huecos que cortan los anillos: obligan a rodear
 for(const[x,y]of[[34,3],[35,3],[36,3],[3,16],[3,17],[3,18],[20,39],[21,39],[22,39],[40,26],[40,27],[40,28],[15,34],[16,34],[17,34],[27,8],[28,8],[29,8],[13,24],[13,25],[13,26]])S('#',x,y);
 // pasos entre anillos
 P(45,21,40,21);P(3,26,8,26);P(12,3,12,8);P(31,39,31,34);P(20,8,20,13);P(35,17,40,17);P(24,34,24,32);P(8,20,13,20);P(24,25,24,29);
 // callejones y salas chicas
 P(24,3,24,6);P(45,30,43,30);P(8,14,10,14);P(33,8,33,11);P(28,13,28,15);P(10,39,10,36);P(40,12,38,12);P(20,29,20,31);
 R(23,38,25,39);R(39,20,41,22);R(7,25,9,27);R(19,12,21,14);R(34,16,36,18);R(11,7,13,9);R(30,33,32,35);
 S('U',24,37);S('Z',26,18);S('C',24,6);S('C',43,30);S('C',10,14);S('C',33,11);S('C',28,15);S('C',38,12);S('C',18,34);S('C',21,18);S('C',27,18);},
 {s:91,hoyos:10,n:5,jefe:[24,21],jk:'minotauro',k:['acorazado'],emb:['acorazado','trol'],pe:.3,dl:7,mas:[[12,8],[31,34],[40,21],[8,26],[20,13],[35,17],[4,5],[43,39],[44,5],[8,12],[15,29]],
 luz:[164,130,124],focos:[[24.5,21.5,170,FUE]],
 arte:{pal:{cue:[8,.13,.37,1],cue2:[4,.16,.31,.95],pisoC:[18,.11,.34,.8],pisoD:[8,.15,.27,.8],liq:[355,.45,.24]},muro:'sillar',liq:()=>'abismo',
  piel:[],totem:[[20.6,18.4],[28.4,18.4]],hueso:[[22,22.4],[26.4,20],[25.6,24.4],[20.4,20.6],[28.4,22.6],[23,19.8],[12,8.2],[40.4,20.6],[8.4,26.4],[20.6,12.6],[35.4,17.4],[31.4,34.4]],barril:[],caja:[],cristal:[]}})];
})(typeof ALC!=='undefined'?ALC:require('./mapas.js'));
if(typeof module!=='undefined')module.exports=CUEVAS;
else{
// escaleras entre pisos. La grieta del piso 5 regresa a la entrada, pero solo con el Minotauro muerto. La salida V la agrega quien enlace la cueva
window.CUEVA_ESC=(nidos,aviso)=>{const r=[],P=(L,c)=>L.esc.find(e=>e.c===c);for(let i=0;i<4;i++){const a=CUEVAS[i],b=CUEVAS[i+1],d=P(a,'D'),u=P(b,'U'),c='t'+(i+1)+(i+2);r.push({m:a.id,x:d.x,y:d.y,c,a:b.id,t:'Bajar al piso '+(i+2)},{m:b.id,x:u.x,y:u.y,c,a:a.id,t:'Subir al piso '+(i+1)});}
 const z=P(CUEVAS[4],'Z');r.push({m:'t5',x:z.x,y:z.y,c:'tz',a:'t1',t:'Salir por la grieta',f:()=>!nidos().t5.n.some(n=>n.k==='minotauro'&&n.vivo&&!n.vivo.dead)||(aviso('Con el Minotauro detrás no hay tiempo de trepar.'),0)},{m:'t1',x:-9,y:-9,c:'tz',a:'t5',t:'',ll:[4,32]});return r;};
ALC.push(...CUEVAS);for(const L of CUEVAS)AGUA[L.id]=[];window.MAPA_T=(id,w)=>AGUA[id].push(...w);
// criaturas nuevas: filas 25 a 27 de la hoja b3 y fila 4 de bj
const G0=FOES.grumbo;Object.assign(G0,{def:14,dmg:34,z:'Cueva de Trolls'}); // medido con tgrum.py: con 24 de defensa el guerrero y el arquero casi no le ganaban
Object.assign(FOES,{
trolecillo:{arroja:'piedra',n:'Trolecillo',b:25,nv:4,z:'Cueva de Trolls',exp:20,hp:78,def:5,mdef:4,spd:.3,h:26,dmg:14,cd:1.15,con:['trolecillo','trolecillo'],bot:['oro','manzana','rojac'],d:'Chico, orejón y rápido. Se ríe mientras te rodea.'},
hondero:{n:'Trol hondero',b:26,nv:5,z:'Cueva de Trolls',exp:38,hp:125,def:8,mdef:6,spd:.5,h:42,dmg:19,cd:2,r:5,tiro:'piedra',con:['trol'],bot:['oro','verde','pantalont'],d:'Tira piedras desde lejos. Del otro lado de un puente es un problema.'},
acorazado:{n:'Trol acorazado',b:27,nv:7,z:'Cueva de Trolls, piso 3',exp:75,hp:290,def:22,mdef:6,spd:.55,h:48,dmg:31,cd:1.8,ab:['tajo'],sk:5,furia:1,con:['trol'],bot:['oro','verde','grebas'],d:'Trae puesto el hierro de los que no volvieron. Contra la magia no le sirve.'},
grumdahl:{...G0,jefe:0,comun:1,hp:980,def:18,dmg:44,nv:9,exp:190,z:'Cueva de Trolls, piso 3',con:['trol'],bot:['oro','rojaf','verdef'],d:'Más viejo y más ancho que el del piso 2. Resulta que el rey era el débil.'},
minotauro:{n:'Minotauro',el:'El ',b:28,jefe:1,vuelve:600,nv:12,z:'Cueva de Trolls, piso 5',rompe:1,exp:900,hp:2600,def:26,mdef:10,spd:.38,h:70,dmg:62,cd:1.7,ab:['carga','area','tajo'],sk:2.6,furia:1,bot:['oro','rojaf','verdef','cascom'],d:'Cuida el laberinto, o algo que hay debajo. Embiste en línea recta: que se estrelle contra el muro. Su hacha parte armaduras: junto a él tu defensa vale menos de la mitad.'}});
junta('t',{murcielago:[['oro',.4,1,5],['antorcha',.05]],trolecillo:[['oro',.6,3,8],['manzana',.09],['rojac',.06]],trol:[['oro',.8,8,16],['roja',.09],['verde',.07],['cuerda',.03],['arma2',.015],['botast',.02]],hondero:[['oro',.7,6,14],['verde',.09],['pantalont',.02]],chaman:[['oro',.8,8,18],['azul',.14],['azulf',.04],['astas',.03]],
acorazado:[['oro',.85,12,24],['roja',.1],['verde',.1],['faldar',.02],['tachonado',.015]],grumbo:[['oro',1,90,140],['rojaf',.5],['anillor',.08]],grumdahl:[['oro',1,30,55],['rojaf',.1],['verdef',.08],['azulf',.08],['anilloh',.03]],minotauro:[['oro',1,180,260],['rojaf',1],['azulf',.5],['verdef',.5],['cascom',.1]]});
// cofres: al enlazar la zona deben quedar al final de COFRES. El oro es el máximo, sale entre 40% y 100%
const co=(m,n,x,y,...i)=>COFRES.push({n,m,t:[[x,y]],i});
co('t1','Cofre de la madriguera',12,22,['oro',40],['roja',2],['verde',1]);co('t1','Cofre junto al trono',3,4,['oro',45],['roja',2]);co('t1','Cofre entre hongos',48,34,['oro',50],['azul',2],['azulf',1]);co('t1','Cofre del islote',47,25,['oro',60],['verdef',1]);
co('t2','Cofre del túnel',4,23,['oro',45],['verde',2]);co('t2','Cofre entre hongos',42,9,['oro',50],['azul',3]);co('t2','Cofre de los huesos',21,31,['oro',50],['roja',2]);co('t2','Cofre de las pieles',23,8,['oro',40],['queso',3]);co('t2','Tesoro de Grumdahl',43,31,['oro',120],['rojaf',2],['escarpes',1]);
co('t3','Cofre mojado',9,31,['oro',60],['azulf',1]);co('t3','Cofre de la isla chica',20,12,['oro',60],['rojaf',1]);co('t3','Cofre de la hoguera',46,8,['oro',70],['verdef',1]);co('t3','Cofre hundido',33,24,['oro',80],['cresta',1]);co('t3','Cofre del pilar',14,20,['oro',60],['roja',3]);
co('t4','Cofre tiznado',4,25,['oro',80],['rojaf',1]);co('t4','Cofre del corredor',45,12,['oro',80],['azulf',2]);co('t4','Cofre de la marmita',22,8,['oro',70],['verdef',2]);co('t4','Cofre del herrero',44,30,['oro',110],['rojaf',2]);co('t4','Cofre caliente',9,18,['oro',70],['bruno',1]);
for(const[x,y,...i]of[[24,6,['rojaf',1]],[43,30,['azulf',2]],[10,14,['verdef',2]],[33,11,['rojaf',1]],[28,15,['azulf',1]],[38,12,['rojaf',2]],[18,34,['verdef',1],['rojaf',1]]])co('t5','Cofre del laberinto',x,y,['oro',90],...i);
co('t5','Tesoro del Minotauro',21,18,['oro',250],['rojaf',3],['placas',1]);co('t5','Ofrenda al Minotauro',27,18,['oro',150],['azulf',3],['gota',1]);}

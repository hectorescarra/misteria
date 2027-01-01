// Minas de Durnhal (m1 a m4, nivel 12 a 15). Mismo formato que zonas.js; las dibuja bake_t.js N ./web/minas.js
// riel: recorridos de las vagonetas (van y vienen). v: casillas por segundo, d: segundos de espera en cada punta
const MINAS=(A=>{
const E0=(S,cx,cy,rx,ry,c='.')=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.08)S(c,x,y);};
const DIA=['232,240,252','130,150,180'],AZ=['150,214,255','40,90,150'],NOM='Minas de Durnhal';
const mir={col:'una columna de roca. Si se cae, se cae todo',lena:'puntales de repuesto. Nadie los puso a tiempo',yunque:'un yunque. Aquí arreglaban los picos',vagon:'una vagoneta volcada',mineral:'mineral recién sacado. Brilla solo',puntal:'un puntal. Cruje',cabria:'una cabria para bajar gente y subir piedra',brasero:'un brasero de hierro. El carbón sigue encendido'};
const zona=(id,w,h,OBJ,f,o)=>{const L=A.nivel(id,NOM+', piso '+id[1],w,h,(R,P,S)=>{f(P,S,(...a)=>E0(S,...a),R);for(const[x,y]of OBJ)S('#',x,y);},{an:1,junta:4,dh:4,dl:5.4,pe:.4,vuelve:140,...o,obj:OBJ,ti:NOM+' '+id[1]});
 L.obj=OBJ;L.ve=1;L.piso=+id[1];L.lugar='en las '+NOM+', piso '+id[1];L.arte={piel:[],totem:[],hueso:[],barril:[],caja:[],cristal:[],liq:()=>'abismo',mina:1,...o.arte};L.mar=o.arte.boca?9:1;L.focos=o.focos||[];
 const F=OBJ.filter(q=>q[2]==='brasero');L.focos.push(...F.map(([x,y])=>[x+.5,y+.2,96]));L.fuego=F.map(([x,y])=>[x+.5,y-.1,16]);
 // recorridos casilla por casilla
 L.riel=(o.riel||[]).map(q=>{const t=[],p=q.p;let[x,y]=p[0];t.push([x,y]);for(const[X,Y]of p.slice(1))while(x!==X||y!==Y){x+=Math.sign(X-x);y+=Math.sign(Y-y);t.push([x,y]);}return{t,v:q.v||5,d:q.d||3,o:q.o||0};});L.arte.riel=L.riel.map(q=>q.t);const RI=new Set(L.riel.flatMap(q=>q.t.map(String)));
 const C={V:'la bocamina. Entra aire helado',U:'una escalera que sube',D:'un tiro con escalera',C:'un cofre','=':'tablas sobre el vacío','~':'el vacío. Una piedra tarda mucho en sonar'};
 L.mira=(x,y,c)=>{const q=OBJ.find(q=>q[0]===x&&q[1]===y);if(q)return mir[q[2]];if(RI.has(x+','+y))return'los rieles. Si vibran, quítate';if(c==='#'&&L.hoyos.some(h=>h[0]===x&&h[1]===y+1))return'un túnel chico. Alguien cava del otro lado';return C[c]||(c==='#'?'roca con vetas de plata honda':'grava y polvo de piedra');};
 return L;};
const boca=[[1.4,32.5,130,DIA],[-4.6,32.4,270,DIA],[-7,27,220,DIA],[-7,37.5,220,DIA]];
const pi={pal:{cue:[212,.13,.36,.95],cue2:[216,.17,.29,.9],pisoC:[208,.09,.32,.75],pisoD:[214,.13,.25,.75],liq:[200,.55,.5]}};
return[
zona('m1',48,38,[[11,23,'lena'],[16,25,'yunque'],[13,22,'vagon'],[7,11,'mineral'],[11,14,'mineral'],[28,11,'cabria'],[22,13,'lena'],[36,6,'mineral'],[36,17,'puntal'],[21,30,'puntal'],[30,30,'puntal'],[43,27,'puntal'],[43,15,'puntal']],(P,S,E,R)=>{
 E(6,32,3.4,2.4);P(1,32,6,32);P(8,32,10,32);R(10,31,41,32);R(41,8,42,32);                     // boca, galería y tiro del riel: dos casillas, una es de la vagoneta
 E(13,24,5,3);P(13,27,13,30);E(25,22,7,4.4,'~');P(17,22,40,22);P(25,16,25,30); // almacén y puentes
 E(25,12,5,3);E(9,12,5,3.2);P(13,12,20,12);P(9,15,9,21);P(30,12,40,12);
 E(38,6,4.4,2.4);P(35,18,35,14,33,14,33,12);P(35,20,35,22);E(35,19,1.4,1.2);E(43,20,1,1);E(20,29,1.4,1);
 S('V',1,32);S('D',36,4);},
 {s:101,hoyos:11,n:25,k:['picador'],emb:['picador','picador','gusanor'],luz:[150,158,176],
 zona:(x,y,i)=>x<18&&y>18&&y<29?['picador','dinamitero'][i%2]:y<16?['picador','gusanor','dinamitero'][i%3]:['picador','picador','gusanor'][i%3],focos:[...boca],
 riel:[{p:[[11,32],[42,32],[42,9]],v:4.6,d:3.4}],
 arte:{...pi,boca:1,barril:[[10.2,22.2],[29.2,10.2]],caja:[[15.8,22.2],[16.3,22.1,8],[21.2,10.3]],cristal:[[6.6,13.2],[39.8,7.4]]}}),
zona('m2',46,36,[[4,7,'mineral'],[24,5,'vagon'],[41,6,'mineral'],[5,19,'lena'],[20,17,'col'],[25,19,'col'],[40,17,'mineral'],[6,30,'mineral'],[21,29,'cabria'],[26,30,'lena'],[36,30,'mineral'],[9,18,'puntal'],[35,20,'puntal']],(P,S,E,R)=>{
 E(6,6,4,3);E(22,6,5,3);E(39,7,4.4,3.4);E(7,18,4,3);E(22.5,18,5.4,3.6);E(38,18,4.6,3.2);E(7,29,4,3);E(23,29,5,3);E(38,29,5,3.2);
 P(9,6,17,6);P(26,6,35,6);P(10,18,18,18);P(27,18,34,18);P(10,29,19,29);P(27,29,34,29);          // de sala en sala hay que cruzar un riel
 P(14,3,14,33);P(31,3,31,33);for(const y of[11,24]){P(13,y,15,y);P(30,y,32,y);}                    // tiros con refugios a los lados
 P(7,9,7,15);P(22,9,22,14);P(38,10,38,15);P(7,21,7,26);P(23,21,23,26);P(38,21,38,26);P(14,33,12,33);
 S('U',6,3);S('D',40,31);S('C',11,33);},
 {s:117,hoyos:13,n:27,k:['picador'],emb:['picador','gusanor','picador'],luz:[136,150,184],
 zona:(x,y,i)=>x>33?['golemv','picador','dinamitero'][i%3]:x>17&&x<29?['picador','dinamitero','gusanor'][i%3]:['picador','gusanor','picador'][i%3],focos:[[22.5,18,130,AZ],[38,18,100,AZ]],
 riel:[{p:[[14,3],[14,32]],v:5.4,d:2.6},{p:[[31,33],[31,3]],v:5.4,d:2.2,o:3}],
 arte:{...pi,pal:{...pi.pal,pisoC:[214,.12,.3,.75],liq:[196,.7,.55]},barril:[[25.8,4.6],[3.6,28]],caja:[[19,4.7],[19.5,4.6,8]],cristal:[[7.6,4.2],[40.4,9.2],[4.6,17.2],[24.4,16],[20.6,20.6],[41,19.6],[36.4,16.4],[8.8,30.4],[41,28],[36,27.6]]}}),
zona('m3',46,36,[[4,31,'mineral'],[41,4,'vagon'],[7,31,'lena'],[38,4,'mineral'],[20,16,'brasero'],[26,16,'brasero'],[6,16,'puntal'],[40,21,'puntal'],[16,3,'puntal'],[30,3,'puntal']],(P,S,E,R)=>{
 E(23,18,15,10.6,'~');E(6,5,3.8,2.6);E(40,5,3.8,2.6);E(6,31,3.8,2.6);E(40,31,3.8,2.6);E(23,17.6,4.6,3.2);
 R(9,4,37,5);P(5,8,5,28);P(41,8,41,28);R(9,31,37,32);P(3,18,18,18);P(28,18,42,18);P(23,5,23,14);P(23,21,23,31); // pozo con cuatro puentes; por los de los lados pasa el riel
 E(13,17,1.2,1);E(33,19,1.2,1);E(4,18,1.6,2.2);E(41,18,1.6,2.2);
 S('U',5,3);S('D',42,31);S('C',21,16);},
 {s:131,hoyos:12,n:24,k:['picador'],emb:['picador','gusanor','dinamitero'],luz:[128,140,170],
 zona:(x,y,i)=>x>17&&x<29&&y>10&&y<25?'golemv':x>35?['golemv','dinamitero','gusanor'][i%3]:y<8?['picador','dinamitero','picador'][i%3]:['picador','golemv','gusanor','dinamitero'][i%4],focos:[[23,18,150,AZ],[13,18,80,AZ],[33,18,80,AZ]],
 riel:[{p:[[3,18],[42,18]],v:6,d:3},{p:[[37,32],[9,32]],v:5.4,d:3,o:2}],
 arte:{...pi,barril:[[8.4,3.4]],caja:[[37.2,29.6]],cristal:[[26,15.6],[19.6,16.2],[26.4,20],[7.4,6.2],[42,6.4],[39,29.4],[4.4,29.6]]}}),
zona('m4',44,38,[[16,14,'col'],[28,14,'col'],[16,27,'col'],[28,27,'col'],[4,14,'mineral'],[37,14,'mineral'],[5,26,'vagon'],[37,27,'mineral'],[20,6,'brasero'],[24,6,'brasero'],[18,34,'lena'],[26,33,'vagon']],(P,S,E,R)=>{
 E(22,20.5,11,8.6);E(22,33.4,5,2.2);P(22,31,22,28);E(5.6,20.5,3.8,7);E(38.4,20.5,3.8,7);R(8,17,11,17);R(33,17,36,17);R(8,24,11,24);R(33,24,36,24);
 E(22,6,5,2.6);P(22,9,22,12);P(5,28,5,33,17,33);P(39,28,39,33,27,33);P(17,6,5,6,5,13);P(27,6,39,6,39,13);
 S('U',19,32);S('C',22,4);},
 {s:149,hoyos:11,n:17,k:['picador'],emb:['picador','picador','dinamitero'],luz:[126,142,180],jefe:[22,20],jk:'druvok',
 zona:(x,y,i)=>x>10&&x<34&&y>11&&y<30?['picador','dinamitero'][i%2]:['golemv','gusanor','picador','dinamitero'][i%4],focos:[[22,20.5,210,AZ],[5.6,20,100,AZ],[38.4,20,100,AZ]],
 riel:[{p:[[3,17],[41,17]],v:6,d:2.6},{p:[[41,24],[3,24]],v:6,d:2.6,o:3.4}],
 arte:{...pi,pal:{...pi.pal,cue:[214,.18,.34,.95],pisoC:[216,.15,.3,.75],pisoD:[220,.2,.23,.75],liq:[198,.85,.58]},barril:[[24.6,31.6]],caja:[[19,31.7]],cristal:[[13,16],[31,16],[13,25.6],[31,25.6],[18.4,12.8],[25.8,12.8],[19,28.2],[25,28.2],[4,18],[40,22],[24.6,4.4],[19.4,4.6]]}}),
];
})(typeof ALC!=='undefined'?ALC:require('./mapas.js'));
if(typeof module!=='undefined')module.exports=MINAS;
else{
window.MINAS_ESC=()=>{const r=[],P=(L,c)=>L.esc.find(e=>e.c===c);for(let i=0;i<3;i++){const a=MINAS[i],b=MINAS[i+1],d=P(a,'D'),u=P(b,'U'),c='m'+(i+1)+(i+2);r.push({m:a.id,x:d.x,y:d.y,c,a:b.id,t:'Bajar al piso '+b.piso},{m:b.id,x:u.x,y:u.y,c,a:a.id,t:'Subir al piso '+a.piso});}return r;};
ALC.push(...MINAS);for(const L of MINAS)AGUA[L.id]=[];window.MAPA_T??=(id,w)=>AGUA[id].push(...w);
// criaturas: bloques 17 a 20 de la hoja b3 y fila 8 de bj (atlas11.js)
const zm='Minas de Durnhal';
Object.assign(FOES,{
picador:{arroja:'piedra',n:'Kóbold picador',b:42,nv:11,z:zm,exp:85,hp:320,def:14,mdef:8,spd:.33,h:36,dmg:40,cd:1.25,con:['picador','picador'],bot:['oro','verde'],d:'Chico, terco y con una vela en la cabeza. Donde pica uno pican cinco.'},
dinamitero:{n:'Kóbold dinamitero',b:43,nv:12,z:zm,exp:105,hp:250,def:8,mdef:8,spd:.46,h:38,dmg:34,cd:2.1,r:5,tiro:'piedra',ab:['bomba'],sk:4.6,con:['picador'],bot:['oro','roja'],d:'Avienta la carga y se tapa los oídos. A su pólvora le da igual a quién le toque.'},
gusanor:{n:'Gusano de roca',b:44,nv:13,z:zm,exp:125,hp:420,def:26,mdef:10,spd:.58,h:36,dmg:50,cd:1.8,ab:['bajo'],sk:4.2,con:['picador'],bot:['oro','azul'],d:'Se entierra y sale debajo de ti. Le creció la veta en el lomo.'},
golemv:{n:'Gólem de veta',b:45,comun:1,nv:14,z:zm+', piso 2',exp:250,hp:860,def:46,mdef:6,spd:.6,h:56,dmg:62,mag:1,cd:2,ab:['area','roca'],sk:4,con:['picador'],bot:['oro','rojaf','azulf'],d:'La montaña, cansada de que le saquen cosas. La veta de su puño quema: la armadura no la para. La magia tampoco la para él.'},
druvok:{n:'Druvok, el Capataz',b:46,jefe:1,vuelve:600,nv:15,z:zm+', piso 4',exp:1500,hp:3300,def:30,mdef:14,spd:.4,h:70,dmg:66,cd:1.7,ab:['silba','area','tajo','llama'],sk:2.6,furia:1,bot:['oro','rojaf','azulf','verdef'],d:'Se quedó abajo el día del derrumbe y siguió trabajando. La veta le creció encima. Chifla y las vagonetas le obedecen.'}});
FOES.lobov={n:'Lobo de Verda',b:7,nv:7,z:'Caminos de Verda',exp:28,hp:150,def:8,mdef:5,spd:.27,h:24,dmg:21,cd:1.15,con:['lobov','lobov'],bot:[],d:'Más grande que los de Nethrún, y con menos miedo a la gente.'};BOTIN.lobov=[];
Object.assign(BOTIN,{picador:[['oro',.8,12,24],['roja',.07],['verde',.07]],dinamitero:[['oro',.85,14,28],['rojaf',.04],['azul',.07]],gusanor:[['oro',.7,16,30],['verdef',.04],['azulf',.04]],golemv:[['oro',1,34,60],['rojaf',.12],['azulf',.08]],druvok:[['oro',1,240,340],['rojaf',1],['azulf',.6],['verdef',.6]]});
// armadura de Durnhal y el collar del jefe (plan de objetos)
suma('m',{picador:[['dur4',.012]],dinamitero:[['dur1',.02]],gusanor:[['dur3',.02]],golemv:[['dur2',.035]],druvok:[['veta',.1]]});
// cofres: 3 en los cuatro pisos (DECISIÓN DEL USUARIO: pocos)
for(const[i,n,...q]of[[1,'Caja del pagador',['oro',140],['verdef',1]],[2,'Cofre en medio del pozo',['oro',180],['rojaf',2]],[3,'Ahorros de Druvok',['oro',320],['rojaf',2],['azulf',1]]])COFRES.push({n,m:MINAS[i].id,t:[MINAS[i].cof[0]],i:q});
}

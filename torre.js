// Torre de Orcos: 8 pisos (o1 a o8), angosta y por dentro como una casa. Zona suelta: NO está enlazada al mundo. Para enlazarla: cargar este archivo después de mundo.js y darle destino a la salida V
// Cada piso es un plano de 15x15 casillas dentro de una malla de 37x37 (lo de afuera es paisaje). # muro, . piso, C cofre, U subir, D bajar, V salida; minúsculas: muebles que estorban
// a armas, b barril, c cama, e estatua, f brasero, g costal, h hogar, i librero, j jaula, k marmita, l estante, m mesa, n leña, p columna, q mesa de mapas, s escalera, t trono, u tambor, x caja, y yunque
const TORRE=(A=>{
const OX=11,OY=10,W=37,H=37;
const FUE=['255,176,96','190,70,20'];
const DI={a:'armas colgadas. Todas con dueño',b:'un barril de algo que no es cerveza',c:'una cama de orco. Paja, pieles y malas noches',e:'la estatua de un capitán viejo. Le falta la nariz',f:'un brasero de hierro. Alguien lo mantiene encendido',g:'un costal de grano robado',h:'el hogar. Todavía hay brasas',i:'un librero. Los lomos están en una letra que no conoces',j:'una jaula. Adentro quedan huesos y una cuchara',k:'una marmita. Mejor no preguntar de qué es',l:'un estante con frascos',m:'una mesa larga, llena de marcas de cuchillo',n:'leña apilada',p:'una columna de piedra',q:'un mapa del valle clavado con dagas. Valdruin tiene una marca roja',s:'una escalera de madera',t:'el trono de Karzhul, hecho de escudos ajenos',u:'un tambor de guerra. Se oye en todo el valle',x:'cajas con el sello de Valdruin',y:'un yunque. Está tibio'};
const piso=(n,ti,plano,bichos,o)=>{plano.forEach((r,y)=>{if(r.length!==15)throw Error('piso '+n+' renglón '+y+': '+r.length);});if(plano.length!==15)throw Error('piso '+n+': '+plano.length+' renglones');
 // muebles: casillas pegadas con la misma letra forman una sola pieza
 const obj=[],mue=[],ya=new Set();plano.forEach((r,y)=>[...r].forEach((c,x)=>{if(!DI[c])return;obj.push([x+OX,y+OY,c]);if(ya.has(x+','+y))return;let w=1,h=1;if('acfhilmnqsgxb'.includes(c)){while(plano[y][x+w]===c&&!/[cbxg]/.test(c))w++;while(plano[y+h]?.[x]===c&&!/[bxg]/.test(c))h++;}for(let j=0;j<h;j++)for(let i=0;i<w;i++)ya.add((x+i)+','+(y+j));mue.push({k:c,x:x+OX,y:y+OY,w,h});}));
 const L=A.nivel('o'+n,'Torre de Orcos, piso '+n,W,n===1?42:H,(R,P,S)=>{plano.forEach((r,y)=>[...r].forEach((c,x)=>S(DI[c]?'#':c,x+OX,y+OY)));if(n===1){S('.',18,25);R(14,26,22,30);S('V',18,31);}},{s:n*13,junta:4,dh:9,dl:4.4,hoyos:0,n:0,k:['orco'],emb:['orco'],pe:0,luz:[206,186,160],vuelve:200,...o,obj,ti});
 L.nidos=bichos.map(([k,x,y])=>({x:x+OX,y:y+OY,k}));L.obj=obj;L.mue=mue;L.pisoN=n;L.arte=o.arte||{};L.tubos=[];
 L.focos=[...mue.filter(q=>q.k==='f').map(q=>[q.x+.5,q.y+.2,104,FUE]),...mue.filter(q=>q.k==='h').map(q=>[q.x+q.w/2,q.y+.8,150,FUE]),...mue.filter(q=>q.k==='k').map(q=>[q.x+.5,q.y+.6,70,FUE]),...(o.focos||[])];L.fuego=[...mue.filter(q=>q.k==='f').map(q=>[q.x+.5,q.y-.1,16]),...mue.filter(q=>q.k==='h').map(q=>[q.x+q.w/2,q.y+.75,5])];
 const C={V:'el camino de regreso',U:'una escalera que sube',D:'la escalera por donde subiste',C:'un cofre'};
 L.mira=(x,y,c)=>{const q=obj.find(q=>q[0]===x&&q[1]===y);if(q)return DI[q[2]];if(C[c])return C[c];if(c==='#')return x<OX-1||x>OX+15||y<OY-1||y>OY+15?(n===1?'el monte cerrado':n<5?'el bosque, allá abajo':'nubes. No mires abajo'):'un muro de la torre';return y>OY+15?'tierra pisoteada':n===8?'las losas de la azotea':'duela de madera. Cruje';};
 return L;};
return[
piso(1,'El zaguán',[
'...#.hh..m#bbxx',
'.s.#.....m#...x',
'.s.......m#....',
'.U.............',
'...............',
'a..#.mmm..#n...',
'a..#......#n...',
'############...',
'a..#.......#...',
'a..#f.....f#..b',
'...............',
'..............b',
'n..#.......#...',
'n..#f.....f#...',
'...#.......#.x.'],[['orco',10,17],['orco',5,11],['orco',13,11],['lancero',13,2],['orco',8,4],['orco',5,6],['lancero',1,5]],{arte:{suelo:[[11,8,3,7,'losa'],[4,0,6,7,'losa'],[4,8,7,7,'losa']],tapete:[[6,10,3,5,'red']],bandera:[[5,8],[9,8]]}}),
piso(2,'El cuartel',[
'....c.c.c.#...a',
'.D..c.c.c.#...a',
'..........#...a',
'######...##....',
'c.......#......',
'c.......#..mm..',
'....#####..mm..',
'c...#......mm..',
'c...#..........',
'.......f.......',
'c......#####...',
'c...#..#.......',
'....#..#.b...s.',
'#...#..#.b...s.',
'x......#.....U.'],[['orco',5,2],['orco',9,1],['lancero',4,4],['orco',2,6],['orco',2,10],['lancero',5,12],['orco',9,8],['orco',13,6],['lancero',12,2],['orco',11,13]],{arte:{tapete:[[9,4,5,5,'brown']],bandera:[[12,0],[2,0]]}}),
piso(3,'La cocina',[
'hhh.bb.#..#....',
'k......#..#..s.',
'.....k....#..s.',
'..mm......#..U.',
'..mm...#..#....',
'.......#..#...#',
'..mm...#.......',
'..mm...#......l',
'####...########',
'.......#....x..',
'.mmmm.......xx.',
'.mmmm..........',
'.............D.',
'.mmmm..#x......',
'.mmmm..#xx.....'],[['orco',5,11],['orco',5,14],['orco',3,9],['furioso',5,5],['orco',1,2],['lancero',6,0],['orco',9,6],['lancero',9,1],['orco',12,7],['orco',11,2]],{arte:{suelo:[[0,0,7,8,'losa'],[8,0,2,8,'losa']],bandera:[[3,9]]}}),
piso(4,'La herrería',[
'aaaa.hhh.n#....',
'.........n#..D.',
'..y...y........',
'...............',
'..............b',
'#######...#####',
'a..C..#........',
'a........mm....',
'.........mm...a',
'..............a',
'###########...#',
'....#....#.....',
'.s....bb.......',
'.s............n',
'.U....xx......n'],[['furioso',4,3],['orco',7,1],['lancero',1,4],['furioso',8,7],['orco',12,8],['lancero',13,6],['orco',3,8],['furioso',12,12],['orco',6,13],['lancero',3,12]],{arte:{suelo:[[0,0,10,5,'losa'],[7,6,8,4,'losa']],bandera:[[12,11]]},focos:[]}),
piso(5,'El calabozo',[
'...#..j#j..j#..',
'.s.#...#....#..',
'.s.....#....#..',
'.U.....#....#..',
'...#...#....#.b',
'####..###..##..',
'...............',
'#..##..##..#..#',
'j..#...#..j#...',
'...#...#...#...',
'..j#.j.#...#..j',
'############...',
'.D.............',
'.........jj...f',
'....jj.........'],[['huargo',6,13],['huargo',8,12],['orco',12,12],['furioso',13,9],['huargo',2,6],['huargo',10,6],['orco',14,6],['huargo',2,9],['huargo',5,9],['huargo',9,3],['furioso',5,2],['lancero',14,2]],{luz:[176,160,146],arte:{suelo:[[0,0,15,15,'losa']],bandera:[]}}),
piso(6,'La sala de los tambores',[
'...#.f.....f.#i',
'.D.#....u....#i',
'...#.........#.',
'...#..e...e..#.',
'...............',
'...............',
'#..##########..',
'c..#...........',
'c..#.i.i.i.....',
'...#.i.i.i.....',
'k....i.i.i.#...',
'...........####',
'c..........#.s.',
'c..#.q.......s.',
'x..#.........U.'],[['orco',2,4],['orcochaman',8,2],['orco',5,4],['furioso',11,4],['orcochaman',14,3],['orco',13,8],['lancero',13,10],['orcochaman',8,8],['furioso',6,11],['orco',9,12],['orco',2,9]],{arte:{tapete:[[5,1,7,4,'purple']],bandera:[[5,0],[11,0],[8,0]]}}),
piso(7,'Los aposentos del capitán',[
'cc.i.#..qqq..#.',
'cc...#..qqq..#.',
'...............',
'...............',
'e....#f.....f#.',
'#..#######...#.',
'...#.........#.',
'a..#e..e..e..#.',
'a..#.........#.',
'...#e..e..e..#C',
'#..##...#######',
'....#..........',
'.s..#...b....D.',
'.s..#...b......',
'.U..#..........'],[['furioso',9,11],['capitan',7,8],['orco',11,8],['orcochaman',9,3],['capitan',8,3],['furioso',12,2],['capitan',14,6],['orcochaman',3,1],['furioso',2,3],['capitan',1,8],['furioso',2,12]],{arte:{tapete:[[6,0,7,5,'red'],[0,0,5,5,'brown'],[6,6,3,4,'red']],bandera:[[1,0],[7,0],[11,0],[5,6],[11,6]]}}),
piso(8,'La azotea',[
'f..e...t...e..f',
'...............',
'...............',
'..p.........p..',
'...............',
'...............',
'..p.........p..',
'...............',
'f....f...f....f',
'#####.....#####',
'C..#.......#..x',
'...#.......#...',
'...............',
'.D.#.......#...',
'...#.f...f.#...'],[['karzhul',7,3],['capitan',12,4],['orcochaman',8,10],['orco',6,12],['orco',13,11]],{luz:[190,186,206],arte:{azotea:1,suelo:[[0,0,15,15,'azotea']],tapete:[[6,1,3,8,'red']],bandera:[]}})];
})(typeof ALC!=='undefined'?ALC:require('./mapas.js'));
if(typeof module!=='undefined')module.exports=TORRE;
else{
window.TORRE_ESC=()=>{const r=[],P=(L,c)=>L.esc.find(e=>e.c===c);for(let i=0;i<7;i++){const a=TORRE[i],b=TORRE[i+1],u=P(a,'U'),d=P(b,'D'),c='o'+(i+1)+(i+2);r.push({m:a.id,x:u.x,y:u.y,c,a:b.id,t:'Subir al piso '+(i+2)},{m:b.id,x:d.x,y:d.y,c,a:a.id,t:'Bajar al piso '+(i+1)});}return r;};
ALC.push(...TORRE);for(const L of TORRE)AGUA[L.id]=[];
// criaturas nuevas: bloques 6 a 9 de la hoja b3 y fila 5 de bj. DECISIÓN DEL USUARIO (28 dic): por ahora la torre no suelta equipo, solo oro y pociones
const zt='Torre de Orcos';
Object.assign(FOES,{
huargo:{n:'Lobo de guerra',b:29,nv:7,z:zt+', piso 5',exp:60,hp:170,def:9,mdef:6,spd:.24,h:34,dmg:27,cd:1.1,con:['huargo','orco'],bot:['oro'],d:'Criado en jaula. Corre más que tú y nunca viene solo.'},
furioso:{n:'Orco furioso',b:30,nv:8,z:zt+', piso 3',exp:95,hp:270,def:8,mdef:6,spd:.34,h:46,dmg:33,cd:1.15,furia:1,con:['orco'],bot:['oro','roja'],d:'Pelea sin armadura porque le estorba. Herido pega más rápido.'},
orcochaman:{n:'Orco chamán',b:31,nv:9,z:zt+', piso 6',exp:105,hp:220,def:8,mdef:20,spd:.5,h:46,dmg:27,mag:1,cd:1.9,r:5,ab:['cura'],sk:4,con:['orco','furioso'],bot:['oro','azul'],d:'Cura a los demás desde atrás. Mientras viva, los otros no se acaban.'},
capitan:{n:'Capitán orco',b:32,comun:1,nv:10,z:zt+', piso 7',exp:210,hp:720,def:26,mdef:6,spd:.45,h:54,dmg:43,cd:1.6,ab:['tajo','carga'],sk:4,con:['orco'],bot:['oro','rojaf','verdef'],d:'Hierro de pies a cabeza. Si tienes magia, úsala.'},
karzhul:{n:'Karzhul, Señor de la Torre',b:33,jefe:1,vuelve:600,nv:11,z:zt+', azotea',exp:750,hp:2300,def:24,mdef:12,spd:.38,h:68,dmg:58,cd:1.6,ab:['area','tajo','carga'],sk:2.6,furia:1,bot:['oro','rojaf','azulf','verdef'],d:'Subió piso por piso, retando al de arriba. Ya no queda nadie más arriba.'}});
junta('o',{orco:[['oro',.85,10,20],['roja',.08],['verde',.06]],lancero:[['oro',.85,10,20],['verde',.09]],huargo:[],furioso:[['oro',.9,14,26],['roja',.1]],orcochaman:[['oro',.9,14,28],['azul',.12],['azulf',.04]],capitan:[['oro',1,28,50],['rojaf',.1],['verdef',.08]],karzhul:[['oro',1,160,230],['rojaf',1],['azulf',.5],['verdef',.5]]});
// armadura de hierro orco y el arma de Karzhul según tu clase (plan de objetos)
suma('o',{orco:[['orc4',.01]],furioso:[['orc3',.02]],lancero:[['orc1',.02]],capitan:[['orc2',.04]],karzhul:[['armak',.1]]});
// cofres: solo 3 (DECISIÓN DEL USUARIO, 28 dic: pocos cofres en general), oro y pociones. Al enlazar la zona deben quedar al final de COFRES
const co=(m,n,c,...i)=>{const L=TORRE[m-1],[x,y]=L.cof[c];COFRES.push({n,m:L.id,t:[[x,y]],i});};
co(4,'Cofre del herrero',0,['oro',80],['rojaf',1]);co(7,'Cofre del capitán',0,['oro',120],['rojaf',2]);co(8,'Tesoro de la torre',0,['oro',220],['rojaf',2]);
}

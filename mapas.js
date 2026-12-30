// Zonas con enemigos: alcantarillado de 3 niveles, bosque (b1) y cripta (c1). Las usan el juego y los bake_*.js que las dibujan.
// # muro, . piso, ~ agua, = tabla sobre el agua, C cofre; letras: escaleras (T W S salen al pueblo, granjas y campos; A B unen 1 y 2; E F unen 2 y 3; P puente, Q escalinata a los Altos, K cripta)
const ALC=(()=>{
const hs=(x,y,s)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(s,1274126177);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;};
const nivel=(id,n,w,h,f,o)=>{const g=Array.from({length:h},()=>Array(w).fill('#'));
 const R=(x0,y0,x1,y1,c='.')=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c;},dot=(x,y)=>{if(g[y][x]==='~')g[y][x]='=';else if(g[y][x]==='#')g[y][x]='.';};
 const P=(...p)=>{for(let i=0;i+3<p.length;i+=2){let[x,y,X,Y]=p.slice(i,i+4);dot(x,y);while(x!==X||y!==Y){x+=Math.sign(X-x);y+=Math.sign(Y-y);dot(x,y);}}};
 f(R,P,(c,x,y)=>{g[y][x]=c;});const F=(x,y)=>!'#~C'.includes(g[y]?.[x]??'#'),wall=(x,y)=>F(x,y)&&(g[y-1]?.[x]??'#')==='#';
 const esc=[],cof=[],pared=[],piso=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=g[y][x];if(/[TWSABEFPQKVDUZ]/.test(c))esc.push({c,x,y});if(c==='C')cof.push([x,y]);if(c==='.'&&wall(x,y)&&!(o.obj||[]).some(q=>q[0]===x&&q[1]===y-1))pared.push([x,y]);if(c==='.'||c==='=')piso.push([x,y]);}
 const lejos=(a,L,d)=>L.every(b=>Math.hypot(a[0]-(b.x??b[0]),a[1]-(b.y??b[1]))>=d),toma=(L,s,d,max,otros,dd)=>{const r=[];for(const a of[...L].sort((a,b)=>hs(a[0],a[1],s)-hs(b[0],b[1],s))){if(r.length>=max)break;if(lejos(a,r,d)&&lejos(a,otros,dd))r.push(a);}return r;};
 const hoyos=toma(pared,o.s,o.dh,o.hoyos,esc,4.5),luces=[...esc.filter(e=>wall(e.x+1,e.y)).map(e=>[e.x+1,e.y]),...toma(pared,o.s+1,o.dl,40,[...hoyos,...esc,...cof],2.5)],tubos=toma(pared,o.s+2,5,14,[...hoyos,...luces,...esc],1.5);
 const jefe=o.jefe||[],nidos=toma(piso.filter(([x,y])=>!jefe.length||Math.hypot(x-jefe[0],y-jefe[1])>5),o.s+3,2.6,o.n,esc,6).map(([x,y],i)=>({x,y,k:o.zona?.(x,y,i)||o.k[i%o.k.length]}));if(jefe.length)nidos.push({x:jefe[0],y:jefe[1],k:o.jk||'tinosamayor'});for(const[x,y]of o.mas||[]){const k=nidos.findIndex(n=>Math.hypot(n.x-x,n.y-y)<1.5);if(k>=0)nidos.splice(k,1);nidos.push({x,y,k:o.kmas||'grumdahl'});}
 return{id,n,w,h,g:g.map(r=>r.join('')),esc,cof,hoyos,luces,tubos,nidos,luz:o.luz,emb:o.emb,pe:o.pe,vuelve:o.vuelve||85,ti:o.ti};};
const L=[
nivel('a1','Los desagües',48,34,(R,P,S)=>{
 R(4,14,43,14);R(4,15,43,16,'~');R(4,17,43,17);R(22,18,22,31);R(23,18,24,31,'~');R(25,18,25,31); // canales con una orilla angosta de cada lado
 P(10,14,10,17);P(30,14,30,17);P(39,14,39,17);P(22,24,25,24);P(22,31,25,31);P(23,17,24,17);
 R(36,4,40,7);P(38,7,38,10,33,10,33,14);P(36,6,28,6,28,9,20,9,20,14);P(40,5,45,5,45,11);P(45,11,42,11,42,14);
 R(4,4,8,7);P(8,6,14,6,14,10,11,10,11,14);P(5,7,5,14);P(14,8,20,8,20,9);
 R(37,26,41,28);P(37,27,31,27,31,22,28,22,28,17);P(39,28,39,31,25,31);P(41,27,44,27,44,20,40,20,40,17);P(31,24,36,24,36,20,40,20);
 R(6,24,11,27);P(8,24,8,20,14,20,14,17);P(11,26,18,26,18,22,22,22);P(6,26,3,26,3,20,8,20);P(18,26,18,30,12,30);
 P(28,6,28,3);S('C',28,2);S('C',11,30);S('T',38,4);S('W',6,4);S('S',39,26);S('A',8,25);S('B',22,31);},{s:7,hoyos:14,dh:4,dl:6.5,n:24,k:['rata'],luz:[166,174,172],emb:['rata'],pe:.35,ti:'Alcantarillado 1'}),
nivel('a2','Las cisternas',40,29,(R,P,S)=>{
 R(12,6,24,14,'~');R(10,18,20,25,'~'); // cisternas: se cruzan por tablas de una casilla
 R(3,3,7,6);R(32,4,36,7);
 P(7,5,11,5,11,8,18,8,18,12,28,12);P(14,8,14,14,14,17);P(5,6,5,16,9,16);P(14,16,9,16,9,21,15,21,15,24,21,24,26,24,26,12);P(12,21,12,17,14,17);
 P(34,7,34,12,28,12);P(32,5,28,5,28,17,21,17,17,17,17,21,15,21);P(24,8,28,8);P(18,10,24,10,24,8);
 R(30,20,35,24);P(30,22,26,22);P(33,20,33,14,34,14,34,12);P(35,23,37,23,37,10,34,10);
 P(9,21,4,21,4,25);P(4,23,7,23,7,26);S('C',7,27);P(21,24,21,27,28,27,28,24,30,24);
 S('A',5,3);S('B',34,4);S('E',33,22);S('F',4,25);},{s:23,hoyos:13,dh:3.6,dl:7,n:21,k:['tinosa','rata','tinosa'],luz:[152,166,172],emb:['rata','rata','tinosa','tinosa','rata'],pe:.5,ti:'Alcantarillado 2'}),
nivel('a3','El nido',30,27,(R,P,S)=>{
 R(22,3,26,6);R(3,3,6,6);R(9,11,20,19);R(9,14,9,16,'~');R(20,14,20,16,'~');
 P(22,5,15,5,15,11);P(6,5,11,5,11,8,15,8);P(5,6,5,24,14,24);P(5,13,8,13,9,13);P(24,6,24,17,21,17,20,17);P(24,11,27,11,27,20,24,20,24,17);P(14,19,14,24,25,24);P(8,13,8,9,11,9,11,8);P(20,12,24,12);P(17,24,17,22,21,22,21,24);
 for(const[x,y]of[[12,13],[17,13],[12,17],[17,17]])S('#',x,y);S('C',26,24);S('C',9,24);P(10,24,14,24);P(5,24,8,24);P(8,24,8,22,10,22,10,24);
 S('E',24,3);S('F',4,3);},{s:41,hoyos:11,dh:3.6,dl:7.5,n:15,k:['tinosa','tinosa','rata'],jefe:[14,15],luz:[142,146,164],emb:['rata','tinosa','tinosa','tinosa','tinosa'],pe:.6,ti:'Alcantarillado 3'}),
// bosque: # árboles, ~ río y charca. Veredas de una casilla entre claros
nivel('b1','Bosque de Nethrún',52,30,(R,P,S)=>{
 R(0,0,1,29,'~');P(0,14,3,14);P(0,15,3,15);R(3,12,7,17);
 P(7,13,11,13,11,9,16,9);R(16,7,21,11);P(21,9,25,9,25,14,23,14,23,18);R(19,18,26,22);
 P(6,17,6,23,12,23,12,20,19,20);P(6,23,4,23);P(12,23,12,26,21,26,21,22);
 P(26,20,31,20,31,15,28,15,28,10,34,10);P(31,20,31,25,36,25);P(16,8,16,4,22,4);
 R(34,8,40,13);R(36,10,38,11,'~');P(40,12,44,12,44,17,40,17,40,21,45,21);P(40,9,42,9,42,5);
 R(45,18,49,22);P(47,18,47,14);
 S('C',3,23);S('C',37,25);S('C',23,4);S('C',42,4);S('P',0,14);S('P',0,15);S('Q',47,14);},{s:57,hoyos:15,dh:4,dl:6,n:20,k:['aranita','arana','aranita','aranita','arana'],luz:[196,206,214],emb:['aranita','aranita','arana'],pe:.45,vuelve:170,ti:'Bosque de Nethrún'}),
nivel('c1','Cripta de Vharnor',38,27,(R,P,S)=>{
 R(31,3,35,6);P(31,5,26,5,26,9,21,9);R(16,7,21,11);P(16,9,12,9,12,5,7,5);R(3,3,7,7);P(5,7,5,12,10,12,10,15,12,15);
 P(19,11,19,15);R(12,15,23,21);R(14,17,21,19,'~');P(17,16,17,20);P(12,18,9,18,9,21);R(3,19,8,24);P(8,21,9,21);
 P(33,6,33,13,28,13,28,18,23,18);P(28,18,28,24,15,24,15,21);P(33,13,33,20);
 for(const[x,y]of[[18,8],[18,10],[5,5],[4,21],[7,21],[4,23],[7,23]])S('#',x,y);
 S('C',5,19);S('C',33,21);S('C',3,4);S('K',33,3);},{s:71,hoyos:14,dh:3.4,dl:6.5,n:12,k:['huesos','huesos','huesos','farolero','huesos','huesos'],luz:[150,148,170],emb:['huesos'],pe:.35,vuelve:220,ti:'Cripta de Vharnor'})];L.nivel=nivel;return L;})();
if(typeof module!=='undefined')module.exports=ALC;

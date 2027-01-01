// Zonas con enemigos: alcantarillado de 3 niveles, bosque (b1) y cripta (c1). Las usan el juego y los bake_*.js que las dibujan.
// # muro, . piso, ~ agua, = tabla sobre el agua, C cofre; letras: escaleras (T W S salen al pueblo, granjas y campos; A B unen 1 y 2; E F unen 2 y 3; P puente, Q escalinata a los Altos, K cripta)
const ALC=(()=>{
const hs=(x,y,s)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(s,1274126177);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;};
// pasillos anchos (1.0.8, pedido del usuario: en los angostos todo se volvía uno a uno). Con an:1, cada paso de una casilla crece hasta tres si hay roca de sobra a los lados.
// Se quedan angostos: puentes, rieles, la entrada, los que solo llevan a un rincón y los que marque o.deja [[x0,y0,x1,y1]]
const ancha=(g,w,h,o)=>{const K=(x,y)=>y*w+x,ob=new Set([...o.obj||[],...o.fijas||[]].map(q=>K(q[0],q[1]))),ri=new Set(),S=(x,y)=>{const c=g[y]?.[x];return c!==undefined&&c!=='#'&&c!=='~';},D=[[0,-1],[1,0],[0,1],[-1,0]];
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(g[y][x]==='#'&&D.every(([a,b])=>S(x+a,y+b)))ob.add(K(x,y));
 for(const{p}of o.riel||[])for(let i=0;i+1<p.length;i++){let[x,y]=p[i];const[X,Y]=p[i+1];ri.add(K(x,y));while(x!==X||y!==Y){x+=Math.sign(X-x);y+=Math.sign(Y-y);ri.add(K(x,y));}}
 const hor=(x,y)=>!S(x,y-1)&&!S(x,y+1),ver=(x,y)=>!S(x-1,y)&&!S(x+1,y),N=new Map();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(g[y][x]==='.'&&!ri.has(K(x,y))&&x>3&&!(o.deja||[]).some(q=>x>=q[0]&&y>=q[1]&&x<=q[2]&&y<=q[3])&&(hor(x,y)||ver(x,y)))N.set(K(x,y),hor(x,y)?'h':'v');
 // un paso que solo llega a un rincón se queda como está
 const ya=new Set();for(const k0 of N.keys()){if(ya.has(k0))continue;const c=[k0],b=new Set();ya.add(k0);for(const k of c){const x=k%w,y=k/w|0;for(const[a,d]of D){const n=K(x+a,y+d);if(N.has(n)){if(!ya.has(n)){ya.add(n);c.push(n);}}else if(S(x+a,y+d))b.add(n);}}
  const zona=new Set();let z=0;for(const q of b){if(zona.has(q))continue;z++;const l=[q];zona.add(q);for(const k of l)for(const[a,d]of D){const x=k%w+a,y=(k/w|0)+d,n=K(x,y);if(S(x,y)&&!N.has(n)&&!zona.has(n)&&l.length<400){zona.add(n);l.push(n);}}}if(z<2&&c.length>3)for(const k of c)N.delete(k);}
 const g0=g.map(r=>[...r]),cerca=(x,y,X,Y)=>{const q=[[x,y,0]],v=new Set([K(x,y)]);for(const[a,b,n]of q){if(a===X&&b===Y)return 1;if(n<7)for(const[i,j]of D)if(S(a+i,b+j)&&!v.has(K(a+i,b+j))){v.add(K(a+i,b+j));q.push([a+i,b+j,n+1]);}}return 0;};
 // se puede picar si no toca agua ni muebles y no deja un muro más delgado que dos casillas
 const pica=(x,y,sx,sy)=>{if(x<4||y<4||x>w-4||y>h-4||g[y][x]!=='#'||ob.has(K(x,y)))return 0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(g[y+j][x+i]==='~'||ob.has(K(x+i,y+j)))return 0;for(const[a,b]of D)for(let n=1;n<(b?4:3);n++)if(S(x+a*n,y+b*n)){if(!cerca(sx,sy,x+a*n,y+b*n))return 0;break;}for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(S(x+a,y+b)&&!cerca(sx,sy,x+a,y+b))return 0;return 1;};
 for(const n of[1,2])for(const s of[-1,1])for(const e of['h','v']){const T=[...N].filter(q=>q[1]===e).map(q=>q[0]),L=[];
  for(const k of T){const x=k%w,y=k/w|0,X=e==='h'?x:x+s*n,Y=e==='h'?y+s*n:y,an=e==='h'?[S(x,y-1),S(x,y+1)]:[S(x-1,y),S(x+1,y)];if(n>1&&(an[0]&&an[1]||!S(X-(e==='h'?0:s),Y-(e==='h'?s:0))))continue;if(pica(X,Y,x,y))L.push([X,Y]);}
  // tramos seguidos de tres o más, o completos si el paso es corto
  const M=new Set(L.map(q=>K(...q))),u=e==='h'?[1,0]:[0,1];for(const[X,Y]of L){let a=0,b=0;while(M.has(K(X-u[0]*(a+1),Y-u[1]*(a+1))))a++;while(M.has(K(X+u[0]*(b+1),Y+u[1]*(b+1))))b++;if(a+b+1>=3||T.length<3||(S(X-u[0]*(a+1),Y-u[1]*(a+1))&&S(X+u[0]*(b+1),Y+u[1]*(b+1))))g[Y][X]='.';}}
 // esquinas y picos sueltos
 for(let n=0;n<3;n++)for(let y=4;y<h-3;y++)for(let x=4;x<w-3;x++)if(g[y][x]==='#'&&!ob.has(K(x,y))){const v=D.filter(([a,b])=>S(x+a,y+b));let agua=0;for(const[a,b]of D)if(g[y+b][x+a]==='~')agua=1;if(!agua&&v.length>=3&&v.some(([a,b])=>g0[y+b][x+a]==='#'))g[y][x]='.';}};
const nivel=(id,n,w,h,f,o)=>{const g=Array.from({length:h},()=>Array(w).fill('#'));
 const R=(x0,y0,x1,y1,c='.')=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c;},dot=(x,y)=>{if(g[y][x]==='~')g[y][x]='=';else if(g[y][x]==='#')g[y][x]='.';};
 const P=(...p)=>{for(let i=0;i+3<p.length;i+=2){let[x,y,X,Y]=p.slice(i,i+4);dot(x,y);while(x!==X||y!==Y){x+=Math.sign(X-x);y+=Math.sign(Y-y);dot(x,y);}}};
 f(R,P,(c,x,y)=>{g[y][x]=c;});if(o.an)ancha(g,w,h,o);const F=(x,y)=>!'#~C'.includes(g[y]?.[x]??'#'),wall=(x,y)=>F(x,y)&&(g[y-1]?.[x]??'#')==='#';
 const esc=[],cof=[],pared=[],piso=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=g[y][x];if(/[TWSABEFPQKVDUZ]/.test(c))esc.push({c,x,y});if(c==='C')cof.push([x,y]);if(c==='.'&&wall(x,y)&&!(o.obj||[]).some(q=>q[0]===x&&q[1]===y-1))pared.push([x,y]);if(c==='.'||c==='=')piso.push([x,y]);}
 const lejos=(a,L,d)=>L.every(b=>Math.hypot(a[0]-(b.x??b[0]),a[1]-(b.y??b[1]))>=d),toma=(L,s,d,max,otros,dd)=>{const r=[];for(const a of[...L].sort((a,b)=>hs(a[0],a[1],s)-hs(b[0],b[1],s))){if(r.length>=max)break;if(lejos(a,r,d)&&lejos(a,otros,dd))r.push(a);}return r;};
 const hoyos=toma(pared,o.s,o.dh,o.hoyos,esc,4.5),luces=[...esc.filter(e=>wall(e.x+1,e.y)).map(e=>[e.x+1,e.y]),...toma(pared,o.s+1,o.dl,40,[...hoyos,...esc,...cof],2.5)],tubos=toma(pared,o.s+2,5,14,[...hoyos,...luces,...esc],1.5);
 // en los calabozos anchos los mismos enemigos van en grupos de dos y tres, no repartidos de uno en uno
 const manadas=(L,otros)=>{const r=[],C=toma(L,o.s+3,o.dm||6,Math.ceil(o.n/2.3),otros,6.5);for(let v=0;v<3&&r.length<o.n;v++)for(let i=0;i<C.length&&r.length<o.n;i++){const c=C[i];if(!v){r.push(c);continue;}if(v===2&&hs(c[0],c[1],o.s+9)<.25)continue;const q=L.filter(a=>{const d=Math.hypot(a[0]-c[0],a[1]-c[1]);return d>=1.4&&d<3&&r.every(b=>Math.hypot(a[0]-b[0],a[1]-b[1])>=1.4)&&lejos(a,otros,5.5);}).sort((a,b)=>hs(a[0],a[1],o.s+5)-hs(b[0],b[1],o.s+5))[0];if(q)r.push(q);}return r;};
 const jefe=o.jefe||[],suelo=piso.filter(([x,y])=>!jefe.length||Math.hypot(x-jefe[0],y-jefe[1])>5),nidos=(o.an===1?manadas(suelo,esc):toma(suelo,o.s+3,2.6,o.n,esc,6)).map(([x,y],i)=>({x,y,k:o.zona?.(x,y,i)||o.k[i%o.k.length]}));if(jefe.length)nidos.push({x:jefe[0],y:jefe[1],k:o.jk||'tinosamayor'});for(const[x,y]of o.mas||[]){const k=nidos.findIndex(n=>Math.hypot(n.x-x,n.y-y)<1.5);if(k>=0)nidos.splice(k,1);nidos.push({x,y,k:o.kmas||'grumdahl'});}
 return{id,n,w,h,g:g.map(r=>r.join('')),esc,cof,hoyos,luces,tubos,nidos,luz:o.luz,emb:o.emb,pe:o.pe,vuelve:o.vuelve||85,ti:o.ti,junta:o.junta||(o.an?6:3)};};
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
 S('A',5,3);S('B',34,4);S('E',33,22);S('F',4,25);},{an:1,s:23,hoyos:13,dh:3.6,dl:7,n:21,k:['tinosa','rata','tinosa'],luz:[152,166,172],emb:['rata','tinosa','tinosa','rata'],pe:.5,junta:3,ti:'Alcantarillado 2'}),
nivel('a3','El nido',30,27,(R,P,S)=>{
 R(22,3,26,6);R(3,3,6,6);R(9,11,20,19);R(9,14,9,16,'~');R(20,14,20,16,'~');
 P(22,5,15,5,15,11);P(6,5,11,5,11,8,15,8);P(5,6,5,24,14,24);P(5,13,8,13,9,13);P(24,6,24,17,21,17,20,17);P(24,11,27,11,27,20,24,20,24,17);P(14,19,14,24,25,24);P(8,13,8,9,11,9,11,8);P(20,12,24,12);P(17,24,17,22,21,22,21,24);
 for(const[x,y]of[[12,13],[17,13],[12,17],[17,17]])S('#',x,y);S('C',26,24);S('C',9,24);P(10,24,14,24);P(5,24,8,24);P(8,24,8,22,10,22,10,24);
 S('E',24,3);S('F',4,3);},{an:2,s:41,hoyos:11,dh:3.6,dl:7.5,n:12,k:['tinosa','tinosa','rata'],jefe:[14,15],luz:[142,146,164],emb:['rata','tinosa','tinosa'],pe:.6,junta:2,ti:'Alcantarillado 3'}),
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
 S('C',5,19);S('C',33,21);S('C',3,4);S('K',33,3);},{an:1,fijas:[[18,8],[18,10],[5,5],[4,21],[7,21],[4,23],[7,23]],s:71,hoyos:14,dh:3.4,dl:6.5,n:12,k:['huesos','huesos','huesos','farolero','huesos','huesos'],luz:[150,148,170],emb:['huesos'],pe:.35,vuelve:220,ti:'Cripta de Vharnor'})];L.nivel=nivel;return L;})();
if(typeof module!=='undefined')module.exports=ALC;

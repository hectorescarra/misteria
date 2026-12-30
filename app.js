// instalar, bajar todo para jugar sin internet y cambiar de versión sin tocar las partidas
{
// traer y guardar archivos comprobando su huella; lo usan la página (app.js) y el ayudante sin internet (sw.js)
const{v:V,l:L,n:N}=MIS9,K='misteria-archivos',R=new URL('./',self.location.href).href.split(/[?#]/)[0],id=n=>R+'_/'+L[n][0]+'/'+n,LISTO=R+'_/completo';
const tipo=n=>({js:'text/javascript; charset=utf-8',html:'text/html; charset=utf-8',woff2:'font/woff2',png:'image/png',webmanifest:'application/manifest+json'})[n.split('.').pop()]||'application/octet-stream';
const pausa=ms=>new Promise(r=>setTimeout(r,ms)),conRed=()=>navigator.onLine===false?Promise.race([pausa(20000),new Promise(r=>self.addEventListener('online',r,{once:true}))]):null;
// pide un archivo; si se corta, sigue desde donde iba. Solo se rinde después de varios intentos seguidos sin avanzar nada
async function red(n,av,veces){let e,q=[],b=0,mal=0,i=0;const T=L[n][1];
 while(mal<veces){if(i){av?.(b,i);await pausa(Math.min(8000,mal?400*2**mal:150));await conRed();}
  const ac=new AbortController(),b0=b;let t;const vivo=()=>{clearTimeout(t);t=setTimeout(()=>ac.abort(),12000);};vivo();
  try{const r=await fetch(R+n+(i?'?'+L[n][0]+'.'+i:''),{signal:ac.signal,...(i?{cache:'no-store'}:{}),...(b?{headers:{Range:`bytes=${b}-`}}:{})});if(!r.ok)throw Error(r.status);
   if(b&&r.status!==206){q=[];b=0;}
   if(r.body?.getReader){const l=r.body.getReader();for(;;){const{done,value}=await l.read();if(done)break;q.push(value);b+=value.length;vivo();av?.(b,i);}}else{const u=await r.arrayBuffer();q.push(u);b+=u.byteLength;}
   if(b<T)throw Error('se cortó');
   const u=await new Blob(q).arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',u))].map(v=>v.toString(16).padStart(2,'0')).join('').slice(0,16);
   if(h===L[n][0])return u;q=[];b=0;throw Error('es de otra versión');}
  catch(x){e=x;if(b>=T){q=[];b=0;}if(b>b0)mal=0;else mal++;}finally{clearTimeout(t);}i++;}
 throw Error('No llegó el archivo '+n+(e?.message?' ('+e.message+')':''));}
const guarda=(c,n,u)=>c.put(id(n),new Response(u,{headers:{'Content-Type':tipo(n)}}));
async function baja(n,av,veces=4){const c=await caches.open(K);if(!await c.match(id(n)))await guarda(c,n,await red(n,av,veces));}
async function varios(q,f,m=4){q=[...q];await Promise.all(Array.from({length:m},async()=>{while(q.length)await f(q.shift());}));}

const mm=q=>matchMedia(q).matches,inst=mm('(display-mode: standalone)')||mm('(display-mode: fullscreen)')||!!navigator.standalone,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,andr=/Android/.test(ua),sw=isSecureContext&&'serviceWorker'in navigator&&'caches'in self;
const caja=document.createElement('div');caja.id='apl';let H=null,pct=0,est='',nueva=null,pedido=0,promesa=null,luz=null,espera=0;
const p=t=>{const e=document.createElement('p');e.className='ver9';e.textContent=t;return e;};
function pinta(){const q=[];if(!H)return;
 if(nueva)q.push(H.bt('Actualizar el juego',()=>{caja.replaceChildren(p('Actualizando…'));cambia(nueva);},'or','Ya está descargada la versión nueva'));
 else if(est==='baja'&&navigator.onLine!==false){const b=document.createElement('i');b.style.width=pct+'%';const d=document.createElement('div');d.className='brr';d.append(b);q.push(p(`Descargando para jugar sin internet: ${pct} %. No cierres el juego.`),d);}
 else if(est==='para'||est==='baja')q.push(p(`Descarga en pausa: ${pct} %. Sigue sola cuando haya internet.`));
 else if(est==='lleno')q.push(p('No hay espacio en el celular para jugar sin internet. Libera 100 MB y abre el juego otra vez.'));
 else if(est==='listo'&&!rv)q.push(p(hecho||'Listo para jugar sin internet'));
 else if(!inst&&(promesa||ios||andr))q.push(H.bt('Instalar en este celular',instala));
 if(inst&&sw&&!nueva&&est!=='baja'){const t={busca:'Buscando…',baja:'Descargando la versión nueva…',dia:'Ya tienes la última versión',red:'Sin internet. Intenta más tarde.',mal:'No se pudo descargar. Intenta otra vez.'}[rv];if(t)q.push(p(t));if(!rv||rv==='mal'||rv==='red'){const b=document.createElement('button');b.className='lk9';b.textContent='Buscar actualización';b.onclick=()=>busca(1);q.push(b);}}
 caja.replaceChildren(...q);}
// revisa si hay versión nueva: sola al abrir, al volver a la aplicación y al salir al menú (una vez por minuto), o con el botón
let rv='',rvN=0,hecho='';const di=t=>{rv=t;pinta();const n=++rvN;if(/^(dia|red|mal)$/.test(t))setTimeout(()=>{if(n===rvN)di('');},6000);};
async function busca(man){if(!sw||nueva||/^(busca|baja)$/.test(rv)||!man&&Date.now()-vez<60000)return;vez=Date.now();if(man)di('busca');
 try{const[r]=await Promise.all([registra().then(async r=>{const t=await(await fetch(R+'lista.js?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout?.(15000)})).text(),v=t.match(/"v":"([\w.-]+)"/)?.[1];if(!v)throw Error('lista');if(v!==V&&!r.waiting)r=await navigator.serviceWorker.register('sw.js?v='+v,{updateViaCache:'none'});return[r,v];}),pausa(man?600:0)]),[g,v]=r;if(g.waiting&&navigator.serviceWorker.controller){nueva=g.waiting;di('');}else if(v!==V)di('baja');else if(man)di('dia');}
 catch{if(man)di(navigator.onLine===false?'red':'mal');}}
async function instala(){if(promesa){const e=promesa;promesa=null;e.prompt();await e.userChoice.catch(()=>{});return pinta();}
 const hay=Object.keys(localStorage).some(k=>/^rpg-casillas-1-p\d$/.test(k)),u=document.createElement('ul');
 const en=/^en/i.test(navigator.language),B=(e,i)=>`<b>${en?i:e}</b>`;
 for(const t of ios?['<b>1.</b> Abre esta página en Safari.',`<b>2.</b> Toca ${B('Compartir','Share')}, el cuadro con una flecha hacia arriba. Si no lo ves, está dentro de los tres puntos.`,`<b>3.</b> Toca ${B('Ver más','View More')}, luego ${B('Agregar a Inicio','Add to Home Screen')} y al final ${B('Agregar','Add')}.`,'<b>4.</b> Abre Misteria desde su ícono y espera a que termine la descarga.']:['<b>1.</b> Abre esta página en Chrome.','<b>2.</b> Toca los tres puntos de arriba.','<b>3.</b> Toca <b>Agregar a pantalla principal</b> y luego <b>Instalar</b>.','<b>4.</b> Abre Misteria desde su ícono y espera a que termine la descarga.']){const l=document.createElement('li');l.innerHTML=t;u.append(l);}
 H.pon(true,H.ti('Instalar'),u,...(hay?[H.pa('Tu partida de aquí no se pasa sola. Antes, entra a Cargar partida, toca los tres puntos junto a tu personaje y copia su código de respaldo. En la aplicación, usa Recuperar con un código.','av')]:[]),H.volver());}
function cambia(w){pedido=1;try{sessionStorage.setItem('mis-act','1');}catch{}w.postMessage('ya');setTimeout(()=>{if(pedido===1){pedido=2;location.reload();}},6000);}
async function todo(){if(est==='baja'||est==='listo')return;est='baja';clearTimeout(espera);
 try{const c=await caches.open(K),ya=new Set((await c.keys()).map(q=>q.url)),T=Object.values(L).reduce((s,v)=>s+v[1],0),q=Object.keys(L).filter(n=>!ya.has(id(n)));let b=T-q.reduce((s,n)=>s+L[n][1],0);const de={},av=()=>{const p=Math.min(99,Math.floor((b+Object.values(de).reduce((s,v)=>s+v,0))/T*100));if(p!==pct||!caja.firstChild){pct=p;pinta();}};
  if(q.length){pct=-1;av();try{luz=await navigator.wakeLock?.request('screen');}catch{}await varios(q,async n=>{await baja(n,k=>{de[n]=k;av();},6);delete de[n];b+=L[n][1];av();});}
  await c.put(LISTO,new Response(V));await registra();await Promise.race([navigator.serviceWorker.ready,pausa(20000).then(()=>{throw Error('sin ayudante');})]);est='listo';pinta();try{await navigator.storage?.persist?.();}catch{}}
 catch(e){est=e?.name==='QuotaExceededError'?'lleno':'para';pct=Math.max(0,pct);pinta();if(est==='para')espera=setTimeout(todo,15000);}
 try{await luz?.release();}catch{}luz=null;}
// un archivo del juego como texto: del aparato o de internet, y se queda guardado
async function trae(n,av){let c=null;try{c=await caches.open(K);const r=await c.match(id(n));if(r)return await r.text();}catch{}const u=await red(n,av,8);try{if(c)await guarda(c,n,u);}catch{}return new TextDecoder().decode(u);}
const corre=t=>{const e=document.createElement('script');e.textContent=t;document.body.append(e);e.remove();};
// abre el juego: baja lo necesario a la vez y lo ejecuta en orden
async function arranca(){const D=document.documentElement,car=document.getElementById('car');
 if(MIS9.j!==D.dataset.j){let v;try{v=sessionStorage.getItem('mis-j');sessionStorage.setItem('mis-j',MIS9.j);}catch{v=MIS9.j;}if(v!==MIS9.j){location.replace(R+'?'+MIS9.j);return new Promise(()=>{});}}
 const P=[...document.querySelectorAll('script[type="text/plain"]')],F=P.map(s=>s.dataset.f).filter(Boolean),T=F.reduce((s,n)=>s+L[n][1],0),de={},da={},p={};let mal=0;for(const n of F){p[n]=new Promise((r,x)=>da[n]=[r,x]);p[n].catch(()=>{});}
 const av=()=>{if(!car.dataset.e)car.textContent=(mal?'La señal está débil, sigo intentando… ':'Cargando… ')+Math.min(99,Math.floor(Object.values(de).reduce((s,v)=>s+v,0)/T*100))+' %';};
 varios(F,async n=>{try{const t=await trae(n,(b,i)=>{if(i)mal=1;de[n]=Math.min(b,L[n][1]);av();});de[n]=L[n][1];da[n][0](t);}catch(e){da[n][1](e);}},5);
 for(const s of P){corre(s.dataset.f?await p[s.dataset.f]:s.textContent);s.remove();}
 registra().catch(()=>{});if(inst&&sw)setTimeout(todo,900);}
self.APP9={arranca,async zona(n){corre(await trae(n));},pie(h){H=h;pinta();busca();return caja;}};
try{if(sessionStorage.getItem('mis-act')){sessionStorage.removeItem('mis-act');hecho='Juego actualizado';setTimeout(()=>{hecho='';pinta();},12000);}}catch{}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promesa=e;pinta();});addEventListener('appinstalled',()=>{promesa=null;caja.replaceChildren(p('Instalado. Ábrelo desde su ícono.'));});
let reg=null,vez=Date.now();
function registra(){if(!sw)return Promise.reject(Error('sin ayudante'));return reg??=(async()=>{const S=navigator.serviceWorker,r=S.controller&&await S.getRegistration()||await S.register('sw.js?v='+V,{updateViaCache:'none'}),lista=w=>{if(!S.controller)return;nueva=w;di('');},mira=w=>{if(!w)return;if(S.controller)di('baja');w.addEventListener('statechange',()=>{if(w.state==='installed')lista(w);else if(w.state==='redundant'&&rv==='baja')di('mal');});};
  // la versión nueva que se bajó la vez pasada entra al abrir, antes de empezar a jugar
  if(r.waiting&&S.controller){if(!document.getElementById('start').hidden){cambia(r.waiting);return r;}lista(r.waiting);}
  mira(r.installing);r.addEventListener('updatefound',()=>mira(r.installing));return r;})().catch(e=>{reg=null;throw e;});}
if(sw){const S=navigator.serviceWorker;S.addEventListener('controllerchange',()=>{if(pedido===1){pedido=2;location.reload();}});
 // si ya hay algo guardado se revisa de una vez; la primera vez se espera a que el juego abra, para no quitarle señal
 if(S.controller)registra().catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)return;busca();if(inst&&est==='para')todo();});
 addEventListener('online',()=>{pinta();if(inst&&est==='para')todo();});addEventListener('offline',pinta);}
}

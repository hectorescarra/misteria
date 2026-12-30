// instalar, bajar todo para jugar sin internet y cambiar de versión sin tocar las partidas
{
// guardar archivos en el aparato, comprobando su huella; lo usan la página (app.js) y el ayudante sin internet (sw.js)
const{v:V,l:L,n:N}=MIS9,K='misteria-archivos',R=new URL('./',self.location.href).href.split(/[?#]/)[0],id=n=>R+'_/'+L[n][0]+'/'+n,LISTO=R+'_/completo';
const tipo=n=>({js:'text/javascript; charset=utf-8',html:'text/html; charset=utf-8',woff2:'font/woff2',png:'image/png',webmanifest:'application/manifest+json'})[n.split('.').pop()]||'application/octet-stream';
// baja un archivo y solo lo guarda si llegó completo y es el de esta versión
async function baja(n){const c=await caches.open(K);if(await c.match(id(n)))return;let e;
 for(const[q,o]of[['',{}],['?'+L[n][0],{cache:'reload'}]]){let b;try{const r=await fetch(R+n+q,o);if(!r.ok)throw Error(r.status);b=await r.arrayBuffer();}catch(x){e=x;continue;}
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(v=>v.toString(16).padStart(2,'0')).join('').slice(0,16);
  if(h===L[n][0])return c.put(id(n),new Response(b,{headers:{'Content-Type':tipo(n)}}));e=Error('Otra versión de '+n);}
 throw e;}
async function varios(q,f,m=4){q=[...q];await Promise.all(Array.from({length:m},async()=>{while(q.length)await f(q.shift());}));}

const mm=q=>matchMedia(q).matches,inst=mm('(display-mode: standalone)')||mm('(display-mode: fullscreen)')||!!navigator.standalone,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,andr=/Android/.test(ua),sw=isSecureContext&&'serviceWorker'in navigator&&'caches'in self;
const caja=document.createElement('div');caja.id='apl';let H=null,pct=0,est='',nueva=null,pedido=0,promesa=null,luz=null,espera=0;
const p=t=>{const e=document.createElement('p');e.className='ver9';e.textContent=t;return e;};
function pinta(){const q=[];if(!H)return;
 if(nueva)q.push(H.bt('Actualizar el juego',()=>{caja.replaceChildren(p('Actualizando…'));cambia(nueva);},'or','Ya está descargada la versión nueva'));
 else if(est==='baja'){const b=document.createElement('i');b.style.width=pct+'%';const d=document.createElement('div');d.className='brr';d.append(b);q.push(p(`Descargando para jugar sin internet: ${pct} %. No cierres el juego.`),d);}
 else if(est==='para')q.push(p(`Descarga en pausa: ${pct} %. Sigue sola cuando haya internet.`));
 else if(est==='lleno')q.push(p('No hay espacio en el celular para jugar sin internet. Libera 100 MB y abre el juego otra vez.'));
 else if(est==='listo')q.push(p('Listo para jugar sin internet'));
 else if(!inst&&(promesa||ios||andr))q.push(H.bt('Instalar en este celular',instala));
 caja.replaceChildren(...q);}
async function instala(){if(promesa){const e=promesa;promesa=null;e.prompt();await e.userChoice.catch(()=>{});return pinta();}
 const hay=Object.keys(localStorage).some(k=>/^rpg-casillas-1-p\d$/.test(k)),u=document.createElement('ul');
 for(const t of ios?['<b>1.</b> Abre esta página en Safari.','<b>2.</b> Toca <b>Compartir</b>, el cuadro con una flecha hacia arriba. Si no lo ves, está dentro de los tres puntos.','<b>3.</b> Baja, toca <b>Agregar a Inicio</b> y luego <b>Agregar</b>.','<b>4.</b> Abre Misteria desde su ícono y espera a que termine la descarga.']:['<b>1.</b> Abre esta página en Chrome.','<b>2.</b> Toca los tres puntos de arriba.','<b>3.</b> Toca <b>Agregar a pantalla principal</b> y luego <b>Instalar</b>.','<b>4.</b> Abre Misteria desde su ícono y espera a que termine la descarga.']){const l=document.createElement('li');l.innerHTML=t;u.append(l);}
 H.pon(true,H.ti('Instalar'),u,...(hay?[H.pa('Tu partida de aquí no se pasa sola. Antes, entra a Cargar partida, toca los tres puntos junto a tu personaje y copia su código de respaldo. En la aplicación, usa Recuperar con un código.','av')]:[]),H.volver());}
function cambia(w){pedido=1;w.postMessage('ya');}
async function todo(){if(est==='baja'||est==='listo')return;est='baja';clearTimeout(espera);
 try{const c=await caches.open(K),ya=new Set((await c.keys()).map(q=>q.url)),T=Object.values(L).reduce((s,v)=>s+v[1],0),q=Object.keys(L).filter(n=>!ya.has(id(n)));let b=T-q.reduce((s,n)=>s+L[n][1],0);const av=()=>{pct=Math.min(99,Math.floor(b/T*100));pinta();};
  if(q.length){av();try{luz=await navigator.wakeLock?.request('screen');}catch{}await varios(q,async n=>{await baja(n);b+=L[n][1];av();});}
  await c.put(LISTO,new Response(V));est='listo';pinta();try{await navigator.storage?.persist?.();}catch{}}
 catch(e){est=e?.name==='QuotaExceededError'?'lleno':'para';pinta();if(est==='para')espera=setTimeout(todo,15000);}
 try{await luz?.release();}catch{}luz=null;}
self.APP9={pie(h){H=h;pinta();return caja;}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promesa=e;pinta();});addEventListener('appinstalled',()=>{promesa=null;caja.replaceChildren(p('Instalado. Ábrelo desde su ícono.'));});
if(sw){const S=navigator.serviceWorker;let vez=Date.now();
 S.addEventListener('controllerchange',()=>{if(pedido===1){pedido=2;location.reload();}});
 S.register('sw.js',{updateViaCache:'none'}).then(r=>{const lista=w=>{if(!S.controller)return;nueva=w;pinta();},mira=w=>w&&w.addEventListener('statechange',()=>{if(w.state==='installed')lista(w);});
  // la versión nueva que se bajó la vez pasada entra al abrir, antes de empezar a jugar
  if(r.waiting&&S.controller){if(!document.getElementById('start').hidden)return cambia(r.waiting);lista(r.waiting);}
  mira(r.installing);r.addEventListener('updatefound',()=>mira(r.installing));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(Date.now()-vez>36e5){vez=Date.now();r.update().catch(()=>{});}if(inst&&est==='para')todo();});
  if(inst)S.ready.then(()=>setTimeout(todo,1200));}).catch(()=>{});
 addEventListener('online',()=>{if(inst&&est==='para')todo();});}
}

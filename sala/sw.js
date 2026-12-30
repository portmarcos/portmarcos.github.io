/* Avisos da Sala no celular. Só cuida de avisos: não guarda páginas nem intercepta nada, para nunca travar atualizações do site. */
importScripts('endereco.js');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* o aviso chega sem texto; o recado vem da planilha. Se ela demorar, sai um texto geral. */
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let t='';
  try{
    const s=await self.registration.pushManager.getSubscription(),c=new AbortController(),r=setTimeout(()=>c.abort(),9000);
    const j=await(await fetch(SALA_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({tipo:'sala',acao:'recado',endereco:s.endpoint}),signal:c.signal})).json();
    clearTimeout(r);t=String(j.texto||'').slice(0,200);
  }catch(x){}
  await self.registration.showNotification('Sala do Prof. Marcos',{body:t||'Há novidade na sua turma. Toque para ver.',icon:'/assets/icons/icon-192.png',lang:'pt-BR',tag:t||'sala',data:'/sala/'});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{
  const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),j=l.find(c=>new URL(c.url).pathname.startsWith('/sala/')&&!c.url.includes('professor'));
  if(j)return j.focus();return self.clients.openWindow(e.notification.data);
})())});

/* Arte final dos escape rooms. Cada imagem é opcional: se o arquivo não existir, o desenho atual continua.
   Pasta: jogos/img/escape/ . Nomes: bras-retrato | sertanejo-retrato, caveira, vela, bg-defunto | bg-sertao,
   bg-livros | bg-livros-sertao, pergaminho, selo-acerto, selo-erro (livro-1..4 e cadeado: EscapeArte.url('livro-1')). */
(function(){
  var sertao=/vozes-sertao/.test(location.pathname),DIR=(document.currentScript&&document.currentScript.src||location.href).replace(/[^\/]*$/,'')+'img/escape/';
  var N={ret:sertao?'sertanejo-retrato':'bras-retrato',bg:sertao?'bg-sertao':'bg-defunto',liv:sertao?'bg-livros-sertao':'bg-livros'};
  function load(n,cb){var i=new Image();i.onload=function(){cb(i.src,i)};i.src=DIR+n+'.webp'}
  var st=document.createElement('style');document.head.appendChild(st);function css(t){st.appendChild(document.createTextNode(t))}
  window.EscapeArte={url:function(n){return DIR+n+'.webp'},load:load};
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
  ready(function(){
    load(N.ret,function(u,im0){
      var F=4,fw=im0.naturalWidth/F,fh=im0.naturalHeight,cur=0,pt;
      function pos(el,k){el.style.backgroundPosition=(k*100/(F-1))+'% 0'}
      document.querySelectorAll('#portrait').forEach(function(p){var s=p.querySelector('svg');if(s)s.style.display='none';
        var d=document.createElement('div');d.className='ea-ret';d.style.cssText='width:100%;height:100%;background:url('+u+') 0 0/'+(F*100)+'% 100% no-repeat;border-radius:inherit';p.appendChild(d)});
      css('#portrait .ea-ret{background-size:'+(F*100)+'% 100% !important}.avatar{background:url('+u+') 0 4%/'+(F*100)+'% auto no-repeat !important;color:transparent !important}');
      /* 0 sério/irônico · 1 falando · 2 satisfeito/esperançoso · 3 decepcionado/pensativo */
      function set(k,ms){document.querySelectorAll('#portrait .ea-ret').forEach(function(e){pos(e,k)});cur=k;clearTimeout(pt);if(ms)pt=setTimeout(function(){set(0)},ms)}
      window.EscapeArte.retrato=set;
      var BOM=/correto|exato|isso mesmo|acertou|muito bem|perfeito|sim,|bravo|justo|excelente|certo/i;
      new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){
        if(n.nodeType!==1)return;
        if(n.classList&&n.classList.contains('msg')&&n.classList.contains('bras'))set(BOM.test(n.textContent)?(sertao?3:2):1,3200);
        if(n.id==='penalty')set(sertao?2:3,4500)})});
        var pen=document.getElementById('penalty');if(pen&&pen.classList.contains('show')&&cur!==3)set(sertao?2:3,4500)})
        .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
      set(0)});
    load('caveira',function(u){var k=document.getElementById('skull-3d');if(!k)return;
      if(k.tagName.toLowerCase()==='img'){k.src=u;k.style.borderRadius='0';k.style.objectFit='contain'}
      else{var im=new Image();im.src=u;im.id='skull-3d';im.alt='caveira';im.style.cssText='width:190px;height:190px;object-fit:contain';k.replaceWith(im)}});
    load('vela',function(u,im0){var F=3,ar=im0.naturalWidth/F/im0.naturalHeight;document.querySelectorAll('.candle').forEach(function(c){c.innerHTML='';var d=document.createElement('div');d.style.cssText='height:110px;width:'+(110*ar)+'px;background:url('+u+') 0 0/'+(F*100)+'% 100% no-repeat';c.appendChild(d);var k=0;setInterval(function(){k=(k+1+(Math.random()<.4?1:0))%F;d.style.backgroundPosition=(k*100/(F-1))+'% 0'},150)})});
    load('pergaminho',function(u){css('#phase-strip::before{content:"";display:inline-block;width:1.5em;height:1.5em;vertical-align:middle;margin-right:.4em;background:url('+u+') center/contain no-repeat}')
      var s=document.getElementById('phase-strip');if(s)s.innerHTML=s.innerHTML.replace(/^\s*(?:\u{1F4DC}|\u{1F335})\s*(?:&nbsp;)?/u,'')});
    load('selo-acerto',function(u){css('.qdot.ok{background:url('+u+') center/contain no-repeat !important;border:0 !important;width:18px !important;height:18px !important}')});
    load('selo-erro',function(u){css('.qdot.err{background:url('+u+') center/contain no-repeat !important;border:0 !important;width:18px !important;height:18px !important}')});
    var bgOk=null,livOk=null,last='';
    function setBg(){var q=document.querySelector('.book-form');var u=q&&livOk?livOk:bgOk;
      if(u===last)return;last=u;document.body.style.backgroundImage=u?'linear-gradient(rgba(6,4,1,.55),rgba(6,4,1,.7)),url('+u+')':'';document.body.style.backgroundSize='cover';document.body.style.backgroundPosition=sertao?'center 72%':'center 62%'}
    load(N.bg,function(u){bgOk=u;setBg()});load(N.liv,function(u){livOk=u;setBg()});
    new MutationObserver(setBg).observe(document.body,{childList:true,subtree:true});
  })})();

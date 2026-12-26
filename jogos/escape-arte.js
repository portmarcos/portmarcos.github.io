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
    load(N.ret,function(u){
      document.querySelectorAll('#portrait').forEach(function(p){var s=p.querySelector('svg');if(s)s.style.display='none';var im=new Image();im.src=u;im.alt='';im.style.cssText='width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit';p.appendChild(im)});
      css('.avatar{background:url('+u+') center top/cover !important;color:transparent !important}')});
    load('caveira',function(u){var k=document.getElementById('skull-3d');if(!k)return;
      if(k.tagName.toLowerCase()==='img'){k.src=u;k.style.borderRadius='0';k.style.objectFit='contain'}
      else{var im=new Image();im.src=u;im.id='skull-3d';im.alt='caveira';im.style.cssText='width:190px;height:190px;object-fit:contain';k.replaceWith(im)}});
    load('vela',function(u){document.querySelectorAll('.candle').forEach(function(c){c.innerHTML='';var im=new Image();im.src=u;im.alt='';im.style.cssText='height:96px;width:auto;display:block';c.appendChild(im)})});
    load('pergaminho',function(u){css('#phase-strip::before{content:"";display:inline-block;width:1.5em;height:1.5em;vertical-align:middle;margin-right:.4em;background:url('+u+') center/contain no-repeat}')
      var s=document.getElementById('phase-strip');if(s)s.innerHTML=s.innerHTML.replace(/^\s*(?:\u{1F4DC}|\u{1F335})\s*(?:&nbsp;)?/u,'')});
    load('selo-acerto',function(u){css('.qdot.ok{background:url('+u+') center/contain no-repeat !important;border:0 !important;width:18px !important;height:18px !important}')});
    load('selo-erro',function(u){css('.qdot.err{background:url('+u+') center/contain no-repeat !important;border:0 !important;width:18px !important;height:18px !important}')});
    var bgOk=null,livOk=null,last='';
    function setBg(){var q=document.querySelector('.book-form');var u=q&&livOk?livOk:bgOk;
      if(u===last)return;last=u;document.body.style.backgroundImage=u?'linear-gradient(rgba(6,4,1,.55),rgba(6,4,1,.7)),url('+u+')':'';document.body.style.backgroundSize='cover';document.body.style.backgroundPosition='center'}
    load(N.bg,function(u){bgOk=u;setBg()});load(N.liv,function(u){livOk=u;setBg()});
    new MutationObserver(setBg).observe(document.body,{childList:true,subtree:true});
  })})();

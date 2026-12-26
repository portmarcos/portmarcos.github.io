/* Vozes dos casos: síntese de fala do navegador (Web Speech API), em português do Brasil.
   Sem arquivo de áudio. Cada personagem tem tom e velocidade próprios.
   Ligar/desligar: botão "Voz" (localStorage caso_voz = '0' desliga). */
window.Voz=(function(){
  const PERF={ // [tom, velocidade, grave? 1 = prefere voz masculina, 0 = feminina]
    narr:[.85,.94,1],juiz:[.6,.88,1],bent:[.9,.98,1],jd:[.7,1.0,1],ed:[.65,.95,1],rom:[.75,1.0,1],
    capitu:[1.25,1.0,0],det:[1.0,1.02,1],detf:[1.2,1.02,0]
  };
  const MASC=/antonio|daniel|ricardo|felipe|male|masculin|thiago|jorge/i, FEM=/francisca|maria|luciana|google portugu|feminin|female|helena|vit[oó]ria|camila/i;
  let vozes=[],on=(function(){try{return localStorage.getItem('caso_voz')!=='0'}catch(e){return true}})(),ok=!!window.speechSynthesis;
  function carregar(){if(!ok)return;vozes=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang))}
  if(ok){carregar();speechSynthesis.onvoiceschanged=carregar}
  function escolher(masc){const br=vozes.filter(v=>/pt[-_]BR/i.test(v.lang));const pool=br.length?br:vozes;
    const m=pool.filter(v=>(masc?MASC:FEM).test(v.name));return m[0]||pool[0]||null}
  function falar(chave,texto,gen){
    if(!ok||!on||!texto)return false;parar();
    let k=chave==='det'&&gen==='f'?'detf':chave;const p=PERF[k]||PERF.narr;
    const u=new SpeechSynthesisUtterance(String(texto).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&'));
    u.lang='pt-BR';const v=escolher(p[2]);if(v){try{u.voice=v;u.lang=v.lang}catch(e){}}
    u.pitch=p[0];u.rate=p[1];u.volume=1;try{speechSynthesis.speak(u)}catch(e){return false}return true}
  function parar(){if(ok)try{speechSynthesis.cancel()}catch(e){}}
  return{falar,parar,ativa:()=>on&&ok,existe:()=>ok,
    ligar(b){on=!!b;try{localStorage.setItem('caso_voz',b?'1':'0')}catch(e){}if(!b)parar()}}
})();

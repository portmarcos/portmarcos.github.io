/* GERADO: imitação da planilha para o modo ?teste=1. O miolo é cópia de docs/APPS-SCRIPT.gs.
   Mudou o .gs? Copie de novo aqui. Nada sai do aparelho. */
(()=>{if(!/[?&]teste=1/.test(location.search)&&!window.SALA_TESTE)return;
const K='sala-planilha-teste';let B={abas:{},props:{},cache:{}};try{B=JSON.parse(localStorage.getItem(K))||B}catch(e){}
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(B))}catch(e){}};
class Aba{constructor(n){this.n=n}get l(){return B.abas[this.n]}getMaxRows(){return 1000}setFrozenRows(){}setFrozenColumns(){}setColumnWidths(){}getLastRow(){return this.l.length}
 appendRow(v){this.l.push(v.map(limpa));salva()}deleteRow(n){this.l.splice(n-1,1);salva()}getDataRange(){const l=this.l;return{getValues:()=>l.map(x=>x.slice())}}
 getRange(r,c,h,w){const t=this;const o={setNumberFormat:()=>o,setFontWeight:()=>o,setBackground:()=>o,setWrap:()=>o,setVerticalAlignment:()=>o,setValues(v){v.forEach((x,i)=>x.forEach((y,j)=>{(t.l[r-1+i]=t.l[r-1+i]||[])[c-1+j]=limpa(y)}));salva();return o}};return o}}
const limpa=v=>typeof v==='string'&&v[0]==="'"?v.slice(1):v;
const SS={getSheetByName:n=>B.abas[n]?new Aba(n):null,insertSheet:n=>{B.abas[n]=[];return new Aba(n)}};
const SpreadsheetApp={getActiveSpreadsheet:()=>SS},ContentService={MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})},PropertiesService={getScriptProperties:()=>({getProperty:k=>B.props[k]||null,setProperty:(k,v)=>{B.props[k]=v;salva()}})},CacheService={getScriptCache:()=>({get:k=>{const c=B.cache[k];return c&&c[1]>Date.now()?c[0]:null},put:(k,v,s)=>{B.cache[k]=[v,Date.now()+s*1000];salva()},remove:k=>{delete B.cache[k];salva()}})},LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})},
Utilities={getUuid:()=>'xxxxxxxx-xxxx-4xxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)),computeHmacSha256Signature:(a,b)=>{let h=5381;for(const c of a+'|'+b)h=(h*33^c.charCodeAt(0))>>>0;return String(h)},base64Encode:t=>btoa(t),formatDate:(d,z,f)=>{const s=d.toLocaleString('sv',{timeZone:z});return f.length>10?s.slice(0,16):s.slice(0,10)}};
/* ===== início da cópia ===== */
/**
 * RECEPTOR DE RESULTADOS v5 (com a Sala) — Portal do Professor Marcos Cruz
 * Cole na sua planilha (Extensões → Apps Script), salve e
 * reimplante: Implantar → Gerenciar implantações → ✏️ → Nova versão.
 * Depois, na planilha: menu "Sala virtual" → "Criar minha senha de professor".
 */
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.tipo === "sala") return salaAtende_(d);
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (d.tipo === "redacao") {
    let aba = ss.getSheetByName("Redações");
    if (!aba) {
      aba = ss.insertSheet("Redações");
      aba.appendRow(["Data e hora", "Nome do aluno", "Turma", "Tema",
                     "Introdução", "Desenvolvimento 1", "Desenvolvimento 2",
                     "Conclusão", "Total de palavras"]);
      aba.getRange(1, 1, 1, 9).setFontWeight("bold").setBackground("#E8F0FE");
      aba.setColumnWidths(5, 4, 320);
    }
    aba.appendRow([new Date(), d.nome, d.turma, d.tema,
                   d.introducao || "", d.dev1 || "", d.dev2 || "",
                   d.conclusao || "", d.totalPalavras || ""]);
    return ContentService.createTextOutput("ok");
  }

  if (d.tipo === "pesquisa") {
    const nomeAba = d.atividade || "Pesquisa";
    let aba = ss.getSheetByName(nomeAba);
    const resp = (d.respostas || []).map(r => String(r || "").replace(/^[=+\-@]/, "'$&"));
    if (!aba) {
      aba = ss.insertSheet(nomeAba);
      const cab = ["Data e hora", "Nome do aluno", "Turma", "Respondidas"];
      for (let i = 1; i <= resp.length; i++) cab.push("Q" + i);
      cab.push("Nota", "Observações");
      aba.appendRow(cab);
      aba.getRange(1, 1, 1, cab.length).setFontWeight("bold").setBackground("#E8F0FE");
      aba.setFrozenRows(1);
      aba.setFrozenColumns(2);
      if (resp.length) aba.setColumnWidths(5, resp.length, 320);
    }
    const feitas = resp.filter(r => r.trim() !== "").length;
    aba.appendRow([new Date(), d.nome, d.turma, feitas + "/" + resp.length, ...resp]);
    if (resp.length) aba.getRange(aba.getLastRow(), 5, 1, resp.length).setWrap(true).setVerticalAlignment("top");
    return ContentService.createTextOutput("ok");
  }

  let aba = ss.getSheetByName("Resultados");
  if (!aba) {
    aba = ss.insertSheet("Resultados");
    aba.appendRow(["Data e hora", "Atividade", "Nome do aluno", "Turma",
                   "Acertos", "Total", "Porcentagem", "Respostas abertas"]);
    aba.getRange(1, 1, 1, 8).setFontWeight("bold").setBackground("#E8F0FE");
  }
  aba.appendRow([new Date(), d.atividade, d.nome, d.turma,
                 d.acertos, d.total, d.pct + "%", d.abertas || ""]);
  return ContentService.createTextOutput("ok");
}

/** Teste no navegador: abrir a URL deve mostrar a mensagem abaixo. */
function doGet(e) {
  if (e && e.parameter && e.parameter.sala) return salaJson_({ ok: true, sala: 5 });
  return ContentService.createTextOutput("✅ Receptor funcionando! Pode fechar esta página.");
}

/* ============================================================
   SALA VIRTUAL
   Quatro abas: Sala Turmas, Sala Alunos, Sala Atividades, Sala Entregas.
   A senha do professor fica só nas propriedades deste script,
   embaralhada. Ela nunca aparece no site nem na planilha.
   ============================================================ */
const SALA_ABAS = {
  "Sala Turmas": ["codigo", "nome", "aberta", "criada"],
  "Sala Alunos": ["id", "turma", "nome", "pin", "sessao", "criado"],
  "Sala Atividades": ["id", "turma", "titulo", "instrucoes", "link", "perguntas", "prazo", "situacao", "criada"],
  "Sala Entregas": ["id", "atividade", "titulo", "turma", "aluno", "nome", "data", "atrasada", "respostas", "acertos", "total", "resultado", "situacao", "nota", "comentario"]
};

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Sala virtual")
    .addItem("Criar minha senha de professor", "salaCriarSenha").addToUi();
}

function salaCriarSenha() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt("Senha de professor da Sala", "Use pelo menos 8 caracteres. Não use a senha do seu e-mail.", ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const s = r.getResponseText().trim();
  if (s.length < 8) { ui.alert("A senha precisa de pelo menos 8 caracteres. Tente de novo."); return; }
  PropertiesService.getScriptProperties().setProperty("SALA_SENHA", salaEmbaralha_("prof", s));
  ui.alert("Pronto! Entre em portmarcos.github.io/sala/professor.html com essa senha.");
}

function salaJson_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function salaErro_(m) { const e = new Error(m); e.sala = true; return e; }
function salaAgora_() { return Utilities.formatDate(new Date(), "America/Sao_Paulo", "yyyy-MM-dd HH:mm"); }
function salaSal_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty("SALA_SAL");
  if (!s) { s = Utilities.getUuid(); p.setProperty("SALA_SAL", s); }
  return s;
}
function salaEmbaralha_(dono, segredo) {
  return "h:" + Utilities.base64Encode(Utilities.computeHmacSha256Signature(dono + "|" + segredo, salaSal_()));
}
/* texto do usuário nunca vira fórmula na planilha */
function salaTexto_(v, max) {
  const t = String(v === undefined || v === null ? "" : v).slice(0, max || 500);
  return /^[=+\-@']/.test(t) ? "'" + t : t;
}
function salaLe_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, "America/Sao_Paulo", "yyyy-MM-dd");
  const t = String(v);
  return /^'[=+\-@']/.test(t) ? t.slice(1) : t;
}
function salaAba_(nome) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), cab = SALA_ABAS[nome];
  let aba = ss.getSheetByName(nome);
  if (!aba) {
    aba = ss.insertSheet(nome);
    aba.getRange(1, 1, aba.getMaxRows(), cab.length).setNumberFormat("@");
    aba.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight("bold").setBackground("#E8F0FE");
    aba.setFrozenRows(1);
  }
  return aba;
}
function salaLista_(nome) {
  const cab = SALA_ABAS[nome], v = salaAba_(nome).getDataRange().getValues();
  return v.slice(1).map((l, i) => {
    const o = { _linha: i + 2 };
    cab.forEach((c, j) => { o[c] = salaLe_(l[j] === undefined ? "" : l[j]); });
    return o;
  });
}
function salaGrava_(nome, o) {
  const cab = SALA_ABAS[nome], aba = salaAba_(nome);
  const linha = cab.map(c => salaTexto_(o[c], 45000));
  if (o._linha) aba.getRange(o._linha, 1, 1, cab.length).setValues([linha]);
  else aba.appendRow(linha);
}
/* trava de tentativas: evita que alguém adivinhe senha ou PIN */
function salaTentativa_(chave, limite, minutos) {
  const c = CacheService.getScriptCache(), n = Number(c.get(chave) || 0);
  if (n >= limite) throw salaErro_("Muitas tentativas. Espere " + minutos + " minutos.");
  return { errou: () => c.put(chave, String(n + 1), minutos * 60), acertou: () => c.remove(chave) };
}
function salaNome_(n) {
  return String(n || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function salaCodigo_(c) { return String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }

function salaAtende_(d) {
  const trava = LockService.getScriptLock();
  try {
    trava.waitLock(20000);
    const f = SALA_ALUNO[d.acao], g = SALA_PROF[d.acao];
    if (f) return salaJson_(Object.assign({ ok: true }, f(d)));
    if (g) { salaProfessor_(d.senha); return salaJson_(Object.assign({ ok: true }, g(d))); }
    throw salaErro_("Pedido desconhecido.");
  } catch (e) {
    return salaJson_({ ok: false, erro: e.sala ? e.message : "A planilha demorou ou falhou. Tente de novo.", sair: !!e.sair });
  } finally {
    try { trava.releaseLock(); } catch (e) {}
  }
}

function salaProfessor_(senha) {
  const certa = PropertiesService.getScriptProperties().getProperty("SALA_SENHA");
  if (!certa) throw salaErro_("Crie a sua senha na planilha: menu Sala virtual → Criar minha senha de professor.");
  const t = salaTentativa_("sala-prof", 20, 10);
  if (salaEmbaralha_("prof", String(senha || "").trim()) !== certa) {
    t.errou(); const e = salaErro_("Senha incorreta."); e.sair = true; throw e;
  }
}
function salaAlunoDa_(sessao) {
  const a = sessao && salaLista_("Sala Alunos").find(x => x.sessao && x.sessao === String(sessao));
  if (!a) { const e = salaErro_("Entre de novo na Sala."); e.sair = true; throw e; }
  return a;
}
function salaPerguntas_(a) { try { return JSON.parse(a.perguntas || "[]"); } catch (e) { return []; } }
function salaJsonDe_(t, padrao) { try { return JSON.parse(t) || padrao; } catch (e) { return padrao; } }

const SALA_ALUNO = {
  /* primeira vez: cria o aluno com o PIN que ele escolheu; depois: confere o PIN */
  entrar(d) {
    const cod = salaCodigo_(d.codigo), turma = salaLista_("Sala Turmas").find(t => t.codigo === cod);
    if (!turma) throw salaErro_("Não achei essa turma. Confira o código com o professor.");
    const nome = String(d.nome || "").replace(/\s+/g, " ").trim().slice(0, 60), pin = String(d.pin || "");
    if (salaNome_(nome).split(" ").length < 2) throw salaErro_("Escreva nome e sobrenome.");
    if (!/^\d{4}$/.test(pin)) throw salaErro_("O PIN tem 4 números.");
    let a = salaLista_("Sala Alunos").find(x => x.turma === cod && salaNome_(x.nome) === salaNome_(nome));
    if (a && a.pin) {
      const t = salaTentativa_("sala-pin-" + a.id, 5, 10);
      if (salaEmbaralha_(a.id, pin) !== a.pin) { t.errou(); throw salaErro_("PIN incorreto. Se esqueceu, peça ao professor para zerar."); }
      t.acertou();
    } else if (!a) {
      if (turma.aberta !== "sim") throw salaErro_("Esta turma não aceita alunos novos. Fale com o professor.");
      if (!d.novo) return { novo: true, turma: turma.nome };
      a = { id: "a" + Utilities.getUuid(), turma: cod, nome: nome, criado: salaAgora_() };
      a.pin = salaEmbaralha_(a.id, pin);
    } else {
      if (!d.novo) return { novo: true, turma: turma.nome };
      a.pin = salaEmbaralha_(a.id, pin);
    }
    if (!a.sessao) a.sessao = Utilities.getUuid();
    salaGrava_("Sala Alunos", a);
    return { sessao: a.sessao, nome: a.nome, turma: turma.nome, codigo: cod };
  },
  /* o aluno nunca recebe o gabarito antes de entregar */
  atividades(d) {
    const a = salaAlunoDa_(d.sessao);
    const ent = salaLista_("Sala Entregas").filter(x => x.aluno === a.id);
    const turma = salaLista_("Sala Turmas").find(t => t.codigo === a.turma);
    return {
      nome: a.nome, turma: turma ? turma.nome : a.turma,
      atividades: salaLista_("Sala Atividades").filter(x => x.turma === a.turma && x.situacao === "aberta").reverse().map(x => {
        const e = ent.find(y => y.atividade === x.id), feita = e && e.situacao !== "refazer";
        return {
          id: x.id, titulo: x.titulo, instrucoes: x.instrucoes, link: x.link, prazo: x.prazo, criada: x.criada,
          perguntas: salaPerguntas_(x).map(p => feita ? p : { t: p.t, o: p.o }),
          entrega: e ? { situacao: e.situacao, data: e.data, atrasada: e.atrasada === "sim", respostas: salaJsonDe_(e.respostas, []), acertos: e.acertos, total: e.total, resultado: salaJsonDe_(e.resultado, null), nota: e.nota, comentario: e.comentario } : null
        };
      })
    };
  },
  entregar(d) {
    const a = salaAlunoDa_(d.sessao);
    const at = salaLista_("Sala Atividades").find(x => x.id === d.id && x.turma === a.turma && x.situacao === "aberta");
    if (!at) throw salaErro_("Esta atividade foi encerrada.");
    let e = salaLista_("Sala Entregas").find(x => x.atividade === at.id && x.aluno === a.id);
    if (e && e.situacao !== "refazer") throw salaErro_("Você já entregou esta atividade.");
    const ps = salaPerguntas_(at), rs = ps.map((p, i) => {
      const r = (d.respostas || [])[i];
      if (p.o) { const n = Number(r); return r !== null && r !== "" && r !== undefined && n >= 0 && n < p.o.length ? n : null; }
      return String(r || "").trim().slice(0, 4000);
    });
    if (rs.some(r => r === null || r === "")) throw salaErro_("Responda a todas as perguntas antes de entregar.");
    const obj = ps.filter(p => p.o), ac = ps.filter((p, i) => p.o && rs[i] === p.c).length;
    const res = d.resultado ? JSON.stringify({ atividade: String(d.resultado.atividade || "").slice(0, 120), acertos: Number(d.resultado.acertos) || 0, total: Number(d.resultado.total) || 0 }) : "";
    const texto = JSON.stringify(rs);
    if (texto.length > 40000) throw salaErro_("As respostas ficaram longas demais. Encurte um pouco.");
    e = e || { id: "e" + Utilities.getUuid() };
    const hoje = salaAgora_();
    Object.assign(e, { atividade: at.id, titulo: at.titulo, turma: a.turma, aluno: a.id, nome: a.nome, data: hoje, atrasada: at.prazo && hoje.slice(0, 10) > at.prazo ? "sim" : "não", respostas: texto, acertos: obj.length ? ac : "", total: obj.length || "", resultado: res, situacao: "entregue", nota: "" });
    salaGrava_("Sala Entregas", e);
    return { acertos: ac, total: obj.length };
  }
};

const SALA_PROF = {
  painel() {
    const al = salaLista_("Sala Alunos"), en = salaLista_("Sala Entregas");
    return {
      turmas: salaLista_("Sala Turmas").map(t => ({ codigo: t.codigo, nome: t.nome, aberta: t.aberta === "sim", alunos: al.filter(a => a.turma === t.codigo).map(a => ({ id: a.id, nome: a.nome, semPin: !a.pin })) })),
      atividades: salaLista_("Sala Atividades").reverse().map(a => ({
        id: a.id, turma: a.turma, titulo: a.titulo, instrucoes: a.instrucoes, link: a.link, prazo: a.prazo, situacao: a.situacao, criada: a.criada, perguntas: salaPerguntas_(a),
        entregas: en.filter(e => e.atividade === a.id && e.situacao !== "refazer").length,
        corrigir: en.filter(e => e.atividade === a.id && e.situacao === "entregue").length
      }))
    };
  },
  criarTurma(d) {
    const nome = String(d.nome || "").trim().slice(0, 60);
    if (!nome) throw salaErro_("Dê um nome à turma.");
    const usados = salaLista_("Sala Turmas").map(t => t.codigo), L = "ABCDEFGHJKMNPQRSTUVWXYZ";
    let c;
    do { c = ""; for (let i = 0; i < 6; i++) c += L[Math.floor(Math.random() * L.length)]; } while (usados.indexOf(c) >= 0);
    salaGrava_("Sala Turmas", { codigo: c, nome: nome, aberta: "sim", criada: salaAgora_() });
    return { codigo: c };
  },
  abrirTurma(d) {
    const t = salaLista_("Sala Turmas").find(x => x.codigo === d.codigo);
    if (!t) throw salaErro_("Turma não encontrada.");
    t.aberta = d.aberta ? "sim" : "não"; salaGrava_("Sala Turmas", t); return {};
  },
  salvarAtividade(d) {
    const x = d.atividade || {}, titulo = String(x.titulo || "").trim(), link = String(x.link || "").trim();
    if (!titulo) throw salaErro_("Dê um título à atividade.");
    if (link && !/^(https:\/\/|\/(?!\/))/.test(link)) throw salaErro_("O link precisa começar com https://");
    if (x.prazo && !/^\d{4}-\d\d-\d\d$/.test(x.prazo)) throw salaErro_("Prazo inválido.");
    const ps = (x.perguntas || []).map(p => {
      const q = { t: String(p.t || "").trim() };
      if (!q.t) throw salaErro_("Há uma pergunta sem texto.");
      if (p.o) {
        q.o = p.o.map(o => String(o || "").trim()); q.c = Number(p.c);
        if (q.o.length < 2 || q.o.some(o => !o)) throw salaErro_("Preencha todas as alternativas.");
        if (!(q.c >= 0 && q.c < q.o.length)) throw salaErro_("Marque a alternativa certa de cada questão.");
      }
      return q;
    });
    if (!link && !ps.length) throw salaErro_("Escolha uma atividade do portal ou escreva uma pergunta.");
    const perguntas = JSON.stringify(ps);
    if (perguntas.length > 40000) throw salaErro_("A atividade ficou longa demais. Divida em duas.");
    const turmas = salaLista_("Sala Turmas").map(t => t.codigo), alvo = (d.turmas || []).filter(t => turmas.indexOf(t) >= 0);
    if (!alvo.length) throw salaErro_("Escolha a turma.");
    alvo.forEach(t => salaGrava_("Sala Atividades", { id: "t" + Utilities.getUuid(), turma: t, titulo: titulo.slice(0, 120), instrucoes: String(x.instrucoes || "").trim().slice(0, 4000), link: link, perguntas: perguntas, prazo: x.prazo || "", situacao: "aberta", criada: salaAgora_() }));
    return {};
  },
  situacao(d) {
    const a = salaLista_("Sala Atividades").find(x => x.id === d.id);
    if (!a) throw salaErro_("Atividade não encontrada.");
    a.situacao = d.aberta ? "aberta" : "encerrada"; salaGrava_("Sala Atividades", a); return {};
  },
  entregas(d) {
    return { entregas: salaLista_("Sala Entregas").filter(e => e.atividade === d.id).map(e => ({ id: e.id, aluno: e.aluno, nome: e.nome, data: e.data, atrasada: e.atrasada === "sim", respostas: salaJsonDe_(e.respostas, []), acertos: e.acertos, total: e.total, resultado: salaJsonDe_(e.resultado, null), situacao: e.situacao, nota: e.nota, comentario: e.comentario })) };
  },
  corrigir(d) {
    const e = salaLista_("Sala Entregas").find(x => x.id === d.id);
    if (!e) throw salaErro_("Entrega não encontrada.");
    e.nota = String(d.nota || "").trim().slice(0, 10); e.comentario = String(d.comentario || "").trim().slice(0, 2000);
    e.situacao = d.refazer ? "refazer" : "corrigida"; if (d.refazer) e.nota = "";
    salaGrava_("Sala Entregas", e); return {};
  },
  zerarPin(d) {
    const a = salaLista_("Sala Alunos").find(x => x.id === d.id);
    if (!a) throw salaErro_("Aluno não encontrado.");
    a.pin = ""; a.sessao = ""; salaGrava_("Sala Alunos", a); return {};
  },
  removerAluno(d) {
    const a = salaLista_("Sala Alunos").find(x => x.id === d.id);
    if (!a) throw salaErro_("Aluno não encontrado.");
    if (salaLista_("Sala Entregas").some(e => e.aluno === a.id)) throw salaErro_("Este aluno já entregou atividades. Para apagar os dados dele, use a planilha.");
    salaAba_("Sala Alunos").deleteRow(a._linha); return {};
  }
};

/* ===== fim da cópia ===== */
if(!B.props.SALA_SENHA)PropertiesService.getScriptProperties().setProperty('SALA_SENHA',salaEmbaralha_('prof','professor1'));
if(!B.abas['Sala Turmas']){const s='professor1';SALA_PROF.criarTurma({nome:'Turma de teste'});const t=salaLista_('Sala Turmas')[0];t.codigo='TESTE';salaGrava_('Sala Turmas',t);
 SALA_PROF.salvarAtividade({turmas:['TESTE'],atividade:{titulo:'Vidas Secas: jogo e reflexão',instrucoes:'Jogue até o fim. Depois, responda às perguntas com as suas palavras.',link:'/jogos/madame-rasura/?obra=vidas',prazo:'',perguntas:[{t:'Por que as contas de Fabiano nunca batem com as do patrão?'},{t:'“Fabiano olhou o céu. Será que ia chover? Não ia.” A pergunta do meio é um exemplo de:',o:['discurso direto','discurso indireto livre','descrição objetiva','diálogo entre personagens'],c:1}]}})}
window.salaServidorTeste=async p=>{try{B=JSON.parse(localStorage.getItem(K))||B}catch(e){}await new Promise(r=>setTimeout(r,250));return JSON.parse(doPost({postData:{contents:JSON.stringify(p)}}).t)}})();

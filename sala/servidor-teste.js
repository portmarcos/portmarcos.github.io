/* GERADO: imitação da planilha para o modo ?teste=1. O miolo é cópia de docs/APPS-SCRIPT.gs.
   Mudou o .gs? Copie de novo aqui. Nada sai do aparelho. */
(()=>{if(!/[?&]teste=1/.test(location.search)&&!window.SALA_TESTE)return;
const K='sala-planilha-teste-6';let B={abas:{},props:{},cache:{}};try{B=JSON.parse(localStorage.getItem(K))||B}catch(e){}
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(B))}catch(e){}};
class Aba{constructor(n){this.n=n}get l(){return B.abas[this.n]}getMaxRows(){return 1000}getMaxColumns(){return 26}insertColumnsAfter(){}insertRowsAfter(){}setFrozenRows(){}setFrozenColumns(){}setColumnWidths(){}getLastColumn(){return(this.l[0]||[]).length}clearContents(){this.l.length=0}getLastRow(){return this.l.length}
 appendRow(v){this.l.push(v.map(limpa));salva()}deleteRow(n){this.l.splice(n-1,1);salva()}getDataRange(){const l=this.l;return{getValues:()=>l.map(x=>x.slice())}}
 getRange(r,c,h,w){const t=this;const o={setNumberFormat:()=>o,setFontWeight:()=>o,setBackground:()=>o,setWrap:()=>o,setVerticalAlignment:()=>o,setValues(v){v.forEach((x,i)=>x.forEach((y,j)=>{(t.l[r-1+i]=t.l[r-1+i]||[])[c-1+j]=limpa(y)}));salva();return o}};return o}}
const limpa=v=>typeof v==='string'&&v[0]==="'"?v.slice(1):v;
const SS={getSheetByName:n=>B.abas[n]?new Aba(n):null,insertSheet:n=>{B.abas[n]=[];return new Aba(n)}};
const pasta=id=>({getId:()=>id,isTrashed:()=>false,createFolder:n=>pasta(id+'/'+n),createFile:b=>({getId:()=>'f'+Utilities.getUuid(),getUrl:()=>'#teste',setTrashed(){},n:b.n})});
const SpreadsheetApp={getActiveSpreadsheet:()=>SS},ContentService={MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})},PropertiesService={getScriptProperties:()=>({getProperty:k=>B.props[k]||null,setProperty:(k,v)=>{B.props[k]=v;salva()}})},CacheService={getScriptCache:()=>({get:k=>{const c=B.cache[k];return c&&c[1]>Date.now()?c[0]:null},put:(k,v,s)=>{B.cache[k]=[v,Date.now()+s*1000];salva()},remove:k=>{delete B.cache[k];salva()}})},DriveApp={createFolder:n=>pasta(n),getFolderById:id=>pasta(id),getFileById:()=>({setTrashed(){}})},LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})},
Utilities={getUuid:()=>'xxxxxxxx-xxxx-4xxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)),computeHmacSha256Signature:(a,b)=>{let h=5381;for(const c of a+'|'+b)h=(h*33^c.charCodeAt(0))>>>0;return String(h)},base64Encode:t=>btoa(t),base64Decode:t=>[...atob(t)].map(c=>c.charCodeAt(0)<<24>>24),newBlob:(b,t,n)=>({n}),formatDate:(d,z,f)=>{const s=d.toLocaleString('sv',{timeZone:z});return f.length>10?s.slice(0,16):s.slice(0,10)}};
/* ===== início da cópia ===== */
/**
 * RECEPTOR DE RESULTADOS v9 (Sala com arquivos, notas, redação e edição) — Portal do Professor Marcos Cruz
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
  if (e && e.parameter && e.parameter.sala) return salaJson_({ ok: true, sala: 9 });
  return ContentService.createTextOutput("✅ Receptor funcionando! Pode fechar esta página.");
}

/* ============================================================
   SALA VIRTUAL
   Cinco abas: Sala Turmas, Sala Alunos, Sala Atividades, Sala Entregas, Sala Arquivos.
   Fotos e arquivos dos alunos vão para o seu Drive, na pasta "Sala Virtual".
   A pasta é só sua: não a compartilhe.
   A senha do professor fica só nas propriedades deste script,
   embaralhada. Ela nunca aparece no site nem na planilha.
   ============================================================ */
const SALA_ABAS = {
  "Sala Turmas": ["codigo", "nome", "aberta", "criada"],
  "Sala Alunos": ["id", "turma", "nome", "pin", "sessao", "criado"],
  "Sala Atividades": ["id", "turma", "titulo", "instrucoes", "link", "perguntas", "prazo", "situacao", "criada", "arquivo", "valor", "papel", "periodo"],
  "Sala Entregas": ["id", "atividade", "titulo", "turma", "aluno", "nome", "data", "atrasada", "respostas", "acertos", "total", "resultado", "situacao", "nota", "comentario"],
  "Sala Arquivos": ["id", "atividade", "aluno", "nome", "endereco", "tamanho", "data"]
};
const SALA_PERIODOS = ["1º bimestre", "2º bimestre", "3º bimestre", "4º bimestre", "1º trimestre", "2º trimestre", "3º trimestre"];
const SALA_TIPOS = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", pdf: "application/pdf", txt: "text/plain",
  doc: "application/msword", odt: "application/vnd.oasis.opendocument.text",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};
const SALA_MAX_ARQUIVOS = 5, SALA_MAX_MB = 8;

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Sala virtual")
    .addItem("Criar minha senha de professor", "salaCriarSenha")
    .addItem("Atualizar as tabelas de notas", "salaTodasAsNotas").addToUi();
}

function salaCriarSenha() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt("Senha de professor da Sala", "Use pelo menos 8 caracteres. Não use a senha do seu e-mail.", ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const s = r.getResponseText().trim();
  if (s.length < 8) { ui.alert("A senha precisa de pelo menos 8 caracteres. Tente de novo."); return; }
  PropertiesService.getScriptProperties().setProperty("SALA_SENHA", salaEmbaralha_("prof", s));
  salaPasta_(null, "Sala Virtual"); /* já pede a autorização do Drive */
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
  } else if (aba.getLastColumn() < cab.length) { /* versão nova trouxe colunas a mais */
    aba.getRange(1, 1, aba.getMaxRows(), cab.length).setNumberFormat("@");
    aba.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight("bold").setBackground("#E8F0FE");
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

/* pasta dentro de outra pasta; o id fica guardado, então você pode mudar o nome dela no Drive */
function salaPasta_(mae, nome, chave) {
  const p = PropertiesService.getScriptProperties(), k = "SALA_PASTA_" + (chave || "raiz"), id = p.getProperty(k);
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  const f = mae ? mae.createFolder(nome) : DriveApp.createFolder(nome);
  p.setProperty(k, f.getId());
  return f;
}
function salaNumero_(t) {
  const s = String(t === undefined || t === null ? "" : t).trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
/* atividades sem período ficam no fim */
function salaOrdem_(a) { const i = SALA_PERIODOS.indexOf(a.periodo); return i < 0 ? 99 : i; }
/* tabela de notas de uma turma: alunos nas linhas, atividades nas colunas */
function salaNotas_(codigo) {
  const en = salaLista_("Sala Entregas").filter(e => e.turma === codigo), hoje = salaAgora_().slice(0, 10);
  const at = salaLista_("Sala Atividades").filter(a => a.turma === codigo).map(a => ({ id: a.id, titulo: a.titulo, valor: a.valor, prazo: a.prazo, papel: a.papel === "sim", periodo: a.periodo, aberta: a.situacao === "aberta" }))
    .map((a, i) => [a, i]).sort((p, q) => salaOrdem_(p[0]) - salaOrdem_(q[0]) || p[1] - q[1]).map(p => p[0]);
  const al = salaLista_("Sala Alunos").filter(a => a.turma === codigo).sort((a, b) => salaNome_(a.nome) < salaNome_(b.nome) ? -1 : 1);
  return {
    atividades: at,
    alunos: al.map(a => {
      let soma = 0, faltam = 0;
      const notas = at.map(x => {
        const e = en.find(y => y.atividade === x.id && y.aluno === a.id);
        if (e && e.situacao === "corrigida") { soma += salaNumero_(e.nota) || 0; return { id: e.id, s: "corrigida", nota: e.nota }; }
        if (e && e.situacao === "entregue") return { id: e.id, s: "entregue" };
        if (x.papel) return { s: "papel" };
        faltam++;
        return { s: e ? "refazer" : !x.aberta || (x.prazo && x.prazo < hoje) ? "atrasada" : "falta" };
      });
      return { id: a.id, nome: a.nome, notas: notas, soma: Math.round(soma * 100) / 100, faltam: faltam };
    })
  };
}
/* cópia da tabela em uma aba por turma, para imprimir ou lançar no diário */
function salaAbaNotas_(codigo, t) {
  const turma = salaLista_("Sala Turmas").find(x => x.codigo === codigo);
  if (!turma) return;
  const ss = SpreadsheetApp.getActiveSpreadsheet(), nome = ("Notas " + turma.nome.replace(/[\[\]*?\/\\:']/g, " ")).slice(0, 80) + " (" + codigo + ")";
  t = t || salaNotas_(codigo);
  const aba = ss.getSheetByName(nome) || ss.insertSheet(nome), NOME = { entregue: "Corrigir", refazer: "Refazer", falta: "Falta", atrasada: "Não entregou", papel: "Sem nota" };
  /* colunas: atividades de cada período, com a soma dele, e o total no fim */
  const per = t.atividades.map(a => a.periodo || "").filter((p, i, l) => l.indexOf(p) === i), col = [];
  per.forEach(p => {
    t.atividades.forEach((a, i) => { if ((a.periodo || "") === p) col.push({ i: i }); });
    if (p) col.push({ soma: p });
  });
  const cab = ["Aluno"].concat(col.map(c => {
    if (c.soma) return "Soma do " + c.soma;
    const a = t.atividades[c.i]; return salaTexto_(a.titulo + (a.valor ? " (" + a.valor + ")" : ""), 150);
  }), ["Total", "Faltam"]);
  const linhas = t.alunos.map(a => [salaTexto_(a.nome)].concat(col.map(c => {
    if (c.soma) return Math.round(a.notas.reduce((s, n, i) => s + (t.atividades[i].periodo === c.soma && n.s === "corrigida" ? salaNumero_(n.nota) || 0 : 0), 0) * 100) / 100;
    const n = a.notas[c.i];
    if (n.s !== "corrigida") return NOME[n.s];
    const v = salaNumero_(n.nota); return v === null ? salaTexto_(n.nota || "Corrigida") : v;
  }), [a.soma, a.faltam]));
  aba.clearContents();
  if (aba.getMaxColumns() < cab.length) aba.insertColumnsAfter(aba.getMaxColumns(), cab.length - aba.getMaxColumns());
  if (aba.getMaxRows() < linhas.length + 1) aba.insertRowsAfter(aba.getMaxRows(), linhas.length + 1 - aba.getMaxRows());
  aba.getRange(1, 1, linhas.length + 1, cab.length).setValues([cab].concat(linhas));
  aba.getRange(1, 1, 1, cab.length).setFontWeight("bold").setBackground("#E8F0FE").setWrap(true);
  aba.setFrozenRows(1); aba.setFrozenColumns(1);
}
function salaTodasAsNotas() { salaLista_("Sala Turmas").forEach(t => salaAbaNotas_(t.codigo)); }

function salaTrancado_(f) {
  const t = LockService.getScriptLock();
  t.waitLock(25000);
  try { return f(); } finally { t.releaseLock(); }
}
/* confere se o começo do arquivo combina com o tipo que ele diz ter */
function salaConfereTipo_(ext, b) {
  const n = i => (b[i] + 256) % 256, tem = l => l.every((v, i) => n(i) === v);
  if (ext === "jpg" || ext === "jpeg") return tem([0xFF, 0xD8, 0xFF]);
  if (ext === "png") return tem([0x89, 0x50, 0x4E, 0x47]);
  if (ext === "webp") return tem([0x52, 0x49, 0x46, 0x46]);
  if (ext === "pdf") return tem([0x25, 0x50, 0x44, 0x46]);
  if (ext === "doc") return tem([0xD0, 0xCF, 0x11, 0xE0]);
  if (ext === "txt") return true;
  return tem([0x50, 0x4B]);
}
/* o arquivo sobe fora da trava: vários alunos podem enviar ao mesmo tempo */
function salaAnexar_(d) {
  const nome = String(d.nome || "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ").trim().slice(-80), ext = (nome.match(/\.([a-z0-9]+)$/i) || ["", ""])[1].toLowerCase();
  if (!SALA_TIPOS[ext]) throw salaErro_("Este tipo de arquivo não é aceito. Envie foto, PDF, Word, PowerPoint, Excel ou texto.");
  const dados = String(d.dados || "");
  if (!dados) throw salaErro_("O arquivo está vazio.");
  if (dados.length * 0.75 > SALA_MAX_MB * 1048576) throw salaErro_("O arquivo passa de " + SALA_MAX_MB + " MB.");
  const c = salaTrancado_(() => {
    const a = salaAlunoDa_(d.sessao), at = salaPodeAnexar_(a, d.id), t = salaTentativa_("sala-arq-" + a.id, 40, 60);
    if (salaArquivosDe_(at.id, a.id).length >= SALA_MAX_ARQUIVOS) throw salaErro_("O limite é de " + SALA_MAX_ARQUIVOS + " arquivos por atividade.");
    t.errou();
    const turma = salaLista_("Sala Turmas").find(x => x.codigo === a.turma);
    const pt = salaPasta_(salaPasta_(null, "Sala Virtual"), turma ? turma.nome : a.turma, a.turma);
    return { a: a, at: at, pasta: salaPasta_(pt, at.titulo, at.id) };
  });
  const bytes = Utilities.base64Decode(dados);
  if (!salaConfereTipo_(ext, bytes)) throw salaErro_("Este arquivo parece estar com defeito. Tente outro.");
  const f = c.pasta.createFile(Utilities.newBlob(bytes, SALA_TIPOS[ext], c.a.nome + " - " + nome));
  const o = { id: f.getId(), atividade: c.at.id, aluno: c.a.id, nome: nome, endereco: f.getUrl(), tamanho: bytes.length, data: salaAgora_() };
  try {
    salaTrancado_(() => {
      salaPodeAnexar_(c.a, c.at.id);
      if (salaArquivosDe_(c.at.id, c.a.id).length >= SALA_MAX_ARQUIVOS) throw salaErro_("O limite é de " + SALA_MAX_ARQUIVOS + " arquivos por atividade.");
      salaGrava_("Sala Arquivos", o);
    });
  } catch (e) { f.setTrashed(true); throw e; }
  return { arquivo: { id: o.id, nome: o.nome } };
}
function salaArquivosDe_(atividade, aluno) {
  return salaLista_("Sala Arquivos").filter(x => x.atividade === atividade && x.aluno === aluno);
}
function salaPodeAnexar_(a, id) {
  const at = salaLista_("Sala Atividades").find(x => x.id === id && x.turma === a.turma && x.situacao === "aberta");
  if (!at || at.papel === "sim") throw salaErro_("Esta atividade foi encerrada.");
  if (at.arquivo !== "sim") throw salaErro_("Esta atividade não pede arquivo.");
  if (salaLista_("Sala Entregas").some(e => e.atividade === id && e.aluno === a.id && e.situacao !== "refazer")) throw salaErro_("Você já entregou esta atividade.");
  return at;
}

function salaAtende_(d) {
  if (d.acao === "anexar") {
    try { return salaJson_(Object.assign({ ok: true }, salaAnexar_(d))); }
    catch (e) { return salaJson_({ ok: false, erro: e.sala ? e.message : "O arquivo não chegou. Tente de novo.", sair: !!e.sair }); }
  }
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
    const ent = salaLista_("Sala Entregas").filter(x => x.aluno === a.id), arq = salaLista_("Sala Arquivos").filter(x => x.aluno === a.id);
    const turma = salaLista_("Sala Turmas").find(t => t.codigo === a.turma);
    return {
      nome: a.nome, turma: turma ? turma.nome : a.turma,
      atividades: salaLista_("Sala Atividades").filter(x => x.turma === a.turma).reverse().map(x => {
        const e = ent.find(y => y.atividade === x.id), feita = e && e.situacao !== "refazer", aberta = x.situacao === "aberta";
        return {
          id: x.id, titulo: x.titulo, instrucoes: x.instrucoes, link: x.link, prazo: x.prazo, criada: x.criada, valor: x.valor, papel: x.papel === "sim", periodo: x.periodo, aberta: aberta, arquivo: x.arquivo === "sim",
          arquivos: arq.filter(y => y.atividade === x.id).map(y => ({ id: y.id, nome: y.nome })),
          perguntas: feita ? salaPerguntas_(x) : aberta ? salaPerguntas_(x).map(p => ({ t: p.t, o: p.o, r: p.r, m: p.m })) : [],
          entrega: e ? { mao: !e.respostas, situacao: e.situacao, data: e.data, atrasada: e.atrasada === "sim", respostas: salaJsonDe_(e.respostas, []), acertos: e.acertos, total: e.total, resultado: salaJsonDe_(e.resultado, null), nota: e.nota, comentario: e.comentario } : null
        };
      })
    };
  },
  entregar(d) {
    const a = salaAlunoDa_(d.sessao);
    const at = salaLista_("Sala Atividades").find(x => x.id === d.id && x.turma === a.turma && x.situacao === "aberta");
    if (!at) throw salaErro_("Esta atividade foi encerrada.");
    if (at.papel === "sim") throw salaErro_("Esta atividade é feita em sala.");
    let e = salaLista_("Sala Entregas").find(x => x.atividade === at.id && x.aluno === a.id);
    if (e && e.situacao !== "refazer") throw salaErro_("Você já entregou esta atividade.");
    const ps = salaPerguntas_(at), rs = ps.map((p, i) => {
      const r = (d.respostas || [])[i];
      if (p.o) { const n = Number(r); return r !== null && r !== "" && r !== undefined && n >= 0 && n < p.o.length ? n : null; }
      return String(r || "").trim().slice(0, p.r ? 12000 : 4000);
    });
    if (rs.some(r => r === null || r === "")) throw salaErro_("Responda a todas as perguntas antes de entregar.");
    if (at.arquivo === "sim" && !salaArquivosDe_(at.id, a.id).length) throw salaErro_("Falta anexar a foto ou o arquivo.");
    const obj = ps.filter(p => p.o), ac = ps.filter((p, i) => p.o && rs[i] === p.c).length;
    const res = d.resultado ? JSON.stringify({ atividade: String(d.resultado.atividade || "").slice(0, 120), acertos: Number(d.resultado.acertos) || 0, total: Number(d.resultado.total) || 0 }) : "";
    const texto = JSON.stringify(rs);
    if (texto.length > 40000) throw salaErro_("As respostas ficaram longas demais. Encurte um pouco.");
    e = e || { id: "e" + Utilities.getUuid() };
    const hoje = salaAgora_();
    Object.assign(e, { atividade: at.id, titulo: at.titulo, turma: a.turma, aluno: a.id, nome: a.nome, data: hoje, atrasada: at.prazo && hoje.slice(0, 10) > at.prazo ? "sim" : "não", respostas: texto, acertos: obj.length ? ac : "", total: obj.length || "", resultado: res, situacao: "entregue", nota: "" });
    salaGrava_("Sala Entregas", e);
    return { acertos: ac, total: obj.length };
  },
  tirarArquivo(d) {
    const a = salaAlunoDa_(d.sessao), x = salaLista_("Sala Arquivos").find(y => y.id === d.arquivo && y.aluno === a.id);
    if (!x) throw salaErro_("Arquivo não encontrado.");
    salaPodeAnexar_(a, x.atividade);
    try { DriveApp.getFileById(x.id).setTrashed(true); } catch (e) {}
    salaAba_("Sala Arquivos").deleteRow(x._linha);
    return {};
  }
};

/* confere os campos de uma atividade nova ou mudada */
function salaValida_(x) {
  const titulo = String(x.titulo || "").trim(), link = x.papel ? "" : String(x.link || "").trim();
  if (!titulo) throw salaErro_("Dê um título à atividade.");
  if (link && !/^(https:\/\/|\/(?!\/))/.test(link)) throw salaErro_("O link precisa começar com https://");
  if (x.prazo && !/^\d{4}-\d\d-\d\d$/.test(x.prazo)) throw salaErro_("Prazo inválido.");
  const valor = String(x.valor || "").trim();
  if (valor && !(salaNumero_(valor) > 0)) throw salaErro_("Escreva o valor em números, como 5 ou 2,5.");
  if (x.periodo && SALA_PERIODOS.indexOf(x.periodo) < 0) throw salaErro_("Período inválido.");
  const ps = (x.papel ? [] : x.perguntas || []).map(p => {
    const q = { t: String(p.t || "").trim() };
    if (!q.t) throw salaErro_(p.r ? "Escreva o tema da redação." : "Há uma pergunta sem texto.");
    if (p.r) { q.r = 1; q.m = String(p.m || "").trim().slice(0, 15000); }
    else if (p.o) {
      q.o = p.o.map(o => String(o || "").trim()); q.c = Number(p.c);
      if (q.o.length < 2 || q.o.some(o => !o)) throw salaErro_("Preencha todas as alternativas.");
      if (!(q.c >= 0 && q.c < q.o.length)) throw salaErro_("Marque a alternativa certa de cada questão.");
    }
    return q;
  });
  if (!x.papel && !link && !ps.length && !x.arquivo) throw salaErro_("Escolha uma atividade do portal, escreva uma pergunta ou peça um arquivo.");
  if (ps.some(p => p.r) && !valor) throw salaErro_("Diga quantos pontos a redação vale.");
  const perguntas = JSON.stringify(ps);
  if (perguntas.length > 40000) throw salaErro_("A atividade ficou longa demais. Divida em duas.");
  return { titulo: titulo.slice(0, 120), instrucoes: String(x.instrucoes || "").trim().slice(0, 4000), link: link, perguntas: perguntas, prazo: x.prazo || "", valor: valor, periodo: x.periodo || "", papel: x.papel ? "sim" : "não", arquivo: x.arquivo && !x.papel ? "sim" : "não" };
}

const SALA_PROF = {
  painel() {
    const al = salaLista_("Sala Alunos"), en = salaLista_("Sala Entregas");
    return {
      turmas: salaLista_("Sala Turmas").map(t => ({ codigo: t.codigo, nome: t.nome, aberta: t.aberta === "sim", alunos: al.filter(a => a.turma === t.codigo).map(a => ({ id: a.id, nome: a.nome, semPin: !a.pin })) })),
      atividades: salaLista_("Sala Atividades").reverse().map(a => ({
        id: a.id, turma: a.turma, titulo: a.titulo, instrucoes: a.instrucoes, link: a.link, prazo: a.prazo, situacao: a.situacao, criada: a.criada, valor: a.valor, papel: a.papel === "sim", periodo: a.periodo, arquivo: a.arquivo === "sim", perguntas: salaPerguntas_(a),
        entregas: en.filter(e => e.atividade === a.id && e.situacao !== "refazer").length,
        corrigir: en.filter(e => e.atividade === a.id && e.situacao === "entregue").length
      }))
    };
  },
  notas(d) {
    const t = salaNotas_(d.codigo);
    try { salaAbaNotas_(d.codigo, t); } catch (e) {}
    return t;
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
    const a = salaValida_(d.atividade || {});
    const turmas = salaLista_("Sala Turmas").map(t => t.codigo), alvo = (d.turmas || []).filter(t => turmas.indexOf(t) >= 0);
    if (!alvo.length) throw salaErro_("Escolha a turma.");
    alvo.forEach(t => salaGrava_("Sala Atividades", Object.assign({ id: "t" + Utilities.getUuid(), turma: t, situacao: "aberta", criada: salaAgora_() }, a)));
    return {};
  },
  /* muda uma atividade já enviada; depois da primeira entrega, a estrutura das perguntas não muda */
  editar(d) {
    const a = salaLista_("Sala Atividades").find(x => x.id === d.id);
    if (!a) throw salaErro_("Atividade não encontrada.");
    const n = salaValida_(d.atividade || {}), en = salaLista_("Sala Entregas").filter(e => e.atividade === a.id), feitas = en.filter(e => e.respostas);
    if (en.length && n.papel !== a.papel) throw salaErro_("Já há notas ou entregas. Não dá para trocar o tipo da atividade.");
    const antes = salaPerguntas_(a), ps = salaJsonDe_(n.perguntas, []);
    if (feitas.length) {
      const forma = l => JSON.stringify(l.map(p => [p.o ? p.o.length : 0, p.r ? 1 : 0]));
      if (forma(antes) !== forma(ps) || n.link !== a.link || n.arquivo !== (a.arquivo || "não")) throw salaErro_("Alguém já entregou. Você pode corrigir textos, gabarito, prazo e valor, mas não acrescentar nem tirar partes.");
    }
    const v = salaNumero_(n.valor);
    if (v !== null && en.some(e => salaNumero_(e.nota) > v)) throw salaErro_("Já existe nota maior que " + n.valor + " nesta atividade.");
    Object.assign(a, n);
    salaGrava_("Sala Atividades", a);
    /* título e gabarito novos valem também para quem já entregou */
    en.forEach(e => {
      const rs = salaJsonDe_(e.respostas, []), ac = ps.some(p => p.o) && e.respostas ? String(ps.filter((p, i) => p.o && rs[i] === p.c).length) : e.acertos;
      if (e.titulo !== a.titulo || e.acertos !== ac) { e.titulo = a.titulo; e.acertos = ac; salaGrava_("Sala Entregas", e); }
    });
    try { salaAbaNotas_(a.turma); } catch (x) {}
    return {};
  },
  apagar(d) {
    const a = salaLista_("Sala Atividades").find(x => x.id === d.id);
    if (!a) throw salaErro_("Atividade não encontrada.");
    if (salaLista_("Sala Entregas").concat(salaLista_("Sala Arquivos")).some(e => e.atividade === a.id)) throw salaErro_("Já há entregas, arquivos ou notas. Use Encerrar atividade.");
    salaAba_("Sala Atividades").deleteRow(a._linha);
    try { salaAbaNotas_(a.turma); } catch (x) {}
    return {};
  },
  situacao(d) {
    const a = salaLista_("Sala Atividades").find(x => x.id === d.id);
    if (!a) throw salaErro_("Atividade não encontrada.");
    a.situacao = d.aberta ? "aberta" : "encerrada"; salaGrava_("Sala Atividades", a); return {};
  },
  /* notas da turma de uma vez: prova em papel, seminário, caderno visto em sala */
  lancar(d) {
    const at = salaLista_("Sala Atividades").find(x => x.id === d.id);
    if (!at) throw salaErro_("Atividade não encontrada.");
    const al = salaLista_("Sala Alunos").filter(a => a.turma === at.turma), en = salaLista_("Sala Entregas").filter(e => e.atividade === at.id);
    const lote = (d.notas || []).slice(0, 200).map(n => {
      const a = al.find(x => x.id === n.aluno), nota = String(n.nota || "").trim().slice(0, 10);
      if (!a) throw salaErro_("Aluno não encontrado. Atualize a página.");
      if (nota && at.valor) {
        const v = salaNumero_(nota);
        if (v === null) throw salaErro_("Confira a nota de " + a.nome + ": use números, como 4 ou 3,5.");
        if (v > salaNumero_(at.valor)) throw salaErro_("Confira a nota de " + a.nome + ": a atividade vale " + at.valor + ".");
      }
      return { a: a, nota: nota, e: en.find(e => e.aluno === a.id) };
    });
    const apaga = [];
    lote.forEach(l => {
      const e = l.e;
      if (!l.nota) { if (e && !e.respostas) apaga.push(e._linha); return; } /* só apaga nota lançada à mão */
      if (e && e.nota === l.nota && e.situacao === "corrigida") return;
      if (e) { e.nota = l.nota; e.situacao = "corrigida"; salaGrava_("Sala Entregas", e); }
      else salaGrava_("Sala Entregas", { id: "e" + Utilities.getUuid(), atividade: at.id, titulo: at.titulo, turma: at.turma, aluno: l.a.id, nome: l.a.nome, data: salaAgora_(), atrasada: "não", situacao: "corrigida", nota: l.nota });
    });
    apaga.sort((a, b) => b - a).forEach(n => salaAba_("Sala Entregas").deleteRow(n));
    try { salaAbaNotas_(at.turma); } catch (x) {}
    return {};
  },
  entregas(d) {
    const arq = salaLista_("Sala Arquivos").filter(x => x.atividade === d.id);
    return { entregas: salaLista_("Sala Entregas").filter(e => e.atividade === d.id).map(e => ({ id: e.id, mao: !e.respostas, aluno: e.aluno, nome: e.nome, data: e.data, atrasada: e.atrasada === "sim", respostas: salaJsonDe_(e.respostas, []), acertos: e.acertos, total: e.total, resultado: salaJsonDe_(e.resultado, null), situacao: e.situacao, nota: e.nota, comentario: e.comentario, arquivos: arq.filter(x => x.aluno === e.aluno).map(x => ({ nome: x.nome, endereco: x.endereco })) })) };
  },
  corrigir(d) {
    const e = salaLista_("Sala Entregas").find(x => x.id === d.id);
    if (!e) throw salaErro_("Entrega não encontrada.");
    const at = salaLista_("Sala Atividades").find(x => x.id === e.atividade), nota = String(d.nota || "").trim();
    if (!d.refazer && nota && at && at.valor) {
      const n = salaNumero_(nota);
      if (n === null) throw salaErro_("Escreva a nota em números, como 4 ou 3,5.");
      if (n > salaNumero_(at.valor)) throw salaErro_("Esta atividade vale " + at.valor + ". A nota passou do valor.");
    }
    e.nota = nota.slice(0, 10); e.comentario = String(d.comentario || "").trim().slice(0, 2000);
    e.situacao = d.refazer ? "refazer" : "corrigida"; if (d.refazer) e.nota = "";
    salaGrava_("Sala Entregas", e);
    try { salaAbaNotas_(e.turma); } catch (x) {}
    return {};
  },
  zerarPin(d) {
    const a = salaLista_("Sala Alunos").find(x => x.id === d.id);
    if (!a) throw salaErro_("Aluno não encontrado.");
    a.pin = ""; a.sessao = ""; salaGrava_("Sala Alunos", a); return {};
  },
  removerAluno(d) {
    const a = salaLista_("Sala Alunos").find(x => x.id === d.id);
    if (!a) throw salaErro_("Aluno não encontrado.");
    if (salaLista_("Sala Entregas").concat(salaLista_("Sala Arquivos")).some(e => e.aluno === a.id)) throw salaErro_("Este aluno já entregou atividades. Para apagar os dados dele, use a planilha.");
    salaAba_("Sala Alunos").deleteRow(a._linha); return {};
  }
};

/* ===== fim da cópia ===== */
if(!B.props.SALA_SENHA)PropertiesService.getScriptProperties().setProperty('SALA_SENHA',salaEmbaralha_('prof','professor1'));
if(!B.abas['Sala Turmas']){const s='professor1';SALA_PROF.criarTurma({nome:'Turma de teste'});const t=salaLista_('Sala Turmas')[0];t.codigo='TESTE';salaGrava_('Sala Turmas',t);SALA_PROF.criarTurma({nome:'Informática'});const t2=salaLista_('Sala Turmas')[1];t2.codigo='INFO';salaGrava_('Sala Turmas',t2);
 SALA_PROF.salvarAtividade({turmas:['TESTE'],atividade:{titulo:'Vidas Secas: jogo e reflexão',instrucoes:'Jogue até o fim. Depois, responda às perguntas com as suas palavras.',link:'/jogos/madame-rasura/?obra=vidas',prazo:'',arquivo:false,valor:'5',periodo:'1º trimestre',perguntas:[{t:'Por que as contas de Fabiano nunca batem com as do patrão?'},{t:'“Fabiano olhou o céu. Será que ia chover? Não ia.” A pergunta do meio é um exemplo de:',o:['discurso direto','discurso indireto livre','descrição objetiva','diálogo entre personagens'],c:1}]}});SALA_PROF.salvarAtividade({turmas:['TESTE'],atividade:{titulo:'Foto do caderno: resumo da aula',instrucoes:'Fotografe só o caderno, com boa luz e sem rostos.',arquivo:true,valor:'3',periodo:'2º trimestre',perguntas:[]}})}
window.salaServidorTeste=async p=>{try{B=JSON.parse(localStorage.getItem(K))||B}catch(e){}await new Promise(r=>setTimeout(r,250));return JSON.parse(doPost({postData:{contents:JSON.stringify(p)}}).t)}})();

/* INTEGRAÇÃO COM GOOGLE SHEETS — URL já configurada.
   ATENÇÃO: nunca deixe espaços dentro das aspas. */
const SHEETS_URL = "https://script.google.com/macros/s/AKfycby09SJ1cJ_EF3Z90ksQWneMK92xYMqHd2NmQnAzd1IHeFpT07woWClWM53u5RIAUFaz/exec";

/* SALA VIRTUAL: quando uma atividade do portal envia o resultado, guarda uma
   cópia neste aparelho. A Sala usa essa cópia na hora de o aluno entregar. */
(function () {
  var envia = window.fetch;
  if (!envia) return;
  window.fetch = function (url, op) {
    try {
      if (String(url).indexOf(SHEETS_URL) === 0 && op && op.body) {
        var d = JSON.parse(op.body);
        if (!d.tipo && d.total !== undefined) {
          var l = JSON.parse(localStorage.getItem("sala-resultados") || "[]");
          l.push({ pagina: location.pathname, obra: d.obra || "", atividade: d.atividade || "",
                   acertos: Number(d.acertos) || 0, total: Number(d.total) || 0,
                   quando: new Date().toLocaleString("sv", { timeZone: "America/Sao_Paulo" }).slice(0, 16) });
          localStorage.setItem("sala-resultados", JSON.stringify(l.slice(-40)));
        }
      }
    } catch (e) {}
    return envia.apply(this, arguments);
  };
})();

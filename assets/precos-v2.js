/* Kaeru Garage — precos e prazos publicos do site (brief, secao 8).
   ARQUIVO UNICO: nenhum preco ou prazo e escrito direto nas paginas.
   Valores para seda medio em estado normal. Somente os valores que o
   dono aprovou publicar; custos, margens e ofertas de balcao ficam fora. */
window.KG_PRECOS = {
  notaSeda: "Valores para sedã médio em estado normal. SUVs, picapes e sujeira pesada sob consulta.",
  fechado: { limpeza: 140, limpezaDetalhada: 250, hajime: 650 },
  aPartirDe: {
    ppf: 2000, vitrificacao: 1920, polimento: 1300, higienizacao: 720,
    tsuya: 220, motor: 250, caixaRodas: 320, farois: 360, vidros: 510,
    manutencaoCoating: 200, insulfilm: 700, vitrificacaoInterior: 690
  },
  /* niveis da higienizacao (/interior): preco fechado por nivel */
  higienizacaoNiveis: { essencial: 720, profunda: 1020, completa: 1230 },
  assinaturaMensal: 650,
  sobOrcamento: { reparoRapido: "sob orçamento" },
  terceirizado: { insulfilm: true, reparoRapido: true },
  /* prazo: {h: horas} ou {d: dias} ou {texto: livre} */
  prazos: {
    limpeza: { h: "2" }, limpezaDetalhada: { h: "4" }, hajime: { h: "5 a 6" },
    polimentoBrilho: { d: "2 a 3" }, polimentoCorrecao: { d: "2 a 3" },
    polimentoRestauracao: { d: "3 a 4" }, vitrificacao: { d: "3" },
    ppf: { texto: "definido na avaliação, varia com a área e o carro" },
    higienizacao: { d: "1 a 3" }
  }
};
(function(){
  var P = window.KG_PRECOS;
  function brl(v){ return "R$ " + v.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function prazoTxt(p){
    if(!p) return "";
    if(p.texto) return p.texto;
    if(p.h) return "pronto no mesmo dia, em cerca de " + p.h + " horas";
    if(p.d) return "o carro fica " + p.d + " dias no estúdio";
    return "";
  }
  function fill(){
    document.querySelectorAll("[data-preco]").forEach(function(el){
      var parts = el.getAttribute("data-preco").split(":"), kind = parts[0], key = parts[1];
      if(kind === "fechado" && P.fechado[key] != null) el.textContent = brl(P.fechado[key]);
      else if(kind === "nivel" && P.higienizacaoNiveis[key] != null) el.textContent = brl(P.higienizacaoNiveis[key]);
      else if(kind === "apartir" && P.aPartirDe[key] != null) el.textContent = "a partir de " + brl(P.aPartirDe[key]);
      else if(kind === "assinatura") el.textContent = brl(P.assinaturaMensal) + " por mês";
      else if(kind === "soborcamento") el.textContent = P.sobOrcamento[key] || "sob orçamento";
    });
    document.querySelectorAll("[data-prazo]").forEach(function(el){
      el.textContent = prazoTxt(P.prazos[el.getAttribute("data-prazo")]);
    });
    document.querySelectorAll("[data-nota-seda]").forEach(function(el){ el.textContent = P.notaSeda; });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();

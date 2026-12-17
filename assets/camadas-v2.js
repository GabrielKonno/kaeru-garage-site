/* Componente Camada por camada — PORTE VERBATIM do JS original da home
   (index.html @ e6b5ed7): variaveis reduced/auto, criterio do modo leve
   (body.kg-lite), o IIFE de selecao das camadas e o sistema de reveal
   [data-m] (IntersectionObserver com histerese) que liga o is-on do
   palco e expande a pilha. Unica adaptacao: a selecao inicial usa
   window.__KG_LAYER (a pagina abre na sua camada: /ppf = PPF,
   /vitrificacao = Vitrificacao); na home era select(0). */
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
var saveData = !!(navigator.connection && navigator.connection.saveData);
var auto = !reduced && !saveData;
var lite = matchMedia("(max-width: 820px)").matches ||
  (matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) <= 600);
if(lite) document.body.classList.add("kg-lite");
/* ---------- camadas da pintura: selecionar levanta a camada ---------- */
(function(){
  var btns = Array.prototype.slice.call(document.querySelectorAll("[data-layer-btn]"));
  var planes = Array.prototype.slice.call(document.querySelectorAll(".layer-plane"));
  var panels = btns.map(function(_, i){ return document.getElementById("layer-panel-" + i); });
  if(!btns.length) return;
  var current = 0, manual = false, visible = false, hovering = false, timer = null;
  var fxTimer = null;
  function fxPulse(){
    var st = document.getElementById("layersStage");
    if(!st) return;
    st.classList.add("anim");
    clearTimeout(fxTimer);
    fxTimer = setTimeout(function(){ st.classList.remove("anim"); }, 900);
  }
  function select(i){
    current = i;
    fxPulse();
    btns.forEach(function(b, j){ b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    planes.forEach(function(pl, j){ pl.classList.toggle("sel", j === i); });
    panels.forEach(function(pn, j){
      if(!pn) return;
      pn.hidden = j !== i;
      pn.classList.toggle("on", j === i);
    });
  }
  function stopAuto(){ if(timer){ clearInterval(timer); timer = null; } }
  function startAuto(){
    stopAuto();
    if(manual || !auto) return;
    timer = setInterval(function(){
      if(visible && !hovering && !document.hidden) select((current + 1) % btns.length);
    }, 3600);
  }
  btns.forEach(function(b, i){
    b.addEventListener("click", function(){ manual = true; stopAuto(); select(i); });
    b.addEventListener("mouseenter", function(){ if(!manual) select(i); });
    b.addEventListener("focus", function(){ if(!manual) select(i); });
    b.addEventListener("keydown", function(e){
      var n = null;
      if(e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % btns.length;
      if(e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i + btns.length - 1) % btns.length;
      if(n != null){ e.preventDefault(); manual = true; stopAuto(); select(n); btns[n].focus(); }
    });
  });
  planes.forEach(function(pl, i){
    pl.addEventListener("click", function(){ manual = true; stopAuto(); select(i); });
    pl.addEventListener("mouseenter", function(){ if(!manual) select(i); });
  });
  var stage = document.getElementById("layersStage");
  var section = document.getElementById("camadas");
  if(section){
    section.addEventListener("mouseenter", function(){ hovering = true; });
    section.addEventListener("mouseleave", function(){ hovering = false; });
    section.addEventListener("focusin", function(){ hovering = true; });
    section.addEventListener("focusout", function(){ hovering = false; });
  }
  if(stage && "IntersectionObserver" in window){
    new IntersectionObserver(function(entries){
      visible = entries[0].isIntersecting;
      if(visible){ fxPulse(); startAuto(); } else stopAuto();
    }, {threshold:.25}).observe(stage);
  }
  select(window.__KG_LAYER || 0);
})();
var revealEls = document.querySelectorAll("[data-m]");
if(reduced || !("IntersectionObserver" in window)){
  revealEls.forEach(function(el){ el.classList.add("is-on"); });
} else {
  /* máscaras/camadas/chips nos dois sentidos: is-on entra ao aparecer
     (por baixo descendo ou por cima subindo de volta) e sai ao deixar a
     tela, para o efeito repetir na volta em vez de aparecer cru. O
     fade/subida em si é o scrub de rolagem mais abaixo. */
  var heroTitle = document.querySelector(".hero h1"), heroTitleSeen = false;
  /* histerese: liga ao cruzar 8% de visibilidade, mas só desliga ao sair
     por completo — sem isso, o vaivém do Lenis em cima do limiar ficava
     ligando/desligando o is-on e reiniciando máscaras/cascatas no meio
     da rolagem (o "fantasma" de texto duplicado que o Gabriel gravou) */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      var el = e.target;
      if(e.intersectionRatio >= .08){
        if(el === heroTitle && !heroTitleSeen){
          heroTitleSeen = true;
          setTimeout(function(){ el.classList.add("is-on"); }, 900);
        } else el.classList.add("is-on");
      } else if(!e.isIntersecting) el.classList.remove("is-on");
    });
  }, {threshold:[0,.08], rootMargin:"0px 0px -8% 0px"});
  revealEls.forEach(function(el){ io.observe(el); });
  setTimeout(function(){
    revealEls.forEach(function(el){
      var r = el.getBoundingClientRect();
      if(r.top < innerHeight && r.bottom > 0) el.classList.add("is-on");
    });
  }, 3000);
}

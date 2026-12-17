/* Componente Camada por camada — logica extraida da home na Fase 5.
   A pagina define window.__KG_LAYER (0=PPF, 1=Vitrificacao, 2=Verniz,
   3=Pintura) para abrir com a sua camada selecionada. */
var auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      /* is-on e o que EXPANDE a pilha (translateZ cheio). Na home quem
         ligava era o sistema de reveal (data-m); na extracao do componente
         ninguem ligava, e os planos ficavam colapsados em 32% do passo. */
      stage.classList.toggle("is-on", visible);
      if(visible){ fxPulse(); startAuto(); } else stopAuto();
    }, {threshold:.25}).observe(stage);
  } else if(stage){
    stage.classList.add("is-on");
  }
  select(window.__KG_LAYER || 0);
})();

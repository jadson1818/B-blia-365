// Quem termina um plano pode ler o mesmo plano de novo. Hoje só aparece "Escolher outro plano", e o plano terminado fica fechado para sempre.
// Nada do que foi conquistado se perde: capítulos lidos, selos, notas e versículos destacados continuam.
(function(){
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  if(!P.activePlan||S.choosePlan||P.activePlan==="igreja")return;
  var outro=appEl.querySelector(".hoje [data-choose-plan]");
  if(!outro||getPlanProgress(P.activePlan).dia<getPlan(P.activePlan).days)return;
  outro.insertAdjacentHTML("beforebegin",'<button class="btn" style="margin:12px 0" data-recomecar="1">Ler este plano de novo</button>');
  outro.classList.add("soft");
};
document.addEventListener("click",function(e){
  if(!e.target.closest||!e.target.closest("[data-recomecar]"))return;
  if(!confirm("Começar este plano de novo, do dia 1? O que você já leu continua marcado na sua jornada."))return;
  var id=P.activePlan;
  if(window.conquistas)conquistas(); // guarda a medalha "Plano concluído" antes de voltar ao dia 1
  P.plans[id]={dia:0,chIndex:0};delete P.j.start[id];delete P.j.red[id];
  if(id==="misto")delete P.j.mistoFim;
  saveState();render();scrollTo(0,0);
});
})();

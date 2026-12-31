// Letra grande no app inteiro: Normal, Grande ou Bem grande. Fica na janela "Visual do app". O texto da Bíblia cresce junto, e o A+ da leitura continua servindo para ajustar só ele.
(function(){
var TAM=[["1","Normal"],["1.15","Grande"],["1.3","Bem grande"]];
var st=document.createElement("style");
st.textContent='body{zoom:var(--z,1)}.modal-sheet{max-height:calc(86vh / var(--z,1))}.modal-sheet.inst{max-height:calc((100dvh - 48px) / var(--z,1))}#cv{max-height:calc(100dvh / var(--z,1) - 24px)}#cv img{max-height:calc(100dvh / var(--z,1) - 250px)}:root.letra-maior #jogo header{gap:4px;padding-left:8px;padding-right:8px}:root.letra-maior #jogo header>button{padding:0 5px}:root.letra-maior #jogo header .esc{gap:3px}:root.letra-maior #jogo header .esc button{min-width:0;padding:3px 4px}:root.letra-maior :is(.btn-row,.quadro-inst>div){flex-wrap:wrap!important}.nav-bottom{grid-template-columns:repeat(4,minmax(0,1fr))}.nav-bottom button span{width:100%;max-width:56px}.card [style*="repeat(3,1fr)"]>*{min-width:0;overflow-wrap:anywhere}.letras{display:grid;gap:10px;margin:12px 0 18px}.letras .btn{justify-content:space-between;min-height:56px;text-align:left}';
document.head.appendChild(st);
function atual(){var l=P.j&&String(P.j.letra);return TAM.some(function(t){return t[0]===l;})?l:"1";}
function aplicar(){var r=document.documentElement;r.style.setProperty("--z",atual());r.classList.toggle("letra-maior",atual()!=="1");}
function quadro(){
  return '<h2 style="margin-top:4px">Tamanho das letras</h2><div class="letras">'+TAM.map(function(t){
    var on=atual()===t[0];
    return '<button class="btn'+(on?"":" soft")+'" data-letra="'+t[0]+'" aria-pressed="'+on+'"><span style="font-size:'+17*t[0]/atual()+'px">'+t[1]+'</span>'+(on?"✓":"")+'</button>';}).join("")+'</div>';
}
var abrir=window.abrirTema;
window.abrirTema=function(){
  abrir.apply(this,arguments);
  var fim=modalEl.querySelector(".escolha");if(!fim)return;
  var d=document.createElement("div");d.className="quadro-letras";d.innerHTML=quadro();fim.after(d);
};
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-letra]");if(!b)return;
  P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""};
  P.j.letra=b.dataset.letra;saveState();aplicar();
  var q=modalEl.querySelector(".quadro-letras");
  if(q){q.innerHTML=quadro();q.querySelector('[data-letra="'+atual()+'"]').focus({preventScroll:true});}
});
document.addEventListener("progresso-mudou",aplicar);
aplicar();
})();

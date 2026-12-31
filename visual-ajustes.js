// Consertos pequenos do visual. Não muda a cara do app nem a ordem das coisas.
(function(){
var DIA=':root:not([data-theme="dark"])',NOITE=':root[data-theme="dark"]';
var st=document.createElement("style");
st.textContent=
// a imagem de compartilhar versículo pede Lora e Plus Jakarta Sans ao Google; sem internet, usa as letras que já vêm no app
'@font-face{font-family:Lora;src:url(./fonte-literata.woff2) format("woff2");font-weight:400 700}@font-face{font-family:"Plus Jakarta Sans";src:url(./fonte-nunito.woff2) format("woff2");font-weight:500 800}'+
// um laranja só: "Continuar leitura" e "Responder 3 perguntas" tinham tons diferentes. Ficou o mais escuro, que lê melhor (5,6 contra 4,7)
DIA+'{--acao:#B4430F;--sombra-acao:#842F08}'+
// o número do capítulo aparecia cortado ("Cap. 2")
'.lib-grid{grid-template-columns:1fr 122px 92px}@media(max-width:420px){.lib-grid{grid-template-columns:1fr 122px}}'+
// letras de 11 a 13 passam para 13 a 16
'.luz-mais button{font:700 16px/1.2 var(--font-sans)}'+
'.brand-txt small{font-size:13px}.hoje>small,.luz-topo small,.reader-toolbar small,#quem>small,#jd small{font-size:14px}'+
'.vnum{font-size:13px}.reader-box>.muted:last-child{font-size:14px!important;line-height:1.5}'+
'.plan-info b{font-size:17px}.plan-info small{font-size:15px}.tag{font-size:13px;padding:3px 8px}.plan-meta{gap:6px}.notice{font-size:15px}.hero p{font-size:16px}'+
'.card>label{font-size:16px!important}.section-title h2{font-size:20px}.item-card small{font-size:14px}.item-card p{font-size:16px!important}.item-card .back{font-size:15px!important;min-width:44px}.section-title+.muted{font-size:16px!important}'+
'.quadro{font-size:13px}.quadro b{font-size:14px}.trofeu small{font-size:14px}[data-pasta] .muted[style*="11px"]{font-size:13px!important}[data-pasta] [style*="12px;"]{font-size:13px!important}'+
'#jogo header .esc button{font-size:13px}#jogo header button{font-size:15px}.btn.sm{font-size:15px}.back{font-size:16px}'+
// caixas de escolher e escrever: com menos de 16 o iPhone aumenta a tela sozinho quando a pessoa toca
'select,input,textarea,.card input{font-size:16px;min-height:46px}'+
// respiro entre o título do quadro e o texto
'.card h3+p.muted,.card h3+.muted{margin-top:4px}.card>p.muted+.btn{margin-top:12px}'+
// "Médio" e "Difícil" trancados quase sumiam
'.btn:disabled{opacity:.62}'+
// à noite a pergunta abria um quadro branco no meio da tela escura
NOITE+' #jd{background:var(--card);color:var(--ink)}'+NOITE+' #jd button{background:var(--bg-soft);color:var(--ink);border-color:#5E8F8A}'+NOITE+' #jd .q button{background:none;border-color:var(--line)}'+NOITE+' #jd button.c{background:#1F7A45;border-color:#1F7A45;color:#fff}'+NOITE+' #jd button.x{background:#A83A2E;border-color:#A83A2E;color:#fff}'+
// tela larga: o desenho do topo terminava com quina viva
'@media(min-width:620px){.cena{border-radius:0 0 26px 26px}}'+
// telas de 320 a 360: "Voz normal" e "A+" caíam para a linha de baixo
'@media(max-width:360px){.ouvir .btn{min-width:0;padding-left:10px;padding-right:10px}.btn-row:has([data-b-nav]){flex-wrap:nowrap;gap:6px}.btn-row [data-b-nav]{flex:1;padding:8px 6px;white-space:nowrap}}';
document.head.appendChild(st);

// data do jeito brasileiro nas notas: 21/12/2026 em vez de 2026-12-21
var notas=renderJournalTab;
renderJournalTab=function(){
  notas.apply(this,arguments);
  var cx=document.getElementById("journal-input");if(cx)cx.setAttribute("aria-label","Nova reflexão do dia");
  appEl.querySelectorAll(".item-card small").forEach(function(s){s.textContent=s.textContent.replace(/^(\d{4})-(\d\d)-(\d\d)$/,"$3/$2/$1");});
};
// quem usa leitor de tela ouvia só "A mais"
function nomear(){
  appEl.querySelectorAll('[data-font]').forEach(function(b){b.setAttribute("aria-label",b.dataset.font>0?"Aumentar a letra":"Diminuir a letra");});
  appEl.querySelectorAll('[data-ver-cycle]').forEach(function(b){b.setAttribute("aria-label","Tradução "+P.version+". Toque para trocar.");});
}
// em celular pequeno o capítulo seguinte e o "Dia concluído" abriam rolados pela metade, com o título escondido
var ler=renderPlay,biblia=renderBibleTab,passo="";
renderPlay=function(){var r=ler.apply(this,arguments),k=S.L.join("|")+"#"+S.i;nomear();if(k!==passo){passo=k;scrollTo(0,0);}return r;};
renderBibleTab=function(){var r=biblia.apply(this,arguments);nomear();return r;};
// a janela "Visual do app" abria sem avisar o teclado: agora o botão escolhido recebe o foco e Esc fecha
var tema=window.abrirTema;
window.abrirTema=function(){tema.apply(this,arguments);var b=modalEl.querySelector('[data-tema][aria-pressed=true]');if(b)b.focus({preventScroll:true});};
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var b=modalEl.querySelector("button[data-close-modal]");if(b)b.click();});
var tudo=render;
render=function(){if(!S.playing)passo="";return tudo.apply(this,arguments);};
})();

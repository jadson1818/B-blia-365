// Ouvir a leitura de hoje inteira com um toque: no fim de cada capítulo marca como lido e segue para o próximo.
// Só na leitura do dia; na aba Bíblia a voz continua parando no fim do capítulo.
(function(){
if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
var st=document.createElement("style");
st.textContent='.ouvir .so-este{flex:1 0 100%;min-width:0;font-size:15px}.ouvir .so-este[hidden]{display:none}.ouvir p button{display:block;width:100%;margin-top:8px}';
document.head.appendChild(st);
var toque=0,espera=0,soEste=false;
window.addEventListener("click",function(e){if(e.isTrusted)toque=Date.now();},true);
function cancelar(){clearTimeout(espera);espera=0;}
function tocando(b){return b.querySelector(".tocar").textContent.indexOf("Pausar")>=0;}
function nome(c){return B[c[0]][0]+" "+c[1];}
// em alguns aparelhos a voz "termina" na hora, sem som e sem erro. Ninguém fala mais de 8 palavras por segundo:
// se o capítulo acabou antes disso, a voz não saiu, e ele não pode ser marcado como lido
function tempoMinimo(){
  var n=0;document.querySelectorAll("#daily-reader .verse").forEach(function(v){n+=v.textContent.trim().split(/\s+/).length;});
  return n/8*1000;
}

function seguir(){
  cancelar();
  var ultimo=S.i>=S.L.length-1,bt=document.querySelector("[data-next-ch]");
  if(!S.playing||S.fase!=="ler"||!bt)return;
  bt.click();
  if(ultimo){falarTexto(["Leitura do dia concluída. Muito bem!"]);return;}
  // espera o capítulo novo abrir e continua a voz
  var n=0,t=setInterval(function(){
    var b=document.querySelector(".ouvir .tocar");
    if(!S.playing||++n>50)return clearInterval(t);
    if(b&&document.querySelector("#daily-reader .verse")){clearInterval(t);b.click();}
  },100);
}
function acabou(barra){
  var p=barra.querySelector("p");
  if(soEste){soEste=false;p.hidden=false;p.textContent="Parou no fim do capítulo. Toque em “Marcar como lido” para guardar.";return;}
  var prox=S.L[S.i+1];
  p.hidden=false;
  p.innerHTML=esc("Fim de "+nome(S.L[S.i])+". "+(prox?"Já vem "+nome(prox)+".":"Era o último do dia."))+'<button type="button" class="btn soft">Parar aqui</button>';
  p.querySelector("button").onclick=function(){cancelar();p.textContent="";p.hidden=true;};
  espera=setTimeout(function(){if(barra.isConnected)seguir();},3000);
}
var abrir=renderChapterInto;
renderChapterInto=function(alvo){
  cancelar();
  var r=abrir.apply(this,arguments),caixa=document.getElementById(alvo),barra=caixa&&caixa.previousElementSibling;
  if(alvo!=="daily-reader"||!barra||!barra.classList.contains("ouvir"))return r;
  var so=document.createElement("button"),antes=false,desde=0,falou=0; // falou: tempo de voz neste capítulo, sem contar as pausas
  so.type="button";so.className="btn soft so-este";so.hidden=true;
  function pintar(){so.textContent=soEste?"Vai parar no fim deste capítulo ✓":"Parar no fim deste capítulo";so.setAttribute("aria-pressed",soEste);}
  so.onclick=function(){soEste=!soEste;pintar();};
  pintar();barra.insertBefore(so,barra.querySelector("p"));
  // a voz terminou sozinha: o botão deixa de ser "Pausar", volta para o começo, sem toque da pessoa e sem aviso de erro
  new MutationObserver(function(){
    var agora=tocando(barra),p=barra.querySelector("p"),fim=antes&&!agora&&/Ouvir/.test(barra.querySelector(".tocar").textContent)&&Date.now()-toque>300&&p.hidden;
    if(agora)cancelar();
    if(agora&&!antes)desde=Date.now();
    if(!agora&&antes)falou+=Date.now()-desde;
    antes=agora;so.hidden=!agora||S.i>=S.L.length-1;pintar();
    if(!fim)return;
    var saiu=falou>=tempoMinimo();falou=0;
    if(!barra.isConnected||!S.playing||S.fase!=="ler")return;
    if(saiu)return acabou(barra);
    soEste=false;p.hidden=false;p.textContent="A voz não saiu neste aparelho. Este capítulo não foi marcado como lido.";
  }).observe(barra.querySelector(".tocar"),{childList:true,characterData:true,subtree:true});
  return r;
};
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);cancelar();soEste=false;
  var o=appEl.querySelector("[data-ouvir-hoje]");if(!o)return;
  // com o dia já concluído, o botão abre a leitura seguinte: o nome dele precisa dizer isso
  var pr=getPlanProgress(P.activePlan),feito=P.ult===todayStr(0)&&pr.dia>0&&!pr.chIndex&&(!window.leuHoje||leuHoje(P.activePlan));
  o.textContent=feito?"🔊 Ouvir o próximo dia":"🔊 Ouvir a leitura de hoje";
};
})();

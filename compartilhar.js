// Compartilhar versículo como imagem: segurar o dedo no versículo, ou botão na lista de destacados.
(function(){
// desenho de fundo de cada livro, na ordem de B
var FUNDO=("genesis exodo levitico numeros deuteronomio josue juizes-rute juizes-rute 1samuel 2samuel 1reis 2reis 1cronicas 2cronicas "+
"esdras-neemias-ester esdras-neemias-ester esdras-neemias-ester jo salmos proverbios eclesiastes-cantares eclesiastes-cantares isaias jeremias "+
"lamentacoes-daniel ezequiel lamentacoes-daniel profetas1 profetas1 profetas1 profetas1 profetas1 profetas2 profetas2 profetas2 profetas2 profetas2 profetas2 profetas2 "+
"mateus marcos lucas joao atos romanos corintios corintios cartas1 cartas1 cartas1 cartas1 cartas2 cartas2 cartas2 cartas2 cartas2 cartas2 "+
"cartas3 cartas3 cartas3 cartas3 cartas3 cartas3 cartas3 cartas3 apocalipse").split(" ");
window.fundoLivro=fundo;
function fundo(ref){
  var m=ref.match(/^(.*) (\d+):\d+$/),cap=+m[2],i=B.findIndex(function(l){return l[0]===m[1];}),f=FUNDO[i]||"genesis";
  if(f==="salmos")f=cap<=50?"salmos1":cap<=100?"salmos2":"salmos3";
  if(f==="isaias"&&cap>=35)f="isaias-mapa2";
  return f;
}
var st=document.createElement("style");
st.textContent='@media(pointer:coarse){.verse{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}}.verse.cv-alvo{outline:2px solid var(--gold)}#cv-aviso{position:fixed;left:50%;transform:translateX(-50%);z-index:45;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100vw - 24px);padding:8px 8px 8px 16px;border-radius:16px;background:#1F4D36;color:#fff;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(10,15,30,.35)}'+
'#cv-aviso button{min-height:44px;padding:8px 14px;border:0;border-radius:12px;background:#E9A52F;color:#1F2937;font:700 14px var(--font-sans);cursor:pointer}'+
'#cv{width:min(420px,calc(100vw - 24px));max-height:calc(100dvh - 24px);margin:auto;padding:16px;border:0;border-radius:22px;background:var(--card);color:var(--ink);text-align:center}'+
'#cv::backdrop{background:rgba(15,23,42,.6)}#cv p{margin:0 0 12px;font-size:14px}#cv .btn{width:100%;margin:0}'+
'#cv .cv-foto{display:grid;place-items:center;width:min(100%,max(150px,calc((100dvh / var(--z,1) - 318px) * .8)));aspect-ratio:4/5;margin:0 auto;border-radius:14px;overflow:hidden;background:var(--bg-soft)}#cv .cv-foto>*{grid-area:1/1}#cv .cv-foto img{display:block;width:100%;height:100%;max-height:none;margin:0;border-radius:0}#cv .cv-foto p{margin:0;padding:12px}#cv .cv-espera img{opacity:.45}'+
'#cv .cv-nome{margin:8px 0 2px;font:700 16px/1.3 var(--font-sans)}'+
'#cv .cv-tira{display:flex;gap:10px;overflow-x:auto;padding:6px 5px 8px;margin:0 -5px 8px;scrollbar-width:thin;overscroll-behavior-x:contain}#cv .cv-tira button{flex:0 0 56px;height:70px;padding:0;border:0;border-radius:10px;background:var(--bg-soft);overflow:hidden;cursor:pointer}#cv .cv-tira canvas{display:block;width:100%;height:100%}#cv .cv-tira [aria-pressed=true]{outline:3px solid var(--acao,var(--gold));outline-offset:2px}'+
'#cv .cv-acoes{display:grid;grid-template-columns:1fr 1fr;gap:10px}#cv .cv-acoes>p,#cv .cv-acoes>[data-cv-enviar]{grid-column:1/-1}#cv .cv-acoes>p{margin:0}#cv .cv-acoes .btn{padding-left:8px;padding-right:8px}';
document.head.appendChild(st);

var aviso=null,url="",vez=0;
function fecharAviso(){if(aviso){aviso.remove();aviso=null;}document.querySelectorAll(".cv-alvo").forEach(function(n){n.classList.remove("cv-alvo");});}
function mostrarAviso(v){
  fecharAviso();
  aviso=document.createElement("div");aviso.id="cv-aviso";aviso.setAttribute("role","status");
  aviso.innerHTML='<span>'+esc(v.ref)+'</span><button type="button">Compartilhar imagem</button>';
  aviso.querySelector("button").onclick=function(e){e.stopPropagation();fecharAviso();previa(v);};
  // fica acima da barra de baixo, seja ela o menu ou o botão da leitura
  var sobe=0;document.querySelectorAll("#bar *,nav,nav *").forEach(function(n){var r=n.getBoundingClientRect();if(getComputedStyle(n).position==="fixed"&&r.height)sobe=Math.max(sobe,innerHeight-r.top);});
  aviso.style.bottom=(sobe+12)+"px";document.body.appendChild(aviso);
}
// a última imagem escolhida fica guardada só neste aparelho, fora do progresso
function escolhida(){var e="";try{e=localStorage.getItem("luzImagem");}catch(x){}return ImagemVersiculo.lista.some(function(l){return l[0]===e;})?e:"mapa";}
function previa(v){
  var d=document.getElementById("cv"),n=++vez;
  if(!d){d=document.createElement("dialog");d.id="cv";d.setAttribute("aria-label","Compartilhar versículo");document.body.appendChild(d);d.addEventListener("click",function(e){if(e.target===d||e.target.closest("[data-cv-fechar]"))d.close();});d.addEventListener("close",function(){if(d.open)return;vez++;if(url)URL.revokeObjectURL(url);url="";d.innerHTML="";});}
  var arq="versiculo-"+v.ref.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".jpg",file=null,pedido=0;
  var pode=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[new File(["."],arq,{type:"image/jpeg"})]}));
  d.innerHTML='<div class="cv-foto"><img alt="" hidden><p role="status"></p></div><div class="cv-nome"></div>'+
    '<div class="cv-tira" role="group" aria-label="Escolha a imagem">'+ImagemVersiculo.lista.map(function(l){return '<button type="button" data-cv-img="'+l[0]+'" aria-label="'+l[1]+'" aria-pressed="false"></button>';}).join("")+'</div>'+
    '<div class="cv-acoes">'+(pode?'<button type="button" class="btn" data-cv-enviar>Compartilhar</button>':'<p>Este navegador não envia imagens direto. Baixe e mande pelo aplicativo que quiser.</p>')+
    '<button type="button" class="btn'+(pode?' soft':'')+'" data-cv-baixar>Baixar imagem</button><button type="button" class="btn soft" data-cv-fechar>Fechar</button></div>';
  var foto=d.querySelector(".cv-foto"),im=foto.querySelector("img"),diz=foto.querySelector("p"),tira=d.querySelector(".cv-tira"),env=d.querySelector("[data-cv-enviar]"),bai=d.querySelector("[data-cv-baixar]");
  function botao(nome){return tira.querySelector('[data-cv-img="'+nome+'"]');}
  async function mostrar(nome){
    var p=++pedido,bl,c;
    tira.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.cvImg===nome);});
    d.querySelector(".cv-nome").textContent=botao(nome).getAttribute("aria-label");
    file=null;bai.disabled=true;if(env)env.disabled=true;foto.classList.add("cv-espera");diz.textContent=im.hidden?"Criando a imagem...":"";
    try{
      c=await ImagemVersiculo.desenhar(v,nome,1080);
      bl=await new Promise(function(ok,erro){c.toBlob(function(b){b?ok(b):erro();},"image/jpeg",.92);});
      c.width=0; // solta a memória: o iPhone tem pouca para isso
    }catch(e){if(n===vez&&p===pedido){im.hidden=true;diz.textContent="Não foi possível criar esta imagem. Verifique a internet ou escolha outra.";}return;}
    if(n!==vez||p!==pedido)return;
    file=new File([bl],arq,{type:"image/jpeg"});
    if(url)URL.revokeObjectURL(url);
    url=URL.createObjectURL(bl);im.src=url;im.alt=v.text+" "+v.ref;im.hidden=false;
    diz.textContent="";foto.classList.remove("cv-espera");bai.disabled=false;if(env)env.disabled=false;
  }
  // as miniaturas aparecem uma por vez, para a tela não travar em celular simples
  async function miniaturas(){
    for(var l of ImagemVersiculo.lista){
      await new Promise(function(r){setTimeout(r,20);});
      if(n!==vez)return;
      try{var c=await ImagemVersiculo.desenhar(v,l[0],168);if(n!==vez)return;botao(l[0]).replaceChildren(c);}catch(e){if(n===vez)botao(l[0]).textContent=l[1].split(" ")[0];}
    }
  }
  tira.onclick=function(e){
    var b=e.target.closest("[data-cv-img]");if(!b)return;
    try{localStorage.setItem("luzImagem",b.dataset.cvImg);}catch(x){}
    mostrar(b.dataset.cvImg);
  };
  if(env)env.onclick=function(){if(file)navigator.share({files:[file]}).catch(function(e){if(e.name!=="AbortError")alert("Não foi possível compartilhar. Use Baixar imagem.");});};
  bai.onclick=function(){if(!file)return;var a=document.createElement("a");a.href=url;a.download=arq;a.click();};
  d.showModal();
  var nome=escolhida(),b=botao(nome);tira.scrollLeft=b.offsetLeft-tira.offsetLeft-(tira.clientWidth-b.offsetWidth)/2;
  mostrar(nome).then(miniaturas);
}
// segurar meio segundo abre o botão; o toque rápido continua só destacando
var relogio=0,px=0,py=0,segurou=false;
function soltar(){clearTimeout(relogio);relogio=0;}
window.addEventListener("pointerdown",function(e){
  soltar();segurou=false;
  var el=e.target.closest&&e.target.closest(".verse");
  if(!el||!e.isPrimary||e.button)return;
  px=e.clientX;py=e.clientY;
  relogio=setTimeout(function(){
    relogio=0;if(!el.isConnected)return;
    segurou=true;var s=el.dataset;
    mostrarAviso({ref:s.favBook+" "+s.favCh+":"+s.favV,version:s.favVer,text:el.textContent.slice(el.querySelector(".vnum").textContent.length).trim()});
    el.classList.add("cv-alvo");
    if(navigator.vibrate)navigator.vibrate(20);
  },500);
},true);
window.addEventListener("pointermove",function(e){if(relogio&&Math.hypot(e.clientX-px,e.clientY-py)>10)soltar();},true);
["pointerup","pointercancel","scroll"].forEach(function(n){window.addEventListener(n,soltar,true);});
window.addEventListener("contextmenu",function(e){if((relogio||segurou)&&e.target.closest&&e.target.closest(".verse")&&matchMedia("(pointer:coarse)").matches)e.preventDefault();},true);
window.addEventListener("click",function(e){
  // o clique que vem ao soltar o dedo não pode destacar o versículo
  if(segurou){segurou=false;if(e.target.closest&&e.target.closest(".verse")){e.stopImmediatePropagation();e.preventDefault();}}
},true);
window.addEventListener("click",function(e){
  var t=e.target,bt=t.closest&&t.closest("[data-share-fav]");
  if(bt){var f=P.favorites[+bt.dataset.shareFav];if(f)previa(f);return;}
  if(aviso&&!segurou&&!aviso.contains(t))fecharAviso();
});
})();
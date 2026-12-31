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
'#cv::backdrop{background:rgba(15,23,42,.6)}#cv img{display:block;width:auto;max-width:100%;max-height:calc(100dvh - 250px);margin:0 auto 12px;border-radius:14px}#cv p{margin:0 0 12px;font-size:14px}#cv .btn{width:100%;margin-top:8px}';
document.head.appendChild(st);

function abrir(src){return new Promise(function(ok,erro){var i=new Image();i.onload=function(){ok(i);};i.onerror=erro;i.src=src;});}
function linhas(x,texto,larg){
  var r=[],l="";
  texto.split(/\s+/).forEach(function(p){var n=l?l+" "+p:p;if(l&&x.measureText(n).width>larg){r.push(l);l=p;}else l=n;});
  r.push(l);return r;
}
function quadro(x,a,b,w,h,r){
  x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();
}
async function imagem(v){
  var SERIF="Lora, Georgia, serif",SANS='"Plus Jakarta Sans", sans-serif',nome=fundo(v.ref);
  var espera=new Promise(function(r){setTimeout(r,3000);});
  var letras=Promise.all(["600 60px Lora",'700 42px "Plus Jakarta Sans"','600 28px "Plus Jakarta Sans"'].map(function(f){return document.fonts.load(f,"ãÊç");})).catch(function(){});
  var mapa=await abrir("./img/"+nome+".webp");
  await Promise.race([letras,espera]);
  var W=1080,H=1350,M=54,E=64,larg=W-2*M-2*E,c=document.createElement("canvas"),x=c.getContext("2d");c.width=W;c.height=H;
  x.drawImage(mapa,0,nome==="salmos1"?570:0,W,H,0,0,W,H);
  var t=66,alt,ls;
  for(;;t-=2){x.font="600 "+t+"px "+SERIF;alt=Math.round(t*1.32);ls=linhas(x,v.text,larg);if(ls.length*alt<=560||t<=24)break;}
  // deixa as linhas com larguras parecidas, sem uma palavra sozinha no fim
  for(var a=larg/2,b=larg,m;b-a>4;){m=(a+b)/2;if(linhas(x,v.text,m).length<=ls.length)b=m;else a=m;}
  ls=linhas(x,v.text,b);
  var h=E+ls.length*alt+214,y=H-M-h,w=W-2*M;
  x.save();x.shadowColor="rgba(40,30,10,.35)";x.shadowBlur=40;x.shadowOffsetY=12;x.fillStyle="#FBF7EC";quadro(x,M,y,w,h,36);x.fill();x.restore();
  x.strokeStyle="#C58B1E";x.lineWidth=3;quadro(x,M+16,y+16,w-32,h-32,24);x.stroke();
  x.textAlign="center";x.fillStyle="#1F2937";x.font="600 "+t+"px "+SERIF;
  ls.forEach(function(l,i){x.fillText(l,W/2,y+E+i*alt+t*.95);});
  y+=E+ls.length*alt+78;
  x.fillStyle="#1F4D36";x.font="700 42px "+SANS;x.fillText(v.ref+" · "+v.version,W/2,y);
  x.fillStyle="#8A6114";x.font="600 28px "+SANS;x.fillText("Luz Diária · Bíblia em 1 Ano",W/2,y+62);
  return new Promise(function(ok,erro){c.toBlob(function(bl){bl?ok(bl):erro();},"image/jpeg",.92);});
}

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
async function previa(v){
  var d=document.getElementById("cv"),n=++vez;
  if(!d){d=document.createElement("dialog");d.id="cv";document.body.appendChild(d);d.addEventListener("click",function(e){if(e.target===d||e.target.closest("[data-cv-fechar]"))d.close();});d.addEventListener("close",function(){if(d.open)return;vez++;if(url)URL.revokeObjectURL(url);url="";});}
  var fechar='<button type="button" class="btn soft" data-cv-fechar>Fechar</button>';
  d.innerHTML='<p>Criando a imagem...</p>'+fechar;d.showModal();
  var bl;
  try{bl=await imagem(v);}catch(e){if(n===vez)d.innerHTML='<p>Não foi possível criar a imagem. Verifique a internet e tente de novo.</p>'+fechar;return;}
  if(n!==vez)return;
  var arq="versiculo-"+v.ref.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".jpg";
  var file=new File([bl],arq,{type:"image/jpeg"}),pode=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}));
  url=URL.createObjectURL(bl);
  d.innerHTML='<img alt="">'+(pode?'<button type="button" class="btn" data-cv-enviar>Compartilhar</button>':'<p>Este navegador não envia imagens direto. Baixe e mande pelo aplicativo que quiser.</p>')+
    '<button type="button" class="btn'+(pode?' soft':'')+'" data-cv-baixar>Baixar imagem</button>'+fechar;
  var im=d.querySelector("img");im.src=url;im.alt=v.text+" "+v.ref;
  if(pode)d.querySelector("[data-cv-enviar]").onclick=function(){navigator.share({files:[file]}).catch(function(e){if(e.name!=="AbortError")alert("Não foi possível compartilhar. Use Baixar imagem.");});};
  d.querySelector("[data-cv-baixar]").onclick=function(){var a=document.createElement("a");a.href=url;a.download=arq;a.click();};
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
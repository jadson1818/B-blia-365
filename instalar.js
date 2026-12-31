// Convite para instalar: aparece sozinho na primeira visita e depois fica num quadro da tela inicial.
// O navegador só abre a instalação depois de um toque da pessoa; no iPhone só existe o passo a passo.
(function(){
var CHAVE="luzInstalar",ESPERA=[7,30]; // dias até convidar de novo; depois do terceiro convite não insiste mais
var ua=navigator.userAgent,teste="";
// na prévia do computador dá para ver cada caso: ?convite=android, iphone, whatsapp ou computador
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))teste=(location.search.match(/convite=(\w+)/)||[])[1]||"";
var ios=teste?teste==="iphone":/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
var android=teste?teste==="android"||teste==="whatsapp":/Android/.test(ua);
// dentro de outro aplicativo não dá para instalar
var dentro=teste?teste==="whatsapp":/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|; wv\)/.test(ua)||(ios&&!/Safari\//.test(ua));
var samsung=!teste&&/SamsungBrowser/.test(ua);

function ler(){try{return JSON.parse(localStorage.getItem(CHAVE))||{};}catch(e){return {};}}
function gravar(o){try{localStorage.setItem(CHAVE,JSON.stringify(o));}catch(e){}}
function pelaTela(){return !teste&&(navigator.standalone===true||matchMedia("(display-mode: standalone)").matches);}
function instalado(){return pelaTela()||(!teste&&!!ler().ok);}
function marcarInstalado(){var o=ler();o.ok=1;gravar(o);}
function pode(){return !instalado()&&(ios||android||!!window.luzConvite);}
if(pelaTela())marcarInstalado();
if(teste==="computador")window.luzConvite={prompt:function(){alert("Aqui o navegador abriria a instalação.");return Promise.resolve();},userChoice:Promise.resolve({outcome:"dismissed"})};

var st=document.createElement("style");
st.textContent='.inst{font-size:19px;line-height:1.4;max-height:calc(100dvh - 24px);overflow:auto}.inst h2{font-size:27px;margin:10px 0 8px;outline:none}.inst .logo{display:block;width:84px;height:84px;border-radius:20px;margin:0 auto}.inst .centro{text-align:center}.inst .btn{min-height:58px;font-size:20px;margin-top:14px}.inst .btn.soft{min-height:52px;font-size:18px}'+
'.inst ol{list-style:none;padding:0;margin:14px 0 0}.inst li{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}.inst li>b{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#1F4D36;color:#fff}.inst li>div{flex:1;min-width:0}'+
'.tecla{display:flex;align-items:center;gap:10px;width:max-content;max-width:100%;margin-top:8px;padding:8px 14px;border-radius:12px;background:#fff;color:#1b2b20;border:2px solid #C9D2CB;font-weight:700;font-size:17px}.tecla svg{flex:none;width:28px;height:28px;fill:none;stroke:#0A66D6;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.inst small{display:block;margin-top:6px;font-size:16px;color:var(--mute)}.inst .notice{margin-top:14px;font-size:17px}'+
'.quadro-inst{display:flex;align-items:center;gap:14px}.quadro-inst img{width:60px;height:60px;border-radius:15px;flex:none}.quadro-inst>div{flex:1;min-width:0}';
document.head.appendChild(st);

function tecla(d,t){return '<span class="tecla"><svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'+t+'</span>';}
var COMPARTILHAR='<path d="M12 15V3M8 7l4-4 4 4M8 10H5v11h14V10h-3"/>',MAIS='<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  PONTOS='<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="4"/>',DEITADOS='<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',LINHAS='<path d="M4 6h16M4 12h16M4 18h16"/>',
  BAIXAR='<path d="M12 3v11M8 10l4 4 4-4M5 19h14"/>',GLOBO='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>';
// cada passo: [texto, desenho, ajuda]
function passos(){
  if(dentro)return [["Toque nos três pontinhos, no canto da tela.",tecla(ios?DEITADOS:PONTOS,"Mais opções")],
    ["Toque em abrir no navegador.",tecla(GLOBO,ios?"Abrir no Safari":"Abrir no Chrome"),"Pode estar escrito “Abrir no navegador”."],
    ["O Luz Diária abre de novo, e aí aparece como instalar."]];
  if(ios)return [["Toque em Compartilhar.",tecla(COMPARTILHAR,"Compartilhar"),"Fica embaixo ou em cima da tela. Se não achar, toque antes nos três pontinhos."],
    ["Desça a lista e toque em Adicionar à Tela de Início.",tecla(MAIS,"Adicionar à Tela de Início")],
    ["Toque em Adicionar.",tecla('<path d="M5 13l4 4L19 7"/>',"Adicionar")]];
  if(samsung)return [["Toque nos três risquinhos, embaixo da tela.",tecla(LINHAS,"Menu")],["Toque em Adicionar página a.",tecla(MAIS,"Adicionar página a")],["Escolha Tela inicial e confirme.",tecla(BAIXAR,"Tela inicial")]];
  return [["Toque nos três pontinhos, no canto de cima.",tecla(PONTOS,"Mais opções")],
    ["Toque em Instalar app.",tecla(BAIXAR,"Instalar app"),"Pode estar escrito “Adicionar à tela inicial”. Se não achar, toque em “Abrir no Chrome” e tente de novo."],
    ["Confirme em Instalar.",tecla('<path d="M5 13l4 4L19 7"/>',"Instalar")]];
}
function temProgresso(){return !!(P.j&&P.j.lidos&&Object.keys(P.j.lidos).length)||P.journal.length>0||P.favorites.length>0;}
var fase="";
function abrir(f){
  fase=f;var ajuda=f==="passos",L=ajuda?passos():[],titulo,texto;
  if(!ajuda){titulo="Deixe o Luz Diária no seu "+(ios||android?"celular":"computador");texto="Ele fica junto dos outros aplicativos. É grátis, e depois é só tocar no desenho para abrir.";}
  else if(dentro){titulo="Primeiro, abra no navegador";texto=android?"Toque em Abrir no Chrome. Se não abrir, siga os passos.":"Por aqui não dá para instalar. É rapidinho:";}
  else{titulo="Faltam só "+L.length+" passos";texto="Faça um de cada vez, sem pressa.";}
  // no iPhone e dentro de outro aplicativo, o progresso marcado aqui não vai junto
  var aviso=ajuda&&(ios||dentro)&&temProgresso();
  modalEl.innerHTML='<div class="modal-backdrop"><div class="modal-sheet inst" role="dialog" aria-modal="true" aria-label="Instalar o Luz Diária">'+
    (ajuda?'':'<img class="logo" src="./logo-e-192.png" alt="">')+'<h2 tabindex="-1"'+(ajuda?'':' class="centro"')+'>'+titulo+'</h2><p'+(ajuda?'':' class="centro"')+'>'+texto+'</p>'+
    (aviso?'<div class="notice"><b>Você já tem leitura marcada aqui.</b><br>Ela não passa sozinha para o app instalado. Guarde uma cópia antes. Depois, no app novo, toque em Recuperar.<button class="btn soft" data-prog="guardar">Guardar cópia</button></div>':'')+
    (ajuda&&dentro&&android?'<button class="btn" data-inst="chrome">Abrir no Chrome</button>':'')+
    (ajuda?'<ol>'+L.map(function(p,i){return '<li><b>'+(i+1)+'</b><div>'+p[0]+(p[1]||"")+(p[2]?'<small>'+p[2]+'</small>':"")+'</div></li>';}).join("")+'</ol>':'')+
    (!ajuda?'<button class="btn" data-inst="ir">Instalar</button>':window.luzConvite?'<button class="btn" data-inst="ir">Instalar agora</button>':'')+
    (window.falarTexto?'<button class="btn soft" data-inst="ouvir">🔊 Ouvir</button>':'')+
    '<button class="btn soft" data-inst="nao">'+(ajuda?"Fechar":"Agora não")+'</button>'+
    (ajuda&&!dentro?'<button class="btn soft" data-inst="ja">Já instalei</button>':'')+'</div></div>';
  var h=modalEl.querySelector("h2");h.focus({preventScroll:true});
  abrir.fala=[titulo+".",texto].concat(L.map(function(p,i){return "Passo "+(i+1)+". "+p[0]+(p[2]?" "+p[2]:"");}),ajuda?[]:["Para instalar, toque no botão Instalar."]);
}
function aberto(){return !!modalEl.querySelector(".inst");}
function fechar(){if(window.calarTexto)calarTexto();if(aberto())modalEl.innerHTML="";fase="";}
function ir(){
  var c=window.luzConvite;
  if(!c)return abrir("passos");
  if(window.calarTexto)calarTexto();
  window.luzConvite=null; // cada convite do navegador só vale uma vez
  Promise.resolve(c.prompt()).then(function(){return c.userChoice;}).then(function(r){
    if(r&&r.outcome==="accepted")marcarInstalado();
    fechar();if(!S.playing&&S.tab==="home")render();
  }).catch(function(){abrir("passos");});
}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-inst]");if(!b)return;
  var a=b.dataset.inst;
  if(a==="abrir")abrir("convite");
  else if(a==="ir")ir();
  else if(a==="ouvir")falarTexto(abrir.fala);
  else if(a==="chrome")location.href="intent://"+location.host+location.pathname+"#Intent;scheme=https;package=com.android.chrome;end";
  else{if(a==="ja")marcarInstalado();fechar();if(a==="ja"&&S.tab==="home")render();}
});

// ---- convite que aparece sozinho
var convidou=false;
function convidar(){
  if(convidou||!pode()||S.playing||S.tab!=="home"||modalEl.innerHTML||document.hidden||document.querySelector("#jogo,#memoria,#quem,#sala,dialog[open]"))return;
  var o=ler(),n=o.n||0,h=todayStr(0);
  if(!teste){
    if(n>ESPERA.length||(o.d&&Math.round((Date.parse(h)-Date.parse(o.d))/864e5)<ESPERA[n-1]))return;
    gravar({n:n+1,d:h}); // conta ao mostrar: fechar de qualquer jeito já vale como "agora não"
  }
  convidou=true;abrir("convite");
}
setTimeout(convidar,1500);
// o navegador avisou que dá para instalar: só acontece quando o app ainda não está instalado
document.addEventListener("luz-convite",function(){
  var o=ler();if(o.ok&&!pelaTela()){delete o.ok;gravar(o);}
  if(aberto()){if(fase==="passos"&&!dentro)abrir("passos");}
  else{convidar();if(!aberto()&&S.tab==="home"&&!S.playing&&!modalEl.innerHTML&&!document.querySelector("#jogo,#memoria,#quem,#sala"))quadro();}
});
window.addEventListener("appinstalled",function(){
  marcarInstalado();window.luzConvite=null;fechar();
  var q=document.querySelector(".quadro-inst");if(q)q.remove();
  if(S.playing||modalEl.innerHTML)return;
  modalEl.innerHTML='<div class="modal-backdrop"><div class="modal-sheet inst centro" role="dialog" aria-label="App instalado"><img class="logo" src="./logo-e-192.png" alt=""><h2>Pronto, instalado!</h2><p>Procure este desenho junto dos seus aplicativos. Da próxima vez, abra por ele.</p><button class="btn" data-inst="nao">Entendi</button></div></div>';
});

// ---- quadro da tela inicial, para instalar depois
function quadro(){
  var velho=appEl.querySelector(".quadro-inst");if(velho)velho.remove();
  if(!pode())return;
  var d=document.createElement("div"),luz=appEl.querySelector(".luz");
  d.className="card quadro-inst";
  d.innerHTML='<img src="./logo-e-192.png" alt=""><div><h3>Instalar o app</h3><button class="btn" style="margin-top:8px" data-inst="abrir">Instalar</button></div>';
  if(luz)luz.after(d);else{d.style.marginTop="16px";appEl.append(d);}
}
var casa=renderHome;
renderHome=function(){casa.apply(this,arguments);quadro();};
})();

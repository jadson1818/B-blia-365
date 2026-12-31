// "Apagar meu progresso", no fim da tela de Planos: pergunta se a pessoa tem certeza e só então começa tudo do zero.
// Ficam as notas, os versículos destacados e os ajustes. Dá para desfazer enquanto não houver progresso novo.
(function(){
var ANTES="luzApagado"; // o progresso de antes de apagar
function guardado(){try{return localStorage.getItem(ANTES);}catch(e){return null;}}
function esquecer(){try{localStorage.removeItem(ANTES);}catch(e){}}
function jogos(p){return Object.keys(p.j||{}).map(function(k){return p.j[k];}).filter(function(g){return g&&Array.isArray(g.E);});}
function capitulos(p){return Object.keys((p.j&&p.j.lidos)||{}).length;}
function estrelas(p){return jogos(p).reduce(function(s,g){return s+g.E.reduce(function(a,b){return a+b;},0)+(g.ganhas||0)+(g.m&&g.m.ok||0);},0);}
function tem(p){
  var d=p.j&&p.j.diario;
  return p.xp>0||capitulos(p)>0||jogos(p).some(function(g){return g.E.length||g.m;})||!!(d&&Object.keys(d.dias||{}).length)||
    Object.keys(p.plans).some(function(k){return p.plans[k].dia>0||p.plans[k].chIndex>0;});
}
function zerado(){
  var j=P.j||{},n={lidos:{},start:{},red:{},grupo:j.grupo||[],nome:j.nome||""};
  ["letra","igreja","ondeBiblia"].forEach(function(k){if(k in j)n[k]=j[k];});
  if(j.jogo&&j.jogo.menina)n.jogo={E:[],ganhas:0,fim:false,menina:j.jogo.menina};
  return Object.assign({},P,{activePlan:null,xp:0,seq:0,ult:"",plans:{},j:n});
}
function conta(n,um,muitos){return n+" "+(n===1?um:muitos);}
function perguntar(){
  modalEl.innerHTML='<div class="modal-backdrop"><div class="modal-sheet" role="dialog" aria-label="Apagar meu progresso"><h2>Tem certeza que quer apagar?</h2>'+
    '<p style="margin-top:12px">O app volta para o começo, como no primeiro dia.</p>'+
    '<p style="margin-top:12px"><b>Vai ser apagado</b><br>A leitura de todos os planos ('+conta(capitulos(P),"capítulo lido","capítulos lidos")+'), os mapas ('+conta(estrelas(P),"estrela","estrelas")+'), os troféus, as medalhas e os dias seguidos.</p>'+
    '<p style="margin:12px 0"><b>Continua guardado</b><br>'+conta(P.journal.length,"nota","notas")+' do Diário, '+conta(P.favorites.length,"versículo destacado","versículos destacados")+' e os ajustes do app.</p>'+
    '<div class="notice">Se mudar de ideia, dá para desfazer aqui em Planos, antes de ler o primeiro capítulo ou jogar.</div>'+
    '<button class="btn bad" style="margin-top:14px;background:#A8323F" data-apagar="sim">Sim, apagar tudo</button><button class="btn soft" style="margin-top:10px" data-close-modal="1">Não, quero manter</button></div></div>';
}
function apagar(){
  var novo=JSON.stringify(zerado());
  try{localStorage.setItem(ANTES,JSON.stringify(P));}
  catch(e){esquecer();if(!confirm("O celular está sem espaço, então não vai dar para desfazer. Apagar mesmo assim?"))return;}
  try{localStorage.setItem(STATE_KEY,novo);}catch(e){esquecer();alert("Não foi possível apagar. Seu progresso continua como estava.");return;}
  location.reload();
}
function desfazer(){
  var a;try{a=JSON.parse(guardado());}catch(e){}
  if(!a)return;
  // o que a pessoa escreveu ou ajustou depois de apagar continua valendo
  ["favorites","journal","version","tema","theme","readerSize"].forEach(function(k){a[k]=P[k];});
  if(P.j&&P.j.letra){a.j=a.j||{lidos:{},start:{},red:{},grupo:[],nome:""};a.j.letra=P.j.letra;}
  try{localStorage.setItem(STATE_KEY,JSON.stringify(a));}catch(e){alert("Não foi possível desfazer agora. Libere espaço no celular e tente de novo.");return;}
  esquecer();location.reload();
}
var planos=renderPlanSelector;
renderPlanSelector=function(){
  planos.apply(this,arguments);
  if(tem(P)){
    esquecer(); // já começou de novo: não dá mais para voltar
    appEl.insertAdjacentHTML("beforeend",'<div class="card" style="margin-top:16px"><h3>Começar do zero</h3><p class="muted" style="margin:6px 0 12px">Apaga a leitura de todos os planos, as estrelas e os troféus. Suas notas e seus versículos destacados ficam.</p><button class="btn soft" data-apagar="perguntar">🗑️ Apagar meu progresso</button></div>');
  }else if(guardado()){
    appEl.querySelector(".hero").insertAdjacentHTML("beforebegin",'<div class="notice sage" style="margin-bottom:16px" role="status"><b>Seu progresso foi apagado.</b> Escolha um plano para começar de novo.<button class="btn soft" style="margin-top:12px;background:var(--card);color:var(--ink)" data-apagar="desfazer">Desfazer e trazer de volta</button></div>');
  }
};
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-apagar]");if(!b)return;
  var a=b.dataset.apagar;
  if(a==="perguntar")perguntar();else if(a==="sim")apagar();else if(a==="desfazer")desfazer();
});
if(tem(P))esquecer();
})();

// Procurar na Bíblia: por palavra ("pastor") ou por versículo ("João 3:16", "sl 23"). Tudo no aparelho, sem internet.
// A aba Bíblia também passa a abrir no último capítulo lido nela, e não sempre em Gênesis 1.
(function(){
var SIG="gn ex lv nm dt js jz rt 1sm 2sm 1rs 2rs 1cr 2cr ed ne et jó sl pv ec ct is jr lm ez dn os jl am ob jn mq na hc sf ag zc ml mt mc lc jo at rm 1co 2co gl ef fp cl 1ts 2ts 1tm 2tm tt fm hb tg 1pe 2pe 1jo 2jo 3jo jd ap".split(" ");
var PAGINA=30,busca="",achados=null,quantos=0,vez=0;
var st=document.createElement("style");
st.textContent='.achar{display:flex;gap:8px;margin-bottom:12px}.achar input{flex:1;min-width:0;min-height:52px;font-size:17px}.achar .btn{width:auto;flex:none}#achados{margin-bottom:14px}#achados:empty{display:none}#achados>p{margin:4px 0 10px;font-weight:700}.achado{display:block;width:100%;padding:12px 14px;margin-bottom:8px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);text-align:left;font-size:17px;line-height:1.45}.achado b{display:block;margin-bottom:3px;color:var(--gold)}.achado mark{background:var(--gold-soft);color:inherit;font-weight:800;border-radius:4px;padding:0 2px}';
document.head.appendChild(st);

function lim(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
// "joão 3 16" -> ["João",3,16]; "sl 23" -> ["Salmos",23,0]; "pastor" -> null
function acharRef(q){
  var m=q.trim().toLowerCase().match(/^([1-3]?)\s*([a-zà-ú][a-zà-ú ]*?)\.?\s*(\d{1,3})(?:\s*[:., ]\s*(\d{1,3}))?(?:\s*-\s*\d{1,3})?$/);
  if(!m)return null;
  var cru=m[1]+m[2].replace(/ /g,""),n=lim(cru),i=SIG.indexOf(cru);
  function nome(b){return lim(b[0]).replace(/ /g,"");}
  if(i<0)i=B.findIndex(function(b){return nome(b)===n;});
  if(i<0&&n.length>=3)i=B.findIndex(function(b){return nome(b).startsWith(n);});
  if(i<0)i=SIG.findIndex(function(s){return lim(s)===n;});
  if(i<0)return null;
  var c=+m[3];
  if(B[i][1]===1&&!m[4]&&c>1)return [B[i][0],1,c]; // Judas, Filemom...: com um capítulo só, "judas 5" é o versículo 5
  return c>=1&&c<=B[i][1]?[B[i][0],c,m[4]?+m[4]:0]:null;
}
// lista pronta: [livro, capítulo, versículo, texto sem acento, texto]; null = a Bíblia ainda está baixando
var ind={};
function indice(ver){
  if(ind[ver])return ind[ver];
  ind={}; // guarda só uma tradução por vez, para não pesar em celular simples
  return ind[ver]=Promise.resolve(window.bibliaPronta&&bibliaPronta[ver]).then(openOfflineDB).then(function(db){
    return new Promise(function(ok,er){
      var r=db.transaction("chapters").objectStore("chapters").index("version").getAll(ver);
      r.onsuccess=function(){ok(r.result);};r.onerror=function(){er(r.error);};
    });
  }).then(function(caps){
    if(caps.length<1189){delete ind[ver];return null;}
    caps.sort(function(a,b){return BOOK_IDX[a.book]-BOOK_IDX[b.book]||a.chapter-b.chapter;});
    var l=[];
    caps.forEach(function(c){Object.keys(c.verses).map(Number).sort(function(a,b){return a-b;}).forEach(function(v){var t=c.verses[v];l.push([c.book,c.chapter,v,lim(t),t]);});});
    return l;
  }).catch(function(){delete ind[ver];return null;});
}
function palavras(q){return lim(q).split(/[^a-z0-9]+/).filter(Boolean);}
function procurar(l,q){
  var ps=palavras(q).map(function(p){return new RegExp("(^|[^a-z0-9])"+p);});
  return ps.length?l.filter(function(x){return ps.every(function(r){return r.test(x[3]);});}):[];
}
// devolve HTML seguro, com a palavra achada em destaque
function marcar(t,q){
  var ps=palavras(q);
  return t.split(/([A-Za-zÀ-ÿ0-9]+)/).map(function(p,i){return i%2&&ps.some(function(x){return lim(p).startsWith(x);})?"<mark>"+esc(p)+"</mark>":esc(p);}).join("");
}
window.irParaVersiculo=window.irParaVersiculo||function(livro,cap,vers){
  S.playing=false;S.choosePlan=false;S.tab="bible";S.bibleBook=livro;S.bibleChapter=cap;barEl.innerHTML="";renderBibleTab();scrollTo(0,0);
  if(!vers)return;
  var n=0,r=setInterval(function(){
    var el=document.querySelector('#full-reader .verse[data-fav-v="'+vers+'"]');
    if(el){clearInterval(r);el.scrollIntoView({block:"center"});el.classList.add("cv-alvo");}
    else if(++n>80||S.tab!=="bible")clearInterval(r);
  },100);
};
function caixa(){return document.getElementById("achados");}
function mostrar(){
  var c=caixa();if(!c)return;
  if(!achados){c.innerHTML="";return;}
  var total=achados.length;
  c.innerHTML='<p role="status">'+(total?total+(total===1?" versículo":" versículos"):"Não achei. Tente uma palavra só, ou escreva de outro jeito.")+'</p>'+
    achados.slice(0,quantos).map(function(x,i){return '<button class="achado" data-achado="'+i+'"><b>'+esc(x[0])+" "+x[1]+":"+x[2]+'</b>'+marcar(x[4],busca)+'</button>';}).join("")+
    (total>quantos?'<button class="btn soft" data-achar="mais">Mostrar mais</button>':"")+
    '<button class="btn soft" style="margin-top:10px" data-achar="limpar">Fechar a busca</button>';
}
function recado(t){var c=caixa();if(c)c.innerHTML='<p role="status">'+t+'</p>';}
function comecar(q){
  busca=q.trim();achados=null;quantos=PAGINA;
  var r=acharRef(busca),n=++vez;
  if(r)return irParaVersiculo(r[0],r[1],r[2]);
  if(palavras(busca).join("").length<3)return recado("Escreva pelo menos 3 letras, ou um versículo, como João 3:16.");
  recado("Procurando...");
  indice(P.version).then(function(l){
    if(n!==vez)return;
    if(!l)return recado("Ainda estamos guardando a Bíblia no aparelho. Tente daqui a pouco.");
    achados=procurar(l,busca);mostrar();
  });
}
var tela=renderBibleTab;
renderBibleTab=function(){
  tela.apply(this,arguments);
  var topo=appEl.querySelector(".section-title"),d=document.createElement("div");if(!topo)return;
  d.innerHTML='<form class="achar" role="search"><input id="achar-q" type="search" enterkeyhint="search" autocomplete="off" aria-label="Procurar na Bíblia" placeholder="Palavra ou versículo"><button class="btn" type="submit">Procurar</button></form>'+(achados&&achados.length?'<button class="btn soft" style="margin-bottom:12px" data-achar="voltar">‹ Voltar aos '+achados.length+' resultados</button>':'')+'<div id="achados"></div>';
  topo.after(d);
  if(achados)d.querySelector("input").value=busca;
  // guarda onde a pessoa parou na aba Bíblia
  var j=P.j,o=[S.bibleBook,S.bibleChapter];
  if(j&&String(j.ondeBiblia)!==String(o)){j.ondeBiblia=o;saveState();}
};
document.addEventListener("submit",function(e){
  if(!e.target.classList.contains("achar"))return;
  e.preventDefault();var i=e.target.querySelector("input"),v=e.target.parentNode.querySelector("[data-achar=voltar]");i.blur();if(v)v.remove();comecar(i.value);
});
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  var a=e.target.closest("[data-achado]"),b=e.target.closest("[data-achar]");
  if(a){var x=achados[+a.dataset.achado];return irParaVersiculo(x[0],x[1],x[2]);}
  if(!b)return;
  if(b.dataset.achar==="mais"){quantos+=PAGINA;mostrar();}
  else if(b.dataset.achar==="limpar"){achados=null;busca="";renderBibleTab();scrollTo(0,0);}
  else{b.remove();mostrar();}
});
var o=P.j&&P.j.ondeBiblia;
if(Array.isArray(o)&&BOOK_IDX[o[0]]!==undefined&&o[1]>=1&&o[1]<=B[BOOK_IDX[o[0]]][1]){S.bibleBook=o[0];S.bibleChapter=o[1];}
})();

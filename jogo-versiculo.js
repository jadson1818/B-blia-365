// Prévia: Complete o versículo. Os versículos saem dos capítulos que a pessoa já leu.
// O texto vem sempre da Bíblia salva no aparelho (idbGetChapter); aqui ficam só os números dos versículos.
(function(){
// um versículo para guardar por capítulo, na ordem dos livros de B; vírgula separa opções, 0 = capítulo sem versículo bom para o jogo
var CHAVE=[
"1,27 7,18 9 9 24 8,22 1 22 13 32 4 2 8 20 5,6 13 1 14 29 17 6 8,14 19 27,40 21 24 28 15 20 0 49 26,28 4 0 3 0 3 0 21 8 38,52 2 14 33 5,7 3 12 15 10 20",
"12 10 5,14 12 1 7 5 10 16 23 7 42 21 14 2 4 6 11 5 12 0 21 20 7 8 33 20 29 45 0 13 0 14 6 21 5 0 0 43 34",
"0 13 0 0 0 13 0 36 24 3 45 0 0 0 0 30 0 4 18,32 26 0 31 3 2 10 12 30",
"54 34 0 0 0 24,25 89 0 17 29 23 3 30 8,18 40 0 8 20 0 11 9 12 19 5 0 0 18 0 0 2 0 0 0 0 34 0",
"31 7 22 29 16 5 9 3 3 12 18 28 4 2 11 17 19 15 0 4 0 0 5 0 0 11 9 2 29 14 6 4 27 10",
"9 11 5 24 15 16 0 1 0 14 15 0 33 11 0 0 0 3 0 0 45 0 11 15",
"0 18 9 14 3 12 7 23 0 15 0 0 24 0 18 28 6 0 0 0 25",
"16 12 11 14",
"27 2 10 0 0 0 12 7 17 9 13 24 14 6 22 7 45,47 14 4 17 0 0 16 12 32 23 0 0 0 6 0",
"0 6 0 0 10 14 22 15 7 12 0 13 0 14 0 0 0 0 0 0 0 31,33 4 14",
"0 2 9 29 5 13 0 23,56 3 9 0 0 0 0 14 0 14,16 39 12 0 0 5",
"0 11 17 2 14 16 9 0 0 0 0 2 23 0 0 0 39 5 19 5 0 2 25 0 0",
"0 0 0 10 0 0 0 0 0 0 9 0 0 17 0 11,34 20 14 13 0 0 13 30 0 0 0 0 20 11,13",
"10 5 0 0 0 14 14 0 0 0 0 0 12 0 7 9 3 13 7 12,15 0 0 0 0 0 5 6 0 11 12 21 8 13 2 0 0",
"3 0 11 0 5 22 10 23 0 4",
"5 18 0 6 19 9,15 0 10 6 0 0 43 0",
"0 17 0 14 2 0 3 16 0 3",
"21 0 0 0 0 0 0 0 10 12 0 13 15 7 0 19 9 0 25 0 22 0 10 0 0 7 4 28 15 0 4 8 4 21 0 5 14 4 27 0 11 2,5",
"3 12 5 8 3 9 17 9 9 17 7 6 6 2 2 8,11 8 2 1 7 13 24 1,4 1 4 8 1 7 11 5 24 8 4 8 9 7 5 15 7 1 1 1 3 8 6 1 1 14 15 15 10 8 2 4 22 3 10 11 16 12 2 5 3 10 11 20 1 19 30 4 5 18 26 16 1 4 11 4 13 3 1 3 18 10,11 10 5 3 2 1 12 1 1 4 18 1,6 1 10 4 9 4,5 2 12 2 24 1 1 9 3 30 0 10 7 3 7 1 1 2 24 105 1 1,2 1 1 8 2 3,5 1 1 0 5 2 14 1 2 3 1 4 1 14,23 13 3 5 8 3 8,18 5 3 13 4 6",
"7 6 5,6 23 21 20 2 17 10 12 25 25 20 26 1 3 17 24 17 7 3 6 17 16 11 20 17 13 25 5 10,30",
"9 24 1 9 2 0 8 12 10 0 1 1,13",
"0 11,12 0 0 0 3 0 7",
"18 4 10 6 0 8 14 17 6 0 6,9 2 0 27 0 5 7 0 0 0 0 0 0 0 8,9 3 3 16 19 15,21 5 17 22 0 4 0 20 5 8 8,31 10 6 2 3,22 22 4 0 17 15 4 11 7 5 10 6 7 19 11 1 1 1 3 16 8 24 13",
"7,12 13 15 14 24 16 23 7 24 6 20 15 16 22 16 19 7,14 6 0 13 8 3 5,24 7 5 13 5 9 11,13 17 3 17,27 3 0 0 3 0 20 18 0 0 6 0 0 0 27 0 0 0 34 15 0",
"0 19 22,25 0 19",
"28 6 10 0 0 0 0 0 0 0 19 25 0 0 0 60 24 32 0 20 0 0 0 0 0 0 0 25 0 0 0 0 11 15,16 0 26 5,14 23 29 0 0 0 2 0 0 0 9 35",
"8,17 20,22 17 3 0 22 14 0 9 12 0 3",
"10 19 5 0 15 3,6 0 0 0 12 4 6 4 4,5",
"14 13,28 16",
"0 0 7 13 14,24 0 15 11 14",
"17",
"9,17 9 10 4",
"2 13 8 3,5 2,4 8 7,18",
"7 0 0",
"5 14,20 18,19",
"7 3 17",
"8 4,9",
"3 10 4 6 0 15 9 13 9 12 0 0 9 9",
"11 10 6 2",
"21 2,11 2,17 4,19 8,14,16 33 7 27 13 32 28 50 44 27,33 28 16,24 5,20 20 14,26 28 22 37,39 12 35 35,40 41 54 6,20",
"11,17 17 35 39,41 36 50 37 36 23 14,45 24 30,31 31 38 39 6,15",
"37,47 11,14 16 8 11 31,38 50 25 23 2,27 9,28 31 29 11 7,10 10 5 16,27 10 38 33 42 34,43 6,32",
"12,29 5 16 14,24 24 35 37 12,32 25 11 25 13 34,35 6,27 5,12 33 17 37 30 21,29 6",
"8 42 6 12 29,42 7 55 35 31 34,38 23 5 52 22 11 25,31 24 9 20 24,35 14 16 11 16 0 22 25 31",
"16 11 23 21 1,8 23 6 28,31 16 9,17 33,36 2,12 8,10 8,17 7,13 20",
"18 9 7,16 20 7 19 23 3 24 13,31 1,26 4,27 4,13 33,40 57,58 13,14",
"3 14 17 7,18 7,17 18 1 9 7 17 30 9 11,13",
"10 20 26,28 7 13,22 2,9",
"3 8,10 20 2,32 2,8 10,11",
"6,21 3,10 14,20 4,6,13",
"16 6,9 2,13,23 2",
"3 4 12 14 11,18",
"3 16 3",
"15,17 5 16 12 17 6,12",
"7 15 14,16 2,7",
"2 11 5",
"7",
"1 18 4 12,16 9 19 25 12 28 23,24 1,6 1,2 8",
"5,17,22 8,17 17,18 7,8 13,16",
"16,24 9 12,15 8,10 6,7",
"2 9 9,18",
"5,7,9 5,17 1,18 7,19 4,14",
"6",
"4,11",
"21",
"7,8 7,10 20 11 12 0 12,17 4 0 0 15 11 0 7,13 4 7 14 0 6,9 0 4,5 13,17"
].map(function(l){return l.split(" ").map(function(c){return c==="0"?[]:c.split(",").map(Number);});});
// quem ainda leu pouco começa pelos mais conhecidos: [livro, capítulo, versículo]
var CONHECIDOS=[[18,23,1],[42,3,16],[0,1,1],[42,14,6],[18,119,105],[49,4,13],[39,11,28],[18,121,2],[19,3,5],[44,8,28],[5,1,9],[18,46,1],[22,41,10],[39,6,33],[45,13,13],[18,91,1],[18,37,5],[22,40,31],[23,29,11],[43,16,31],[57,11,1],[61,4,19],[19,22,6],[42,8,12],[7,1,16]];
var NIVEL=[["🌱","Fácil","falta 1 palavra"],["🌿","Médio","faltam 3 palavras"],["🌳","Difícil","monte o versículo"]];
var RODADA=5;
// palavras que não vale a pena esconder
var COMUNS={};"para como porque quando então também sobre pelo pela pelos pelas este esta isto esse essa isso aquele aquela aquilo aqueles aquelas estes estas esses essas dele dela deles delas nele nela neles nelas seus suas teus tuas meus minhas nosso nossa nossos nossas vosso vossa vossos vossas mais todo toda todos todas onde quem qual quais assim pois será serão está estão estava estavam eram foram tinha tinham seja sejam havia porém contudo portanto entre depois antes ainda sem até com que não nem mas por dos das nos nas aos uma uns umas seu sua teu tua meu minha lhe lhes vos ele ela eles elas vós nós ser ter foi era são sou tem têm vem mesmo mesma tudo nada cada desde logo agora aqui ali eis pelo-que tendo sendo fazer selá disse diz dizendo tenho sua seu haver outro outra".split(" ").forEach(function(p){COMUNS[p]=1;});
// não entram nas opções de resposta
var EVITAR=/prostit|meretri|concubin|adult|adúlt|fornic|prepúc|circunci|nudez|^nus?$|^nuas?$|ventre|seios|deitou|coabit|estupr|sangue|espada|mata|morte|mort|cadáv|degol|lepr|dem[oô]n|diabo|inferno|maldi/i;

var st=document.createElement("style");
st.textContent='.com-jogos button:not(.toda){flex:1 1 40%}'+
'.vs-texto{font-size:21px;line-height:1.6;margin:14px 0 4px;padding:16px;border-radius:20px;background:var(--card);border:1px solid var(--line);overflow-wrap:anywhere}'+
'.vs-vao{display:inline-block;min-width:84px;text-align:center;border-bottom:3px dashed var(--mute);color:transparent;line-height:1.25}.vs-vao.vez{background:var(--gold-soft);border-bottom:3px solid var(--gold);border-radius:8px 8px 0 0}'+
'.vs-certa{font-weight:800;color:var(--sage)}.vs-ops{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}'+
'.vs-ops button{flex:1 1 40%;min-height:54px;padding:10px 12px;border:2px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font-size:19px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}.vs-ops.tres button{flex-basis:100%}.vs-ops.partes button{flex-basis:100%;text-align:left;font-size:18px}'+
'.vs-ops button:disabled{opacity:.35}.vs-ops button.dica{border-color:var(--gold);background:var(--gold-soft)}.vs-ops button.nao{animation:vs-nao .3s}@keyframes vs-nao{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'+
'.vs-lista{text-align:left;margin:12px 0 0;padding:0;list-style:none}.vs-lista li{padding:8px 0;border-top:1px solid var(--line);font-size:17px}';
document.head.appendChild(st);

// partida guardada que não vale (uma cópia mexida à mão) é deixada de lado, em vez de travar o jogo
function vale(m){return !!m&&[0,1,2].indexOf(m.nv)>=0&&Array.isArray(m.ids)&&m.ids.length>0&&m.ids.every(function(id){var p=/^(\d+)-(\d+)-(\d+)$/.exec(id);return p&&B[p[1]]&&+p[2]>=1&&+p[2]<=B[p[1]][1];})&&m.k>=0&&m.k%1===0&&m.k<=m.ids.length&&m.cer>=0;}
function G(){
  var j=P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""},g=j.versiculo;
  if(!g||!Array.isArray(g.vistos))g=j.versiculo={v:1,n:0,ok:0,vistos:[],meio:null};
  g.n=+g.n||0;g.ok=+g.ok||0;if(g.meio&&!vale(g.meio))g.meio=null;
  return g;
}
function misturar(a){for(var i=a.length-1;i>0;i--){var k=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[k];a[k]=t;}return a;}
function refDe(id){var p=id.split("-");return B[+p[0]][0]+" "+p[1]+":"+p[2];}
function calar(){if(window.calarTexto)calarTexto();}
function tela(h){
  var v=document.getElementById("sala");if(v)v.remove();
  var t=document.createElement("div");t.id="sala";t.innerHTML='<button class="back volta" data-luz="sair-sala">‹ Voltar</button>'+h;
  document.body.appendChild(t);
  t.querySelector(".volta").onclick=calar; // quem fecha a tela é o diario.js
  var f=t.querySelector("h2");f.tabIndex=-1;f.style.outline="none";f.focus({preventScroll:true});
  if(window.travar)travar(350);
  return t;
}
function acenderDia(){
  if(window.acenderDia)return window.acenderDia(todayStr(0)); // se o diario.js um dia abrir essa porta, os troféus saem na hora
  if(!P.j.diario&&window.luzHoje)luzHoje();
  if(P.j.diario)P.j.diario.dias[todayStr(0)]=1;
}
function abrirCapitulo(id){
  var p=id.split("-"),t=document.getElementById("sala");calar();if(t)t.remove();
  S.bibleBook=B[+p[0]][0];S.bibleChapter=+p[1];S.tab="bible";render();scrollTo(0,0);
}

// ---- quais versículos entram
// capítulos lidos, do mais novo para o mais antigo, pela ordem do plano
function lidos(){
  var l=(P.j&&P.j.lidos)||{},foi={},r=[];
  getPlan(P.activePlan).chapters.slice().reverse().forEach(function(c){var k=c[0]+"-"+c[1];if(l[k]){foi[k]=1;r.push(k);}});
  Object.keys(l).forEach(function(k){if(!foi[k])r.push(k);});
  return r;
}
function daChave(cap){var p=cap.split("-"),v=(CHAVE[+p[0]]||[])[p[1]-1]||[];return v.map(function(n){return cap+"-"+n;});}
function sortear(){
  var g=G(),visto=function(id){return g.vistos.indexOf(id)>=0;},caps=lidos(),fila=[];
  function por(lista,max){lista.forEach(function(id){if(max>0&&fila.length<RODADA&&fila.indexOf(id)<0&&!visto(id)){fila.push(id);max--;}});}
  var ids=function(cs){return cs.reduce(function(a,c){return a.concat(misturar(daChave(c)).slice(0,1));},[]);};
  por(ids(caps.slice(0,12)),3);                       // da leitura mais nova
  por(misturar(ids(caps.slice(3))),RODADA);           // de antes, para não esquecer
  por(CONHECIDOS.map(function(c){return c.join("-");}),RODADA);
  por(misturar(caps.reduce(function(a,c){return a.concat(daChave(c));},[])),RODADA);
  // já viu tudo: volta o que faz mais tempo que não aparece
  for(var i=g.vistos.length-1;i>=0&&fila.length<RODADA;i--)if(fila.indexOf(g.vistos[i])<0)fila.push(g.vistos[i]);
  return fila;
}
function buscar(id){
  var p=id.split("-"),livro=B[+p[0]][0],ver=P.version==="NVI"?"NVI":"ARC";
  var espera=window.bibliaPronta&&window.bibliaCarregada&&!bibliaCarregada[ver]?bibliaPronta[ver]:null;
  function em(v){return idbGetChapter(v,livro,+p[1]).then(function(r){return r&&r.verses&&r.verses[p[2]]?{id:id,texto:String(r.verses[p[2]]).trim().replace(/\s+/g," "),cap:r.verses,ver:v}:null;}).catch(function(){return null;});}
  return Promise.resolve(espera).then(function(){return em(ver);}).then(function(r){return r||em(ver==="ARC"?"NVI":"ARC");});
}

// ---- palavras
function partir(t){return t.split(" ").map(function(x){var m=x.match(/^([^0-9A-Za-zÀ-ÿ]*)(.*?)([^0-9A-Za-zÀ-ÿ]*)$/);return {a:m[1],p:m[2],d:m[3]};});}
function boa(p,min){return p.length>=min&&!COMUNS[p.toLowerCase()]&&/^[A-Za-zÀ-ÿ-]+$/.test(p);}
function escolher(ws,n){
  var min=4,c=[];
  while(min>1&&c.length<n){
    c=ws.map(function(w,i){return i;}).filter(function(i){return i>0&&boa(ws[i].p,min)&&!EVITAR.test(ws[i].p);});
    var ja={};c=misturar(c).filter(function(i){var k=ws[i].p.toLowerCase();return ja[k]?false:ja[k]=true;});
    min--;
  }
  if(!c.length)c=[ws.length-1];
  return c.slice(0,n).sort(function(a,b){return a-b;});
}
// palavras do mesmo capítulo, parecidas no tamanho e no final, para a frase continuar soando bem
function enganos(v,certas,n){
  var usadas={},pool=[];
  partir(v.texto).forEach(function(w){usadas[w.p.toLowerCase()]=1;});
  Object.keys(v.cap).forEach(function(k){partir(String(v.cap[k])).forEach(function(w){
    var x=w.p.toLowerCase();if(usadas[x]||!boa(w.p,4)||EVITAR.test(w.p))return;usadas[x]=1;pool.push(w.p);
  });});
  if(pool.length<n)"caminho cidade palavra alegria montanha casa".split(" ").forEach(function(p){if(!usadas[p])pool.push(p);});
  var nota=function(p){return Math.max.apply(null,certas.map(function(c){
    return (p.slice(-1)===c.slice(-1)?2:0)+(p.slice(-2)===c.slice(-2)?2:0)+((p[0]===p[0].toUpperCase())===(c[0]===c[0].toUpperCase())?3:0)-Math.abs(p.length-c.length)*.6;}))+Math.random();};
  return pool.map(function(p){return [nota(p),p];}).sort(function(a,b){return b[0]-a[0];}).slice(0,n+3).map(function(x){return x[1];}).sort(function(){return Math.random()-.5;}).slice(0,n);
}
function pedacos(t){
  var w=t.split(" "),k=Math.max(3,Math.min(6,Math.round(w.length/4))),r=[],i=0;
  for(var n=k;n>0;n--){
    var q=Math.max(1,Math.round((w.length-i)/n)),fim=n===1?w.length:i+q;
    // corta de preferência depois de uma pontuação
    if(n>1)[0,1,-1].some(function(d){var f=i+q+d;if(q+d>0&&f<w.length-(n-2)&&/[,;:.!?]$/.test(w[f-1])){fim=f;return true;}return false;});
    if(fim>i)r.push(w.slice(i,fim).join(" "));i=fim;
  }
  return r;
}

// ---- telas
function menu(){
  var g=G(),m=g.meio,n=lidos().length;
  var t=tela('<h2>Complete o versículo</h2><p class="muted" style="margin:6px 0 18px">Toque na palavra que falta. '+(n>=3?"Os versículos são dos capítulos que você já leu.":"Conforme você lê, entram os versículos da sua leitura.")+'</p>'+
    (m?'<button class="btn" data-vs="ir">▶️ Continuar: versículo '+(m.k+1)+' de '+m.ids.length+'</button>':"")+
    NIVEL.map(function(x,i){return '<button class="btn'+(m||i?" soft":"")+'" style="margin-top:12px" data-vs="'+i+'">'+x[0]+" "+x[1]+": "+x[2]+'</button>';}).join("")+
    (g.ok?'<p class="muted" style="margin-top:18px;text-align:center">Você já completou '+g.ok+(g.ok===1?" versículo.":" versículos.")+'</p>':""));
  t.querySelectorAll("[data-vs]").forEach(function(b){b.onclick=function(){
    if(b.dataset.vs!=="ir"){g=G();g.meio={nv:+b.dataset.vs,ids:sortear(),k:0,cer:0};saveState();}
    rodada();
  };});
}
function rodada(){
  var g=G(),m=g.meio;if(!m)return menu();
  if(m.k>=m.ids.length)return resultado();
  // a Bíblia pode demorar a abrir: avisa, e não abre o jogo sozinho se a pessoa já voltou ou escolheu outro nível
  var antes=document.getElementById("sala"),avisa=setTimeout(function(){if(antes&&antes.isConnected&&!antes.querySelector(".abrindo"))antes.insertAdjacentHTML("beforeend",'<p class="muted abrindo" role="status" style="margin-top:16px;text-align:center">Abrindo a Bíblia…</p>');},400);
  buscar(m.ids[m.k]).then(function(v){
    clearTimeout(avisa);
    if(antes&&!antes.isConnected||G().meio!==m)return;
    if(v)return m.nv===2?montar(v):completar(v,m.nv?3:1);
    var t=tela('<h2>Ainda não dá para jogar</h2><p style="margin:10px 0 16px">A Bíblia precisa ser salva no aparelho. Ligue a internet, abra o app e espere um pouco.</p><button class="btn">Tentar de novo</button>');
    t.querySelector(".btn").onclick=rodada;
  });
}
function cabeca(){var m=G().meio;return '<small class="muted" style="display:block">'+NIVEL[m.nv][0]+" "+NIVEL[m.nv][1]+' · Versículo '+(m.k+1)+' de '+m.ids.length+'</small><h2>'+esc(refDe(m.ids[m.k]))+'</h2>';}
function completar(v,n){
  var ws=partir(v.texto),vaos=escolher(ws,n),vez=0,erros=0,limpo=true;
  var ops=misturar(vaos.map(function(i){return ws[i].p;}).concat(enganos(v,vaos.map(function(i){return ws[i].p;}),2)));
  var t=tela(cabeca()+'<p class="vs-texto"></p><p class="achou" role="status"></p><div class="vs-ops'+(ops.length<4?" tres":"")+'">'+ops.map(function(o){return '<button>'+esc(o)+'</button>';}).join("")+'</div>');
  var bs=[].slice.call(t.querySelectorAll(".vs-ops button")),msg=t.querySelector(".achou");
  function texto(){
    t.querySelector(".vs-texto").innerHTML=ws.map(function(w,i){
      var k=vaos.indexOf(i),meio=esc(w.p);
      if(k>=0)meio=k<vez?'<span class="vs-certa">'+meio+'</span>':'<span class="vs-vao'+(k===vez?" vez":"")+'" role="img" aria-label="'+(k===vez?"palavra que falta":"outra palavra que falta")+'">____</span>';
      return esc(w.a)+meio+esc(w.d);
    }).join(" ");
  }
  bs.forEach(function(b,i){b.onclick=function(){
    var certa=ws[vaos[vez]].p;
    if(ops[i]!==certa){
      erros++;limpo=false;b.classList.remove("nao");void b.offsetWidth;b.classList.add("nao");
      msg.textContent=erros<2?"Quase! Tente outra palavra.":"É a que está em destaque.";
      if(erros>1)bs[ops.indexOf(certa)].classList.add("dica");
      return;
    }
    b.disabled=true;b.classList.remove("dica");vez++;erros=0;texto();
    if(vez<vaos.length){msg.textContent="Isso! Agora a próxima.";return;}
    pronto(v,limpo);
  };});
  texto();
}
function montar(v){
  var ps=pedacos(v.texto),vez=1,erros=0,limpo=true,ordem=misturar(ps.map(function(_,i){return i;}).slice(1));
  // já na ordem certa não tem graça
  if(ordem.length>1&&ordem.every(function(x,i){return x===i+1;}))ordem.reverse();
  var t=tela(cabeca()+'<p class="vs-texto"></p><p class="achou" role="status">Toque no pedaço que vem depois.</p><div class="vs-ops partes">'+ordem.map(function(i){return '<button>'+esc(ps[i])+'</button>';}).join("")+'</div>');
  var bs=[].slice.call(t.querySelectorAll(".vs-ops button")),msg=t.querySelector(".achou");
  function texto(){t.querySelector(".vs-texto").innerHTML=ps.slice(0,vez).map(function(p,i){return i?'<span class="vs-certa">'+esc(p)+'</span>':esc(p);}).join(" ")+' <span class="vs-vao vez">____</span>';}
  bs.forEach(function(b,i){b.onclick=function(){
    if(ps[ordem[i]]!==ps[vez]){
      erros++;limpo=false;b.classList.remove("nao");void b.offsetWidth;b.classList.add("nao");
      msg.textContent=erros<2?"Quase! Esse vem em outro lugar.":"É o que está em destaque.";
      if(erros>1)bs[ordem.indexOf(vez)].classList.add("dica");
      return;
    }
    b.style.display="none";vez++;erros=0;msg.textContent="Isso!";
    if(vez<ps.length)return texto();
    pronto(v,limpo);
  };});
  texto();
}
function pronto(v,limpo){
  var g=G(),m=g.meio;if(!m)return;
  m.k++;if(limpo)m.cer++;
  g.ok++;g.vistos=[v.id].concat(g.vistos.filter(function(x){return x!==v.id;})).slice(0,400);
  saveState();
  var fim=m.k>=m.ids.length;
  var t=tela('<div class="card revela"><h2>'+(limpo?"Isso! ✨":"Muito bem!")+'</h2><p style="font-size:21px;line-height:1.55;margin:14px 0 8px">'+esc(v.texto)+'</p><p style="font-weight:800">'+esc(refDe(v.id))+' <small class="muted">'+v.ver+'</small></p><button class="btn" style="margin-top:16px" data-vs="ir">'+(fim?"Ver resultado":"Próximo")+'</button>'+(window.falarTexto?'<button class="btn soft" style="margin-top:12px" data-vs="ouvir">🔊 Ouvir</button>':"")+'</div>');
  t.querySelector("[data-vs=ir]").onclick=function(){calar();rodada();};
  var o=t.querySelector("[data-vs=ouvir]");if(o)o.onclick=function(){falarTexto([v.texto,refDe(v.id).replace(":",", versículo ")+"."]);};
}
function resultado(){
  var g=G(),m=g.meio;m.nv=+m.nv;g.n++;g.meio=null;acenderDia();saveState();
  var t=tela('<div class="card revela"><h2>Você completou '+m.ids.length+' versículos! 🎉</h2><p style="margin-top:8px">'+(m.cer?"De primeira: "+m.cer+" de "+m.ids.length+".":"O importante é guardar a Palavra no coração.")+'</p><p class="muted" style="margin-top:12px">Quer reler? Toque no capítulo.</p><div class="vs-ops">'+m.ids.map(function(id,i){return '<button data-cap="'+i+'">📖 '+esc(refDe(id).split(":")[0])+'</button>';}).join("")+'</div><button class="btn" style="margin-top:18px" data-vs="'+m.nv+'">Jogar de novo</button><button class="btn soft" style="margin-top:12px" data-vs="menu">Escolher o nível</button></div>');
  t.querySelectorAll("[data-cap]").forEach(function(b){b.onclick=function(){abrirCapitulo(m.ids[+b.dataset.cap]);};});
  t.querySelector("[data-vs=menu]").onclick=menu;
  t.querySelector("[data-vs='"+m.nv+"']").onclick=function(){g=G();g.meio={nv:m.nv,ids:sortear(),k:0,cer:0};saveState();rodada();};
}

// ---- entrada na tela inicial, junto dos outros jogos
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  var m=appEl.querySelector(".luz .luz-mais");if(!m)return;
  var b=document.createElement("button");b.textContent="✍️ Versículo";b.onclick=menu;
  m.classList.add("com-jogos");m.insertBefore(b,m.querySelector("[data-luz=sala]"));
};
window.JOGO_VERSICULO={CHAVE:CHAVE,CONHECIDOS:CONHECIDOS,pedacos:pedacos,partir:partir,escolher:escolher,enganos:enganos,sortear:sortear};
})();

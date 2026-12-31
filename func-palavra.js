// Palavra para hoje: um versículo para cada dia do ano, para ler ou mandar para alguém.
// "Como você está hoje?": 18 situações com 6 passagens cada. Aparece uma por dia; em outro dia, vem outra.
// Quem escolhe a passagem é a data, e não um registro: o que a pessoa sente não fica guardado em lugar nenhum.
// Aqui só há referências; o texto vem da Bíblia do aparelho.
/* Situações: adaptado de OpenBible.info (https://www.openbible.info/topics/), CC BY 4.0, com seleção própria.
Calendário de versículos: open-bible (https://github.com/thiagobodruk/open-bible).
MIT License. Copyright (c) 2026 Thiago Bodruk
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
(function(){
// [livro na lista B, capítulo, do versículo, até o versículo]
var DIAS={"01-01":[46,5,17],"01-02":[24,3,22,23],"01-03":[5,1,9],"01-04":[18,37,5],"01-05":[19,16,3],"01-06":[22,60,1,3],"01-07":[49,4,6,7],"01-08":[23,29,11],"01-09":[18,121,1,2],"01-10":[44,15,13],"01-11":[4,31,6],"01-12":[18,27,1],"01-13":[39,6,33],"01-14":[22,43,19],"01-15":[18,23,1,3],"01-16":[22,41,10],"01-17":[47,6,9],"01-18":[18,46,1],"01-19":[50,3,23],"01-20":[19,3,5,6],"01-21":[57,11,1],"01-22":[18,118,24],"01-23":[12,16,11],"01-24":[32,6,8],"01-25":[18,119,105],"01-26":[44,8,28],"01-27":[5,24,15],"01-28":[18,34,8],"01-29":[15,8,10],"01-30":[22,43,2],"01-31":[18,90,17],"02-01":[35,3,17],"02-02":[42,14,27],"02-03":[18,62,1,2],"02-04":[45,16,13,14],"02-05":[18,16,8],"02-06":[19,4,23],"02-07":[22,26,3],"02-08":[48,3,20],"02-09":[18,139,13,14],"02-10":[59,5,7],"02-11":[18,40,1,2],"02-12":[44,12,12],"02-13":[42,15,12],"02-14":[45,13,4,7],"02-15":[18,73,26],"02-16":[39,11,28],"02-17":[34,3,17,18],"02-18":[18,55,22],"02-19":[58,1,2,3],"02-20":[22,54,10],"02-21":[54,1,7],"02-22":[18,94,19],"02-23":[49,1,6],"02-24":[19,18,10],"02-25":[18,130,5],"02-26":[42,16,33],"02-27":[18,56,3,4],"02-28":[44,5,3,4],"02-29":[18,90,12],"03-01":[18,30,5],"03-02":[46,4,16,17],"03-03":[22,41,13],"03-04":[18,145,18],"03-05":[57,12,1,2],"03-06":[19,17,22],"03-07":[44,8,38,39],"03-08":[19,31,25],"03-09":[1,14,14],"03-10":[47,5,22,23],"03-11":[18,86,5],"03-12":[51,5,16,18],"03-13":[22,55,8,9],"03-14":[18,147,3],"03-15":[49,4,13],"03-16":[4,33,27],"03-17":[18,4,8],"03-18":[39,5,14,16],"03-19":[57,10,23],"03-20":[18,126,5,6],"03-21":[58,4,8],"03-22":[22,30,15],"03-23":[54,4,7,8],"03-24":[18,143,8],"03-25":[44,12,2],"03-26":[3,6,24,26],"03-27":[18,103,2,4],"03-28":[41,1,37],"03-29":[19,11,25],"03-30":[18,33,20,22],"03-31":[42,8,12],"04-01":[59,1,3],"04-02":[18,51,10],"04-03":[50,3,15,16],"04-04":[44,6,4],"04-05":[18,42,11],"04-06":[39,28,20],"04-07":[45,15,57,58],"04-08":[18,118,17],"04-09":[22,61,3],"04-10":[18,107,1],"04-11":[44,10,9,10],"04-12":[18,118,1],"04-13":[18,25,4,5],"04-14":[44,5,6],"04-15":[50,3,12,13],"04-16":[18,119,50],"04-17":[55,3,4,5],"04-18":[18,34,22],"04-19":[18,18,2],"04-20":[18,16,11],"04-21":[49,2,3,4],"04-22":[18,100,4,5],"04-23":[44,12,10,11],"04-24":[18,28,7],"04-25":[61,1,9],"04-26":[40,9,23],"04-27":[18,31,24],"04-28":[20,3,1],"04-29":[23,17,7,8],"04-30":[18,84,11],"05-01":[19,14,23],"05-02":[18,1,2,3],"05-03":[39,7,7,8],"05-04":[22,12,2],"05-05":[44,8,15,16],"05-06":[18,138,3],"05-07":[5,1,8],"05-08":[46,12,9],"05-09":[18,36,7],"05-10":[41,12,32],"05-11":[61,3,1],"05-12":[18,91,1,2],"05-13":[18,127,3],"05-14":[57,13,5,6],"05-15":[18,19,14],"05-16":[49,3,13,14],"05-17":[22,49,15,16],"05-18":[18,119,114],"05-19":[42,10,10],"05-20":[44,8,1],"05-21":[18,9,9,10],"05-22":[43,1,8],"05-23":[18,65,11],"05-24":[22,58,11],"05-25":[28,2,25],"05-26":[39,19,26],"05-27":[18,112,7],"05-28":[50,2,6,7],"05-29":[13,7,14],"05-30":[18,145,8,9],"05-31":[45,10,13],"06-01":[22,40,28,29],"06-02":[18,3,3],"06-03":[44,8,18],"06-04":[19,15,1],"06-05":[42,6,35],"06-06":[18,20,7],"06-07":[48,6,10,11],"06-08":[18,71,5],"06-09":[8,16,7],"06-10":[37,4,6],"06-11":[18,116,7],"06-12":[45,13,13],"06-13":[22,46,4],"06-14":[18,147,11],"06-15":[44,12,17,18],"06-16":[57,4,16],"06-17":[18,37,23,24],"06-18":[39,6,26],"06-19":[19,19,21],"06-20":[24,3,31,33],"06-21":[40,4,39],"06-22":[18,119,28],"06-23":[52,3,3],"06-24":[22,35,3,4],"06-25":[18,57,1],"06-26":[42,14,1],"06-27":[58,1,5],"06-28":[18,63,3],"06-29":[59,4,10],"06-30":[18,121,7,8],"07-01":[22,43,1],"07-02":[18,8,3,4],"07-03":[4,7,9],"07-04":[18,34,4,5],"07-05":[18,13,5,6],"07-06":[39,5,4],"07-07":[57,6,19],"07-08":[18,46,10],"07-09":[44,5,1,2],"07-10":[18,119,130],"07-11":[53,4,12],"07-12":[22,42,3],"07-13":[18,119,165],"07-14":[58,5,16],"07-15":[42,15,5],"07-16":[18,139,9,10],"07-17":[44,15,4],"07-18":[19,12,25],"07-19":[45,2,9],"07-20":[19,27,17],"07-21":[46,1,3,4],"07-22":[22,66,13],"07-23":[18,62,5,6],"07-24":[39,11,29,30],"07-25":[48,4,32],"07-26":[18,92,12,14],"07-27":[49,4,8],"07-28":[19,24,16],"07-29":[18,71,20,21],"07-30":[42,13,34,35],"07-31":[22,25,8],"08-01":[18,107,28,29],"08-02":[49,2,13],"08-03":[5,1,5],"08-04":[18,128,2],"08-05":[44,8,31],"08-06":[18,119,76],"08-07":[32,7,8],"08-08":[22,32,17],"08-09":[49,4,19],"08-10":[54,2,1],"08-11":[18,27,13,14],"08-12":[41,1,45],"08-13":[18,86,7],"08-14":[45,9,24],"08-15":[57,12,3],"08-16":[18,146,5],"08-17":[44,14,19],"08-18":[22,40,1],"08-19":[18,37,7],"08-20":[39,6,34],"08-21":[48,1,18],"08-22":[18,145,14],"08-23":[19,14,26],"08-24":[58,1,12],"08-25":[18,125,1,2],"08-26":[42,14,18],"08-27":[11,6,16],"08-28":[18,33,18,19],"08-29":[44,5,8],"08-30":[18,130,7],"08-31":[59,2,9],"09-01":[18,31,19],"09-02":[48,2,10],"09-03":[18,30,11,12],"09-04":[18,103,11,12],"09-05":[44,12,9],"09-06":[22,40,8],"09-07":[47,5,1],"09-08":[39,5,9],"09-09":[59,3,15],"09-10":[18,34,18],"09-11":[22,51,11],"09-12":[41,15,20],"09-13":[18,121,3,4],"09-14":[46,9,8],"09-15":[18,66,10,12],"09-16":[19,3,25,26],"09-17":[43,20,35],"09-18":[18,119,71],"09-19":[23,33,3],"09-20":[57,13,8],"09-21":[18,138,7,8],"09-22":[39,10,29,31],"09-23":[44,8,26],"09-24":[18,92,1,2],"09-25":[22,54,4],"09-26":[61,4,4],"09-27":[18,56,8],"09-28":[47,2,20],"09-29":[19,16,9],"09-30":[18,95,1,2],"10-01":[18,105,4],"10-02":[33,1,7],"10-03":[39,5,6],"10-04":[18,77,11,12],"10-05":[42,1,5],"10-06":[44,8,11],"10-07":[18,16,1],"10-08":[45,1,9],"10-09":[22,50,7],"10-10":[18,143,10],"10-11":[41,21,28],"10-12":[40,10,14],"10-13":[18,29,11],"10-14":[19,21,21],"10-15":[44,13,11,12],"10-16":[18,119,89,90],"10-17":[22,55,6,7],"10-18":[40,11,24],"10-19":[18,100,3],"10-20":[58,1,17],"10-21":[48,6,13],"10-22":[12,28,20],"10-23":[18,25,1,2],"10-24":[7,2,12],"10-25":[40,10,27],"10-26":[18,62,8],"10-27":[44,15,5,6],"10-28":[22,63,9],"10-29":[18,118,6,7],"10-30":[53,6,12],"10-31":[48,2,8,9],"11-01":[18,136,1],"11-02":[42,11,25,26],"11-03":[18,105,1],"11-04":[49,4,11,12],"11-05":[18,116,1,2],"11-06":[42,15,9,11],"11-07":[18,34,1],"11-08":[57,13,15],"11-09":[22,25,1],"11-10":[18,107,8,9],"11-11":[53,6,6],"11-12":[18,145,1,2],"11-13":[41,10,20],"11-14":[4,31,8],"11-15":[18,126,3],"11-16":[58,1,22],"11-17":[19,3,13,14],"11-18":[18,91,11,12],"11-19":[39,25,21],"11-20":[46,9,7],"11-21":[18,18,28,29],"11-22":[51,5,11],"11-23":[22,12,5],"11-24":[18,65,9],"11-25":[39,22,37,39],"11-26":[18,111,1],"11-27":[44,11,36],"11-28":[18,150,6],"11-29":[55,2,13],"11-30":[22,9,6],"12-01":[22,7,14],"12-02":[32,5,2],"12-03":[41,1,30,31],"12-04":[18,24,7],"12-05":[22,11,6],"12-06":[41,1,78,79],"12-07":[37,9,9],"12-08":[42,1,14],"12-09":[22,40,31],"12-10":[39,2,10],"12-11":[18,80,3],"12-12":[42,3,16],"12-13":[22,40,5],"12-14":[49,4,4],"12-15":[41,2,14],"12-16":[42,1,12],"12-17":[18,85,10,11],"12-18":[61,4,9,10],"12-19":[41,1,46,47],"12-20":[22,9,2],"12-21":[18,96,1,2],"12-22":[41,2,19],"12-23":[46,9,15],"12-24":[39,1,23],"12-25":[41,2,10,11],"12-26":[18,33,3],"12-27":[18,71,14],"12-28":[65,21,5],"12-29":[18,90,14],"12-30":[18,136,26],"12-31":[18,23,6],"goodFriday":[22,53,5],"easter":[41,24,5,6],"pentecost":[43,2,4]};
var TEMAS=[{"id":"preocupado","nome":"Estou preocupado","refs":[[49,4,6,7],[59,5,7],[39,6,34],[18,55,22],[19,12,25],[42,14,27]]},{"id":"medo","nome":"Estou com medo","refs":[[22,41,10],[54,1,7],[18,34,4],[5,1,9],[18,56,3,4],[61,4,18]]},{"id":"triste","nome":"Estou triste","refs":[[18,34,17,18],[39,11,28],[18,147,3],[65,21,4],[23,29,11],[18,42,11]]},{"id":"luto","nome":"Perdi alguém que amo","refs":[[39,5,4],[65,21,4],[18,34,18],[51,4,13,14],[42,11,25,26],[18,23,4]]},{"id":"sozinho","nome":"Estou me sentindo só","refs":[[18,27,10],[39,28,20],[4,31,6],[22,41,10],[18,23,4],[57,13,5]]},{"id":"doente","nome":"Estou doente","refs":[[23,17,14],[18,41,3],[18,147,3],[58,5,14,15],[22,41,10],[18,103,2,3]]},{"id":"agradecer","nome":"Quero agradecer","refs":[[51,5,18],[18,107,1],[48,5,20],[50,3,17],[58,1,17],[18,118,24]]},{"id":"raiva","nome":"Estou com raiva","refs":[[19,15,1],[58,1,19,20],[48,4,26,27],[18,37,8],[19,14,29],[48,4,31,32]]},{"id":"perdoar","nome":"Preciso perdoar alguém","refs":[[48,4,32],[50,3,13],[39,18,21,22],[40,11,25],[41,6,37],[39,6,14,15]]},{"id":"perdao","nome":"Preciso do perdão de Deus","refs":[[61,1,9],[44,8,1],[41,15,7],[18,103,12],[22,1,18],[18,51,10]]},{"id":"esperanca","nome":"Preciso de esperança","refs":[[44,15,13],[23,29,11],[22,40,31],[44,12,12],[44,15,4],[24,3,22,23]]},{"id":"cansado","nome":"Estou cansado","refs":[[39,11,28,30],[22,40,31],[1,33,14],[40,6,31],[47,6,9],[18,62,1]]},{"id":"dinheiro","nome":"Falta dinheiro","refs":[[49,4,19],[57,13,5],[39,6,31,33],[18,40,17],[49,4,12,13],[18,34,6]]},{"id":"dormir","nome":"Não consigo dormir","refs":[[18,4,8],[19,3,24],[18,3,5],[18,127,2],[42,14,27],[18,121,3,4]]},{"id":"familia","nome":"Pela minha família","refs":[[19,22,6],[5,24,15],[18,127,3],[48,6,4],[50,3,13,14],[1,20,12]]},{"id":"decidir","nome":"Preciso tomar uma decisão","refs":[[19,3,5,6],[18,32,8],[18,119,105],[22,30,21],[58,1,5],[19,16,9]]},{"id":"idade","nome":"Estou ficando mais velho","refs":[[22,46,4],[18,71,18],[18,92,14],[19,16,31],[46,4,16],[17,12,12]]},{"id":"paz","nome":"Quero paz","refs":[[42,16,33],[22,26,3],[52,3,16],[42,14,27],[50,3,15],[3,6,24,26]]}];
var CVV='<br><br>Se a dor estiver grande demais, ligue <a href="tel:188" style="color:inherit;font-weight:800">188</a>. É o CVV: de graça, a qualquer hora do dia ou da noite.';
var JUNTO='Você não precisa passar por isso sozinho. Converse com alguém da sua família ou da igreja.';
var CUIDADO={esperanca:JUNTO+CVV,triste:JUNTO+CVV,luto:JUNTO+CVV,sozinho:JUNTO+CVV,doente:'Ore e procure também um médico. Não pare de tomar nenhum remédio sem falar com ele.<br><br>'+JUNTO,dinheiro:'Passar necessidade não é falta de fé. Conte para alguém da igreja: pedir ajuda também é um jeito de Deus cuidar de você.'};
var st=document.createElement("style");
st.textContent='.palavra blockquote,.passagem p{margin:10px 0 4px;font-size:19px;line-height:1.5}.palavra cite,.passagem cite{font-style:normal;font-weight:700;color:var(--gold)}.palavra .btn{margin-top:12px}.temas{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.temas button{min-height:64px;padding:10px;border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font-size:17px;font-weight:700;line-height:1.25}.passagem{padding:14px 0 4px}.passagem p{font-size:22px}.passagem .btn-row{margin-top:16px}.passagem .btn{flex:1;width:auto}';
document.head.appendChild(st);

function pascoa(a){var b=a%19,c=a/100|0,d=a%100,e=c>>2,f=c%4,g=(c+8)/25|0,h=(c-g+1)/3|0,i=(19*b+c-e-h+15)%30,k=d>>2,l=d%4,
  m=(32+2*f+2*k-i-l)%7,n=(b+11*i+22*m)/451|0,o=i+m-7*n+114;return Date.UTC(a,(o/31|0)-1,o%31+1);}
function doDia(){
  var h=todayStr(0),n=Math.round((Date.parse(h)-pascoa(+h.slice(0,4)))/864e5);
  return n===-2?DIAS.goodFriday:n===0?DIAS.easter:n===49?DIAS.pentecost:DIAS[h.slice(5)];
}
function nome(r){return B[r[0]][0]+" "+r[1]+":"+r[2]+(r[3]&&r[3]!==r[2]?"–"+r[3]:"");}
function buscar(r){
  return Promise.resolve(window.bibliaPronta&&bibliaPronta[P.version]).then(function(){return loadChapterWithFallback(B[r[0]][0],r[1],P.version);}).then(function(x){
    if(!x)return null;
    var t=[];for(var v=r[2];v<=(r[3]||r[2]);v++)if(x.record.verses[v])t.push(x.record.verses[v]);
    return t.length?{r:r,ref:nome(r),t:t.join(" "),v:x.usedVersion}:null;
  }).catch(function(){return null;});
}
function mandar(x){
  var t=x.t+"\n"+x.ref+" ("+x.v+")";
  if(navigator.share)navigator.share({text:t}).catch(function(){});
  else window.open("https://wa.me/?text="+encodeURIComponent(t));
}
window.irParaVersiculo=window.irParaVersiculo||function(livro,cap,vers){
  S.playing=false;S.choosePlan=false;S.tab="bible";S.bibleBook=livro;S.bibleChapter=cap;barEl.innerHTML="";renderBibleTab();scrollTo(0,0);
  var n=0,r=setInterval(function(){
    var el=document.querySelector('#full-reader .verse[data-fav-v="'+vers+'"]');
    if(el){clearInterval(r);el.scrollIntoView({block:"center"});el.classList.add("cv-alvo");}
    else if(++n>80||S.tab!=="bible")clearInterval(r);
  },100);
};

// ---- cartão da tela inicial; o texto do dia fica na memória para o cartão não piscar a cada volta
var hoje=null,chave="";
function pintar(d){
  d.innerHTML='<h3>Palavra para hoje</h3>'+(hoje?'<blockquote>'+esc(hoje.t)+'</blockquote><cite>'+esc(hoje.ref)+' · '+esc(hoje.v)+'</cite><div class="btn-row"><button class="btn soft" style="flex:1" data-pal="mandar">Mandar para alguém</button><button class="btn soft" style="flex:1" data-pal="ler">Ler o capítulo</button></div>':'')+
    '<button class="btn soft" data-pal="temas">Como você está hoje?</button>';
}
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  if(!P.activePlan||S.choosePlan)return;
  var luz=appEl.querySelector(".luz"),d=document.createElement("section"),k=todayStr(0)+P.version,r=doDia();
  d.className="card palavra";
  if(k!==chave){hoje=null;chave=k;}
  pintar(d);
  if(luz)luz.after(d);else appEl.append(d);
  if(!hoje&&r)buscar(r).then(function(x){if(x&&k===chave){hoje=x;if(d.isConnected)pintar(d);}});
};

// ---- como você está hoje?
var atual=null,vez=0;
function tela(h){
  var v=document.getElementById("sala");if(v)v.remove();
  var t=document.createElement("div");t.id="sala";t.innerHTML=h;document.body.appendChild(t);
  var f=t.querySelector("h2");f.tabIndex=-1;f.style.outline="none";f.focus({preventScroll:true});return t;
}
function temas(){
  tela('<button class="back volta" data-luz="sair-sala">‹ Voltar</button><h2>Como você está hoje?</h2><p class="muted" style="margin-top:6px">Toque e leia o que a Bíblia diz. Ninguém fica sabendo o que você escolheu.</p><div class="temas">'+
    TEMAS.map(function(t,i){return '<button data-tema-pal="'+i+'">'+esc(t.nome)+'</button>';}).join("")+'</div><small class="muted">Temas a partir de OpenBible.info (CC BY 4.0), com seleção própria. Calendário de versículos: open-bible, © 2026 Thiago Bodruk (MIT).</small>');
}
function tema(i){
  var x=TEMAS[i],n=++vez,dia=Math.floor(Date.parse(todayStr(0))/864e5);
  var t=tela('<button class="back volta" data-luz="sair-sala">‹ Voltar</button><h2>'+esc(x.nome)+'</h2><div class="passagens"><p class="muted" style="margin-top:10px">Abrindo...</p></div>');
  buscar(x.refs[dia%x.refs.length]).then(function(p){
    if(n!==vez||!t.isConnected)return;
    atual=p;
    t.querySelector(".passagens").innerHTML=(p?'<div class="passagem"><p>'+esc(p.t)+'</p><cite>'+esc(p.ref)+' · '+esc(p.v)+'</cite><div class="btn-row"><button class="btn soft" data-pal="mandar" data-k="1">Mandar para alguém</button><button class="btn soft" data-pal="ler" data-k="1">Ler o capítulo</button></div></div><p class="muted" style="margin:14px 0 0">Amanhã tem outro versículo sobre isso.</p>':'<p style="margin:14px 0">Ainda não deu para abrir a Bíblia. Tente daqui a pouco.</p>')+
      (CUIDADO[x.id]?'<div class="notice sage" style="margin-top:16px;font-size:17px">'+CUIDADO[x.id]+'</div>':'')+
      '<button class="btn soft" style="margin-top:16px" data-pal="temas">Ver outros assuntos</button>';
  });
}
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  var a=e.target.closest("[data-tema-pal]"),b=e.target.closest("[data-pal]");
  if(a)return tema(+a.dataset.temaPal);
  if(!b)return;
  if(b.dataset.pal==="temas")return temas();
  var x=b.dataset.k?atual:hoje;if(!x)return;
  if(b.dataset.pal==="mandar")return mandar(x);
  var s=document.getElementById("sala");if(s)s.remove();
  irParaVersiculo(B[x.r[0]][0],x.r[1],x.r[2]);
});
})();

// Luz de hoje: 3 perguntas do dia, jogo da memória, quem sou eu? e sala de troféus.
// Ler ou brincar acende o dia. Nada zera quando a pessoa falta, e troféu ganho não se perde.
(function(){
var MES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
var QUADRO=[["Novo Começo","eden"],["Lâmpada Acesa","sl-lampada"],["Boa Semente","semeador"],["Ele Vive","ressuscitou"],["Colheita de Rute","juizes-rute-3"],["Bom Pastor","sl-pastor"],["Mar Aberto","travessia"],["Muros de Pé","esdras-neemias-ester-2"],["Asas de Águia","isaias-5"],["Torre Forte","proverbios-2"],["Aleluia","sl-aleluia"],["Noite de Belém","nascimento"]];
var NIVEL=[["Semente","🌱",4],["Broto","🌿",10],["Fruto","🍇",20]];
var ESPECIAL=[["primeira-luz","🕯️","Primeira Luz","Acenda o primeiro dia"],["quarenta-dias","⛺","Quarenta Dias","40 dias com a Palavra"],["cem-luzes","🌟","Cem Luzes","100 dias com a Palavra"],["boa-memoria","🧠","Boa Memória","Termine 10 jogos da memória"],["que-bom-te-ver","🤗","Que Bom Te Ver","Volte depois de uma pausa"],["conheco-voce","🤔","Conheço Você","Acerte 20 vezes no Quem sou eu?"]];
var LIVRES=["eden","arca","nascimento","batismo","semeador","pastores","sl-pastor","samaritano"];

var st=document.createElement("style");
st.textContent='.luz-topo{display:flex;gap:14px;align-items:center;margin-bottom:12px}.luz-topo img{width:74px;height:92px;object-fit:cover;border-radius:14px;flex:none}.luz-topo>div{flex:1;min-width:0}.luz .btn+.btn{margin-top:10px}.luz .jb{margin:8px 0 6px}#quem>small{display:block}.pistas{margin-top:10px;padding-left:24px;font-size:18px;line-height:1.4}.pistas li+li{margin-top:6px}.rostos{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rostos button{padding:0 0 6px;border:2px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card);color:inherit;font-family:inherit;font-size:17px;cursor:pointer}#quem>.rostos{max-width:360px}.rostos span{display:block;aspect-ratio:1.05;overflow:hidden;margin-bottom:5px}.rostos img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 42%;transform:scale(1.32)}#quem .luz-mais button{min-height:54px;font-size:17px}.rostos button:disabled{opacity:.3}.revela{text-align:center;margin-top:8px}.revela img{height:300px;max-width:100%;object-fit:contain;border-radius:16px;margin-top:10px}.estr{font-size:30px;color:#D9911A}.luz-mais{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.luz-mais .toda{flex-basis:100%}.luz-mais button{flex:1;min-height:44px;border:1px solid var(--line);border-radius:14px;background:none;color:inherit;font:700 15px/1.2 inherit;font-family:inherit;cursor:pointer}'+
'.quadros{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}.quadro{text-align:center;font-size:12px;line-height:1.3}.quadro div{aspect-ratio:4/5;border-radius:14px;overflow:hidden;display:grid;place-items:center;font-size:26px;border:2px dashed var(--line)}.quadro.tem div{border:3px solid #E9A52F}.quadro img{width:100%;height:100%;object-fit:cover}.quadro b{display:block;margin-top:5px;font-size:13px}'+
'.trofeu{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.trofeu>span{font-size:26px;width:34px;text-align:center}'+
'#sala,#memoria,#quem{position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg);color:var(--ink);padding:calc(12px + env(safe-area-inset-top,0px)) 16px 32px}#sala>*,#memoria>*,#quem>*{max-width:520px;margin-left:auto;margin-right:auto}#sala h2,#memoria h2,#quem h2{margin-top:6px}.volta{display:flex;align-items:center;width:100%;min-height:44px}'+
'#memoria .btn+.btn{margin-top:12px}.cartas{display:grid;gap:8px;margin-top:12px}.carta{aspect-ratio:4/5;padding:0;border:0;border-radius:14px;overflow:hidden;background:#1F4D36 url(./img/logo-topo.webp) center/62% no-repeat;cursor:pointer}.carta img{width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block}.carta.par{outline:3px solid #E9A52F;outline-offset:-3px}.achou{min-height:28px;margin-top:10px;font-weight:800;text-align:center}';
document.head.appendChild(st);

function menos(d,n){var p=d.split("-"),x=new Date(+p[0],p[1]-1,p[2]-n);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");}
function entre(a,b){return Math.round((Date.parse(b)-Date.parse(a))/864e5);}
function D(){
  var j=P.j;
  if(!j.diario){
    j.diario={v:1,dias:{},hoje:{},mem:{n:0},trof:{},novos:[]};
    // quem já lia não começa do zero: entram os dias da sequência atual
    if(P.ult)for(var i=0;i<(P.seq||0);i++)j.diario.dias[menos(P.ult,i)]=1;
    premiar();j.diario.novos=[];
  }
  return j.diario;
}
function dias(){var h=todayStr(0);return Object.keys(P.j.diario.dias).filter(function(d){return d<=h;}).sort();}
function noMes(m){return dias().filter(function(d){return d.slice(0,7)===m;}).length;}
function premiar(){
  var d=P.j.diario,L=dias(),novo=[],conta={};
  function dar(k,v,nome){if((d.trof[k]||0)<v){d.trof[k]=v;novo.push(nome);}}
  L.forEach(function(x){var m=x.slice(0,7);conta[m]=(conta[m]||0)+1;});
  Object.keys(conta).forEach(function(m){
    NIVEL.forEach(function(n,i){if(conta[m]>=n[2])dar(m,i+1,n[1]+" "+QUADRO[+m.slice(5)-1][0]+", "+n[0]);});
  });
  [L.length>=1,L.length>=40,L.length>=100,d.mem.n>=10,L.some(function(x,i){return i>0&&entre(L[i-1],x)>=7;}),!!d.quem&&d.quem.ok>=20].forEach(function(ok,i){
    var e=ESPECIAL[i];if(ok)dar(e[0],1,e[1]+" "+e[2]);
  });
  d.novos=d.novos.concat(novo);
  return novo;
}
function acender(dia){var d=D();d.dias[dia]=1;var n=premiar();saveState();return n;}
function aceso(){return !!D().dias[todayStr(0)];}

// ---- 3 perguntas do dia, só de níveis que a pessoa já venceu
function pergunta(id){var p=id.split(":"),l=(window.PERGUNTAS||{})[p[0]];return l&&l.N[+p[1]]&&l.N[+p[1]][+p[2]];}
function doDia(){
  var d=D(),h=todayStr(0);
  if(d.hoje.d===h&&d.hoje.ids.every(pergunta))return d.hoje;
  var todas=[];
  JOGO.livros.forEach(function(l){
    var g=P.j[l.chave],n=g&&g.E?g.E.length:0;
    for(var i=0;i<n;i++)for(var k=0;k<3;k++){var id=l.id+":"+i+":"+k;if(pergunta(id))todas.push(id);}
  });
  if(todas.length<3)return null;
  // sorteio fixo pela data: reabrir o app não troca as perguntas
  var s=+h.replace(/-/g,""),ids=[];
  while(ids.length<3){s=(s*48271+11)%2147483647;ids.push(todas.splice(s%todas.length,1)[0]);}
  d.hoje={d:h,ids:ids,k:0,ok:0,fim:false};
  return d.hoje;
}
function jogarDia(){
  var t=doDia();if(!t||t.fim)return;
  JOGO.quiz(t.ids.map(pergunta),"Luz de hoje",function(ok){
    t.fim=true;var n=acender(t.d);
    JOGO.aviso("<h3>Luz acesa ✨</h3><p>Você acertou "+ok+" de 3.</p>"+premio(n),"Concluir",render);
  },{k:t.k,ok:t.ok,salvar:function(k,ok){t.k=k;t.ok=ok;saveState();},sair:render});
  // fechou o app depois da última resposta: só falta concluir
}
function premio(n){return n.length?"<p><b>🏆 Troféu novo</b><br>"+n.map(esc).join("<br>")+"</p>":"";}

// ---- jogo da memória
function baralho(n){
  var minhas=[];
  JOGO.livros.forEach(function(l){var g=P.j[l.chave];if(g&&g.E)l.FIG.forEach(function(f){if(f[2](g))minhas.push([f[0],f[1]]);});});
  var nome={};JOGO.livros.forEach(function(l){l.FIG.forEach(function(f){nome[f[0]]=f[1];});});
  misturar(minhas);
  misturar(LIVRES.slice()).forEach(function(k){if(!minhas.some(function(m){return m[0]===k;}))minhas.push([k,nome[k]]);});
  return minhas.slice(0,n);
}
function misturar(a){for(var i=a.length-1;i>0;i--){var k=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[k];a[k]=t;}return a;}
function tela(id,h){fechar(id);var t=document.createElement("div");t.id=id;t.innerHTML=h;document.body.appendChild(t);
  var foco=t.querySelector("h2")||t.querySelector("button");if(foco.tagName==="H2"){foco.tabIndex=-1;foco.style.outline="none";}foco.focus({preventScroll:true});
  return t;}
function fechar(id){var t=document.getElementById(id);if(t)t.remove();}
function memoria(){
  tela("memoria",'<button class="back volta" data-luz="sair-memoria">‹ Voltar</button><h2>Jogo da memória</h2><p class="muted" style="margin:6px 0 18px">Vire as cartas e ache as cenas iguais. Não tem pressa.</p><button class="btn" data-pares="3">Fácil: 3 pares</button><button class="btn soft" data-pares="6">Médio: 6 pares</button><button class="btn soft" data-pares="8">Difícil: 8 pares</button>');
}
function partida(n){
  var b=baralho(n),cartas=misturar(b.concat(b)),viradas=[],achados=0;
  var t=tela("memoria",'<button class="back volta" data-luz="sair-memoria">‹ Voltar</button><h2>Ache os pares</h2><div class="cartas" style="grid-template-columns:repeat('+(n===8?4:3)+',1fr)">'+cartas.map(function(_,i){return '<button class="carta" data-c="'+i+'" aria-label="Carta '+(i+1)+', virada para baixo"></button>';}).join("")+'</div><p class="achou" role="status"></p>');
  var bs=[].slice.call(t.querySelectorAll(".carta")),msg=t.querySelector(".achou");
  function mostrar(i){bs[i].innerHTML='<img src="img/'+cartas[i][0]+'.webp" alt="">';bs[i].setAttribute("aria-label",cartas[i][1]);}
  function esconder(i){bs[i].innerHTML="";bs[i].setAttribute("aria-label","Carta "+(i+1)+", virada para baixo");}
  bs.forEach(function(x,i){x.onclick=function(){
    // duas diferentes abertas: o próximo toque vira as duas de volta
    if(viradas.length===2){viradas.forEach(esconder);viradas=[];}
    if(x.innerHTML)return;
    mostrar(i);viradas.push(i);
    if(viradas.length<2)return;
    var a=viradas[0];
    if(cartas[a][0]!==cartas[i][0]){msg.textContent="Quase! Tente outra.";return;}
    bs[a].classList.add("par");x.classList.add("par");viradas=[];achados++;
    msg.textContent="✨ "+cartas[i][1];
    if(achados<n)return;
    D().mem.n++;var novos=acender(todayStr(0));
    setTimeout(function(){
      if(!t.isConnected)return;
      msg.insertAdjacentHTML("afterend",'<div class="card" style="text-align:center"><h3>Você achou todos os pares! 🎉</h3>'+premio(novos)+'<button class="btn" style="margin-top:12px" data-luz="memoria">Jogar de novo</button><button class="btn soft" data-luz="sair-memoria">Voltar</button></div>');
      t.scrollTo({top:t.scrollHeight,behavior:"smooth"});
    },700);
  };});
}

// ---- quem sou eu? três níveis; 3 pistas por personagem, da mais difícil para a mais fácil
// [figurinha, nome, mulher, onde ler, pistas]
var QNIVEL=[["🌱","Fácil"],["🌿","Médio"],["🌳","Difícil"]];
var QUEM=[[
["quem-noe","Noé",0,"Gênesis 6 a 9",["Depois de uma grande chuva, plantei uma vinha.","Uma pomba me trouxe uma folha de oliveira.","Construí uma arca e entrei nela com a minha família."]],
["jose","José",0,"Gênesis 37 a 41",["Na prisão, expliquei os sonhos de dois homens.","Fui vendido por vinte moedas de prata.","O faraó me pôs para governar o Egito, e guardei muita comida."]],
["moises","Moisés",0,"Êxodo 2 a 14",["Quando eu era bebê, fui posto num cesto na beira do rio.","Deus falou comigo no meio de uma planta em chamas.","Levei o povo de Israel para fora do Egito."]],
["juizes-rute-2","Sansão",0,"Juízes 14 a 16",["Achei mel no corpo de um leão.","Ninguém tinha cortado o meu cabelo.","Contei a Dalila o segredo da minha força."]],
["juizes-rute-3","Rute",1,"Rute 1 e 2",["Nasci na terra de Moabe.","Eu disse à minha sogra: aonde você for, eu irei.","Colhi espigas no campo de Boaz."]],
["1samuel-1","Samuel",0,"1 Samuel 1 a 3",["Quando menino, eu servia a Deus com o sacerdote Eli.","De noite, Deus me chamou, e eu disse: estou aqui.","Minha mãe, Ana, pediu a Deus um filho, e eu nasci."]],
["1samuel-2","Davi",0,"1 Samuel 16 e 17",["Eu tocava harpa para o rei Saul.","Eu cuidava das ovelhas do meu pai, em Belém.","Venci o gigante Golias com uma pedra."]],
["esdras-neemias-ester-3","Ester",1,"Ester 2 a 8",["Perdi meus pais, e Mardoqueu cuidou de mim.","O rei me fez rainha no lugar de Vasti.","Pedi ao rei que salvasse a vida do meu povo."]],
["lamentacoes-daniel-3","Daniel",0,"Daniel 1 e 6",["Pedi para comer só legumes e beber água.","Eu orava três vezes por dia, mesmo quando era proibido.","Fui jogado na cova dos leões, e Deus me guardou."]],
["profetas1-3","Jonas",0,"Jonas 1 e 2",["Entrei num navio para fugir de Deus.","Fui jogado no mar no meio da tempestade.","Fiquei três dias dentro de um grande peixe."]],
["quem-abraao","Abraão",0,"Gênesis 12, 15 e 21",["Deus me mandou sair da minha terra.","Deus me disse: conte as estrelas; assim será a sua família.","Eu tinha cem anos quando meu filho Isaque nasceu."]],
["quem-miria","Miriã",1,"Êxodo 15 e Números 12 e 26",["Fiquei sete dias fora do acampamento, e o povo me esperou.","Arão e Moisés são meus irmãos.","Depois que atravessamos o mar, toquei tamborim e dancei."]],
["quem-arao","Arão",0,"Êxodo 4 e 28, e Números 17",["A minha vara deu flores e amêndoas.","Eu falava ao povo no lugar do meu irmão Moisés.","Deus escolheu a mim e aos meus filhos para sermos sacerdotes."]],
["quem-raabe","Raabe",1,"Josué 2 e 6",["Escondi dois homens no telhado, no meio do linho.","Eu e a minha família fomos salvos em Jericó.","Amarrei um cordão vermelho na janela."]],
["quem-gideao","Gideão",0,"Juízes 6 e 7",["Eu malhava o trigo escondido dos midianitas.","Espremi a lã e enchi uma tigela de água.","Deus venceu a guerra com os meus trezentos homens."]],
["quem-ana","Ana",1,"1 Samuel 1 e 2",["Orei em silêncio, e o sacerdote Eli me entendeu mal.","Todo ano eu fazia uma túnica pequena para o meu filho.","Pedi um filho a Deus, e dei a ele o nome de Samuel."]],
["quem-maria","Maria",1,"Lucas 1 e 2",["Fiquei uns três meses na casa de Isabel.","O anjo Gabriel veio falar comigo em Nazaré.","Coloquei meu bebê, Jesus, numa manjedoura."]],
["quem-jose-nazare","José de Nazaré",0,"Mateus 1, 2 e 13",["Um anjo falou comigo em sonho.","De noite, fugi para o Egito com o menino e a mãe dele.","Eu era carpinteiro e me casei com Maria."]],
["quem-zaqueu","Zaqueu",0,"Lucas 19",["Eu era rico e chefe dos cobradores de impostos.","Dei aos pobres metade do que eu tinha.","Subi numa árvore para ver Jesus passar."]],
["quem-pedro","Pedro",0,"Mateus 14 e 26, e Atos 12",["Um anjo me acordou e me tirou da prisão.","Saí do barco e andei sobre as águas.","Antes de o galo cantar, eu disse três vezes que não conhecia Jesus."]],
["quem-tome","Tomé",0,"João 11, 14 e 20",["Também me chamavam de Dídimo.","Perguntei a Jesus: como podemos saber o caminho?","Eu disse que só ia acreditar se visse as marcas nas mãos de Jesus."]],
["quem-bartimeu","Bartimeu",0,"Marcos 10",["Eu ficava sentado perto do caminho, em Jericó, pedindo esmola.","Joguei a minha capa e fui até Jesus.","Eu era cego, e Jesus me fez ver."]]
],[
["1reis-1","Salomão",0,"1 Reis 3 a 6",["Duas mulheres me pediram para decidir de quem era um bebê.","Construí o templo do Senhor.","Pedi a Deus sabedoria para governar o povo."]],
["1reis-3","Elias",0,"1 Reis 17 e 18, e 2 Reis 2",["Os corvos me traziam pão e carne.","Orei no monte Carmelo, e caiu fogo do céu.","Subi ao céu num redemoinho, e apareceu um carro de fogo."]],
["quem-josue","Josué",0,"Josué 1, 6 e 10",["Eu era o ajudante de Moisés.","Falei com Deus, e o sol parou no céu.","O povo gritou, e o muro de Jericó caiu."]],
["jo-1","Jó",0,"Jó 1, 2 e 42",["Eu tinha sete mil ovelhas e três mil camelos.","Perdi meus filhos, meus bens e a saúde.","Orei por meus amigos, e Deus me deu o dobro do que eu tinha."]],
["esdras-neemias-ester-2","Neemias",0,"Neemias 1 a 6",["Eu era copeiro do rei: cuidava da bebida dele.","Pedi ao rei para ir reconstruir a cidade dos meus pais.","Em 52 dias, o muro de Jerusalém ficou pronto."]],
["quem-jeremias","Jeremias",0,"Jeremias 1, 36 e 38",["Eu disse a Deus que era muito jovem para falar.","Baruque escreveu num rolo o que eu dizia.","Fui jogado numa cisterna e afundei na lama."]],
["ezequiel-3","Ezequiel",0,"Ezequiel 1, 3 e 37",["Tive visões de Deus perto do rio Quebar.","Comi um rolo, e era doce como mel.","Vi um vale cheio de ossos, e eles voltaram a viver."]],
["quem-joao-batista","João Batista",0,"Lucas 1 e Marcos 1",["Um anjo avisou meu pai, Zacarias, que eu ia nascer.","Eu comia gafanhotos e mel silvestre.","Batizei Jesus no rio Jordão."]],
["quem-lazaro","Lázaro",0,"João 11",["Eu era de Betânia e fiquei doente.","Marta e Maria são minhas irmãs.","Jesus me chamou, e eu saí vivo do túmulo."]],
["quem-paulo","Paulo",0,"Atos 9, 16 e 18",["Meu trabalho era fazer tendas.","À meia-noite, na prisão, cantei a Deus com Silas.","Perto de Damasco, uma luz do céu brilhou ao meu redor."]],
["quem-rebeca","Rebeca",1,"Gênesis 24 e 25",["Eu sou mãe de dois irmãos gêmeos.","Dei água a um viajante e a todos os camelos dele.","Saí da minha terra para me casar com Isaque, filho de Abraão."]],
["quem-marta","Marta",1,"Lucas 10 e João 11",["Eu disse a Jesus: creio que tu és o Cristo.","Eu fazia o serviço da casa enquanto minha irmã ouvia Jesus.","Maria e Lázaro são meus irmãos."]],
["quem-calebe","Calebe",0,"Números 13 e Josué 14",["Com oitenta e cinco anos, eu ainda tinha força para lutar.","Josué me deu a cidade de Hebrom.","Fui espiar a terra e disse ao povo: nós vamos vencer!"]],
["quem-balaao","Balaão",0,"Números 22 a 24",["Em vez de amaldiçoar o povo, eu abençoei três vezes.","O rei Balaque me chamou para amaldiçoar Israel.","A minha jumenta falou comigo."]],
["quem-debora","Débora",1,"Juízes 4 e 5",["Baraque só quis ir para a guerra se eu fosse junto.","Depois da vitória, cantei um cântico a Deus.","Eu julgava o povo debaixo de uma palmeira."]],
["quem-jonatas","Jônatas",0,"1 Samuel 14, 18 e 20",["Com um só ajudante, fui enfrentar os filisteus.","Atirei flechas para avisar um amigo do perigo.","Sou filho de Saul e dei a minha capa a Davi, meu grande amigo."]],
["quem-eliseu","Eliseu",0,"1 Reis 19, e 2 Reis 2 e 5",["Eu arava a terra com bois quando um profeta me chamou.","Mandei um comandante se lavar sete vezes no rio Jordão.","Peguei o manto que caiu de Elias."]],
["quem-naama","Naamã",0,"2 Reis 5",["Eu era comandante do exército da Síria.","Uma menina que servia na minha casa falou de um profeta.","Mergulhei sete vezes no Jordão, e a lepra sumiu."]],
["quem-esdras","Esdras",0,"Esdras 7 e 8, e Neemias 8",["Eu era escriba e vim da Babilônia.","Perto da água, pedi um jejum para Deus guardar a nossa viagem.","De um lugar alto de madeira, li a Lei para todo o povo."]],
["quem-nabucodonosor","Nabucodonosor",0,"Daniel 2 a 4",["Por um tempo, comi capim como os bois.","Sonhei com uma grande estátua, e Daniel explicou.","Mandei jogar três homens na fornalha de fogo."]],
["quem-mateus","Mateus",0,"Mateus 9, Marcos 2 e Lucas 5",["Também me chamavam de Levi.","Dei um grande jantar para Jesus na minha casa.","Eu cobrava impostos, e Jesus me disse: siga-me."]],
["quem-nicodemos","Nicodemos",0,"João 3, 7 e 19",["Levei mirra e aloés para o corpo de Jesus.","Perguntei a Jesus: como alguém velho pode nascer de novo?","Fui conversar com Jesus de noite."]],
["quem-maria-madalena","Maria Madalena",1,"Lucas 8 e João 20",["Jesus me libertou de sete demônios.","No jardim, pensei que Jesus era o jardineiro.","Contei aos discípulos: eu vi o Senhor!"]],
["quem-estevao","Estêvão",0,"Atos 6 e 7",["Fui um dos sete escolhidos para ajudar as viúvas.","Viram o meu rosto parecido com o de um anjo.","Jogaram pedras em mim, e pedi a Deus que perdoasse."]]
],[
["juizes-rute-1","Otniel (Otoniel)",0,"Juízes 1 e 3",["Calebe me deu sua filha Acsa em casamento.","Depois que libertei Israel, a terra teve quarenta anos de paz.","Fui o primeiro juiz de Israel."]],
["quem-mefibosete","Mefibosete",0,"2 Samuel 4 e 9",["Eu tinha cinco anos quando caí e machuquei os pés.","Sou filho de Jônatas e neto do rei Saul.","Davi me chamou para comer sempre à mesa dele."]],
["1reis-2","Rainha de Sabá",1,"1 Reis 10",["Viajei com camelos, ouro e especiarias.","Fiz perguntas difíceis a um rei muito sábio.","Visitei Salomão e vi que não me contaram nem a metade."]],
["2reis-2","Joás",0,"2 Reis 11 e 12",["Minha tia Jeoseba me salvou quando eu era pequeno.","Fiquei seis anos escondido no templo.","Comecei a reinar com sete anos."]],
["2cronicas-3","Josias",0,"2 Crônicas 34 e 35",["Comecei a reinar com oito anos.","No meu tempo, acharam o livro da Lei no templo.","Mandei todo o povo celebrar a Páscoa."]],
["2cronicas-2","Josafá",0,"2 Crônicas 20",["Um exército enorme veio, e chamei o povo para jejuar.","Orei assim: não sabemos o que fazer, mas olhamos para ti.","Pus cantores na frente do exército para louvar a Deus."]],
["isaias-2","Isaías",0,"Isaías 6",["Vi o Senhor num trono alto, no ano em que o rei Uzias morreu.","Um serafim me trouxe uma brasa do altar.","Deus perguntou quem iria, e eu disse: envia-me."]],
["cartas2-2","Timóteo",0,"Atos 16, 1 Timóteo 4 e 2 Timóteo 1",["Meu pai era grego, e minha mãe, judia.","Minha avó Loide e minha mãe, Eunice, tinham muita fé.","Paulo me escreveu: ninguém despreze você por ser jovem."]],
["cartas2-3","Onésimo",0,"Filemom",["Paulo me chamou de filho quando estava preso.","Eu era escravo, e Paulo pediu que me recebessem como se fosse ele.","Voltei para Filemom como irmão amado."]],
["apocalipse-1","João",0,"Marcos 1 e Apocalipse 1 e 21",["Eu arrumava as redes no barco com meu irmão Tiago.","Escrevi para sete igrejas.","Na ilha de Patmos, tive visões e escrevi um livro."]],
["quem-nata","Natã",0,"2 Samuel 7 e 12, e 1 Reis 1",["Ajudei a ungir Salomão como rei.","Levei a Davi o recado de Deus sobre construir o templo.","Contei a Davi a história de um homem pobre e sua ovelhinha."]],
["quem-ezequias","Ezequias",0,"2 Reis 18 a 20",["Quebrei a serpente de bronze que Moisés tinha feito.","Abri uma carta diante de Deus, no templo.","Fiquei doente, e Deus me deu mais quinze anos de vida."]],
["quem-baruque","Baruque",0,"Jeremias 32 e 36",["Guardei uma escritura num vaso de barro.","Li um rolo para o povo no templo.","Escrevi tudo o que o profeta Jeremias me ditou."]],
["quem-ebede-meleque","Ebede-Meleque",0,"Jeremias 38 e 39",["Deus prometeu me salvar, porque confiei nele.","Eu era etíope e trabalhava no palácio do rei.","Tirei Jeremias da cisterna com cordas e panos velhos."]],
["quem-amos","Amós",0,"Amós 1, 7 e 8",["Deus me mostrou um cesto de frutas maduras.","Eu cuidava do gado e colhia figos silvestres.","Eu era pastor em Tecoa, e Deus me mandou falar a Israel."]],
["quem-habacuque","Habacuque",0,"Habacuque 1 a 3",["Perguntei: até quando, Senhor, vou clamar?","Deus me mandou escrever a visão em tábuas.","Eu disse: mesmo sem figos e sem uvas, vou me alegrar no Senhor."]],
["quem-isabel","Isabel",1,"Lucas 1",["Passei cinco meses sem sair de casa.","Quando Maria chegou, o bebê pulou na minha barriga.","Já em idade avançada, tive um filho: João Batista."]],
["quem-lidia","Lídia",1,"Atos 16",["Eu era da cidade de Tiatira.","Convidei Paulo e os amigos dele para ficar na minha casa.","Eu vendia tecido de púrpura."]],
["quem-priscila","Priscila",1,"Atos 18 e Romanos 16",["Tive que sair de Roma por ordem de Cláudio.","Paulo disse que arrisquei a vida por ele.","Áquila e eu fazíamos tendas."]],
["quem-apolo","Apolo",0,"Atos 18 e 1 Coríntios 3",["Nasci em Alexandria e conhecia bem as Escrituras.","Um casal me explicou melhor o caminho de Deus.","Paulo disse: eu plantei, e ele regou. Quem regou fui eu."]],
["quem-tito","Tito",0,"Gálatas 2, 2 Coríntios 7 e Tito 1",["Eu era grego e fui com Paulo a Jerusalém.","A minha chegada consolou Paulo.","Paulo me deixou na ilha de Creta para cuidar das igrejas."]],
["quem-epafrodito","Epafrodito",0,"Filipenses 2 e 4",["Fiquei aflito porque meus amigos souberam que eu estava doente.","Paulo me chamou de irmão e companheiro de lutas.","Levei a Paulo o presente da igreja de Filipos."]]
]];
function nomeQuem(q){return (q[1].indexOf("Rainha")===0?"a ":"")+q[1];}
var falando=false; // quem tocou em Ouvir continua ouvindo nas próximas partidas
function nomeFalado(q){return nomeQuem(q).replace(/ \(.*\)/,"");}
function quem(){
  travar(400);
  var nv=(D().quem&&D().quem.nv)||0;
  tela("quem",'<button class="back volta" data-luz="sair-quem">‹ Voltar</button><h2>Quem sou eu?</h2><p class="muted" style="margin:6px 0 18px">Descubra o personagem pelas pistas. Com menos pistas, você ganha mais estrelas.</p>'+QNIVEL.map(function(n,i){
    return '<button class="btn'+(i===nv?"":" soft")+'" style="margin-top:12px"'+(i>nv?" disabled":"")+' data-qn="'+i+'">'+(i>nv?"🔒":n[0])+" "+n[1]+'</button>'+(i===nv+1?'<p class="muted" style="margin:6px 0 0;text-align:center">Acerte 3 de 5 no '+QNIVEL[nv][1]+' para abrir.</p>':"");
  }).join(""));
}
function partidaQuem(nivel){
  var d=D(),ult=(d.quem&&d.quem.ult)||[],todos=QUEM[nivel],k=0,estrelas=0,acertos=0;
  // quem saiu nas últimas partidas fica para o fim da fila
  var fila=misturar(todos.slice()).sort(function(a,b){return (ult.indexOf(a[1])>=0)-(ult.indexOf(b[1])>=0);}).slice(0,5);
  function rodada(){
    var q=fila[k],pistas=1,errei=[],outros=misturar(todos.filter(function(x){return x!==q;}));
    // homem com homem e mulher com mulher, para o desenho não entregar a resposta
    outros.sort(function(a,b){return (b[2]===q[2])-(a[2]===q[2]);});
    var op=misturar([q].concat(outros.slice(0,3)));
    function ler(recado){
      falando=true;
      falarTexto([typeof recado==="string"?recado:"Quem sou eu?"].concat(q[4].slice(0,pistas),"Toque na figurinha.",op.filter(function(x){return errei.indexOf(x)<0;}).map(function(x){return nomeFalado(x)+".";})));
    }
    function desenhar(recado){
      var t=tela("quem",'<button class="back volta" data-luz="sair-quem">‹ Voltar</button><small class="muted">'+QNIVEL[nivel].join(" ")+' · Personagem '+(k+1)+' de '+fila.length+' · ★ '+estrelas+'</small><h2>Quem sou eu?</h2>'+
        '<ol class="pistas">'+q[4].slice(0,pistas).map(function(p){return "<li>"+p+"</li>";}).join("")+'</ol><p class="achou" role="status">'+(recado||"")+'</p>'+
        '<div class="rostos">'+op.map(function(x,i){return '<button data-q="'+i+'"'+(errei.indexOf(x)>=0?" disabled":"")+'><span><img src="img/'+x[0]+'.webp" alt=""></span><b>'+x[1]+'</b></button>';}).join("")+'</div>'+
        '<div class="luz-mais">'+(window.falarTexto?'<button data-f="ouvir">🔊 Ouvir</button>':"")+(pistas<3?'<button data-f="mais">Mais uma pista</button>':"")+'</div>');
      travar(400);
      if(falando)ler(recado);
      t.querySelectorAll("[data-q]").forEach(function(b){b.onclick=function(){
        var x=op[+b.dataset.q];
        if(x===q)return fim(4-pistas);
        errei.push(x);
        if(pistas===3)return fim(0);
        pistas++;desenhar("Não é "+nomeQuem(x)+". Veja mais uma pista.");
      };});
      var o=t.querySelector("[data-f=ouvir]"),m=t.querySelector("[data-f=mais]");
      if(o)o.onclick=ler;
      if(m)m.onclick=function(){pistas++;desenhar();};
    }
    function fim(n){
      estrelas+=n;if(n)acertos++;k++;
      var t=tela("quem",'<button class="back volta" data-luz="sair-quem">‹ Voltar</button><div class="card revela"><h2>'+(n?"Isso! ":"")+"Eu sou "+nomeQuem(q)+'</h2><img src="img/'+q[0]+'.webp" alt=""><p class="estr">'+"★".repeat(n)+"☆".repeat(3-n)+'</p><p class="muted">A história está em '+q[3]+'.</p><button class="btn" style="margin-top:14px">'+(k<fila.length?"Próximo":"Ver resultado")+'</button></div>');
      travar(400);
      if(falando)falarTexto([(n?"Isso! ":"")+"Eu sou "+nomeFalado(q)+"."]);
      t.querySelector(".btn").onclick=function(){k<fila.length?rodada():resultado();};
    }
    desenhar();
  }
  function resultado(){
    d=D();var antes=d.quem||{n:0,ok:0},nv=antes.nv||0,abriu=nivel===nv&&nv<2&&acertos>=3;
    d.quem={n:antes.n+1,ok:antes.ok+acertos,nv:abriu?nv+1:nv,ult:fila.map(function(q){return q[1];}).concat(ult).slice(0,15)};
    var novos=acender(todayStr(0)),prox=abriu?nivel+1:nivel;
    var t=tela("quem",'<button class="back volta" data-luz="sair-quem">‹ Voltar</button><div class="card revela"><h2>Você acertou '+acertos+' de '+fila.length+'</h2><p class="estr">★ '+estrelas+' de '+fila.length*3+'</p>'+(abriu?'<p><b>'+QNIVEL[prox].join(" ")+' aberto!</b></p>':"")+premio(novos)+'<button class="btn" style="margin-top:14px" data-f="ir">'+(abriu?"Jogar o "+QNIVEL[prox][1]:"Jogar de novo")+'</button><button class="btn soft" style="margin-top:12px" data-luz="quem">Escolher o nível</button></div>');
    t.querySelector("[data-f=ir]").onclick=function(){partidaQuem(prox);};
    if(falando)falarTexto(["Você acertou "+acertos+" de "+fila.length+"."].concat(abriu?["Nível "+QNIVEL[prox][1]+" aberto!"]:[]));
  }
  rodada();
}

// ---- sala de troféus
function sala(){
  var d=D(),ano=todayStr(0).slice(0,4),L=dias(),agora=todayStr(0).slice(0,7);
  d.novos=[];saveState();
  tela("sala",'<button class="back volta" data-luz="sair-sala">‹ Voltar</button><h2>Sala de troféus</h2><p style="margin:6px 0 4px"><b>Dias com a Palavra: '+L.length+'</b></p><p class="muted">Cada mês tem um quadro. '+NIVEL.map(function(n){return n[1]+" "+n[0]+": "+n[2]+" dias";}).join(", ")+'. Não precisam ser dias seguidos.</p>'+
    '<h3 style="margin-top:18px">Quadros de '+ano+'</h3><div class="quadros">'+QUADRO.map(function(q,i){
      var m=ano+"-"+String(i+1).padStart(2,"0"),n=d.trof[m]||0;
      return '<div class="quadro'+(n?" tem":"")+'"><div>'+(n?'<img src="img/'+q[1]+'.webp" alt="">':'🖼️')+'</div><b>'+q[0]+'</b><span class="muted">'+MES[i]+'<br>'+(n?NIVEL[n-1][1]+" "+NIVEL[n-1][0]:m===agora?noMes(m)+" de 4 dias":m<agora?"":"Ainda por vir")+'</span></div>';
    }).join("")+'</div>'+antigos(ano)+
    '<h3 style="margin-top:18px">Troféus especiais</h3>'+ESPECIAL.map(function(e){return '<div class="trofeu"><span>'+(d.trof[e[0]]?e[1]:"🔒")+'</span><div><b>'+e[2]+'</b><br><small class="muted">'+e[3]+'</small></div></div>';}).join("")+
    '<h3 style="margin-top:22px">Conquistas da leitura</h3>'+conquistas());
}
function antigos(ano){
  var L=Object.keys(D().trof).filter(function(k){return /^\d{4}-/.test(k)&&k.slice(0,4)<ano;}).sort().reverse();
  return L.length?'<h3 style="margin-top:18px">Outros anos</h3>'+L.map(function(k){var q=QUADRO[+k.slice(5)-1],n=NIVEL[D().trof[k]-1];return '<div class="trofeu"><span>'+n[1]+'</span><div><b>'+q[0]+'</b><br><small class="muted">'+MES[+k.slice(5)-1]+' de '+k.slice(0,4)+', '+n[0]+'</small></div></div>';}).join(""):"";
}

// ---- cartão da tela inicial
window.luzHoje=function(){
  var d=D(),h=todayStr(0);
  // a leitura concluída também acende o dia
  if(P.ult&&P.ult<=h&&!d.dias[P.ult])acender(P.ult);
  var m=h.slice(0,7),q=QUADRO[+m.slice(5)-1],n=noMes(m),alvo=NIVEL.filter(function(x){return n<x[2];})[0],t=doDia(),feito=aceso();
  return '<section class="card luz"><div class="luz-topo"><img src="img/'+q[1]+'.webp" alt=""><div><h3>'+(feito?"Luz acesa ✅":"✨ Luz de hoje")+'</h3><p class="muted">'+(feito?"Até amanhã, se Deus quiser.":"Leia ou brinque um pouquinho para acender.")+'</p><div class="jb"><i style="width:'+(alvo?n/alvo[2]*100:100)+'%"></i></div><small class="muted">'+(alvo?q[0]+": "+n+" de "+alvo[2]+" dias para "+alvo[1]+" "+alvo[0]:q[0]+": quadro completo 🍇")+'</small></div></div>'+
    (d.novos.length?'<p style="font-weight:800;margin-bottom:12px">🏆 Troféu novo: '+esc(d.novos[d.novos.length-1])+'</p>':'')+
    (t&&!t.fim?'<button class="btn" data-luz="perguntas">'+(t.k?"Continuar as 3 perguntas":"Responder 3 perguntas")+'</button>':'')+
    '<div class="luz-mais"><button class="toda" data-luz="quem">🤔 Quem sou eu?</button><button data-luz="memoria">🧠 Memória</button><button data-luz="sala">🏆 Troféus</button></div></section>';
};
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  var p=e.target.closest("[data-pares]");if(p)return partida(+p.dataset.pares);
  var v=e.target.closest("[data-qn]");if(v)return partidaQuem(+v.dataset.qn);
  var b=e.target.closest("[data-luz]");if(!b)return;
  var a=b.dataset.luz;
  if(a==="perguntas")jogarDia();
  else if(a==="memoria")memoria();else if(a==="quem")quem();
  else if(a==="sala")sala();
  else{if(a==="sair-quem"&&window.calarTexto)calarTexto();fechar(a.slice(5));render();}
});
window.acenderDia=acender;
})();

// Luz de hoje: 3 perguntas do dia, jogo da memória e sala de troféus.
// Ler ou brincar acende o dia. Nada zera quando a pessoa falta, e troféu ganho não se perde.
(function(){
var MES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
var QUADRO=[["Novo Começo","eden"],["Lâmpada Acesa","sl-lampada"],["Boa Semente","semeador"],["Ele Vive","ressuscitou"],["Colheita de Rute","juizes-rute-3"],["Bom Pastor","sl-pastor"],["Mar Aberto","travessia"],["Muros de Pé","esdras-neemias-ester-2"],["Asas de Águia","isaias-5"],["Torre Forte","proverbios-2"],["Aleluia","sl-aleluia"],["Noite de Belém","nascimento"]];
var NIVEL=[["Semente","🌱",4],["Broto","🌿",10],["Fruto","🍇",20]];
var ESPECIAL=[["primeira-luz","🕯️","Primeira Luz","Acenda o primeiro dia"],["quarenta-dias","⛺","Quarenta Dias","40 dias com a Palavra"],["cem-luzes","🌟","Cem Luzes","100 dias com a Palavra"],["boa-memoria","🧠","Boa Memória","Termine 10 jogos da memória"],["que-bom-te-ver","🤗","Que Bom Te Ver","Volte depois de uma pausa"]];
var LIVRES=["eden","arca","nascimento","batismo","semeador","pastores","sl-pastor","samaritano"];

var st=document.createElement("style");
st.textContent='.luz-topo{display:flex;gap:14px;align-items:center;margin-bottom:12px}.luz-topo img{width:74px;height:92px;object-fit:cover;border-radius:14px;flex:none}.luz-topo>div{flex:1;min-width:0}.luz .btn+.btn{margin-top:10px}.luz .jb{margin:8px 0 6px}.luz-mais{display:flex;gap:10px;margin-top:10px}.luz-mais button{flex:1;min-height:44px;border:1px solid var(--line);border-radius:14px;background:none;color:inherit;font:700 15px/1.2 inherit;font-family:inherit;cursor:pointer}'+
'.quadros{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}.quadro{text-align:center;font-size:12px;line-height:1.3}.quadro div{aspect-ratio:4/5;border-radius:14px;overflow:hidden;display:grid;place-items:center;font-size:26px;border:2px dashed var(--line)}.quadro.tem div{border:3px solid #E9A52F}.quadro img{width:100%;height:100%;object-fit:cover}.quadro b{display:block;margin-top:5px;font-size:13px}'+
'.trofeu{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.trofeu>span{font-size:26px;width:34px;text-align:center}'+
'#sala,#memoria{position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg);color:var(--ink);padding:calc(12px + env(safe-area-inset-top,0px)) 16px 32px}#sala>*,#memoria>*{max-width:520px;margin-left:auto;margin-right:auto}#sala h2,#memoria h2{margin-top:6px}.volta{display:flex;align-items:center;width:100%;min-height:44px}'+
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
  [L.length>=1,L.length>=40,L.length>=100,d.mem.n>=10,L.some(function(x,i){return i>0&&entre(L[i-1],x)>=7;})].forEach(function(ok,i){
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
function premio(n){return n.length?"<p><b>🏆 Troféu novo</b><br>"+n.join("<br>")+"</p>":"";}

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
function tela(id,h){fechar(id);var t=document.createElement("div");t.id=id;t.innerHTML=h;document.body.appendChild(t);return t;}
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
    (d.novos.length?'<p style="font-weight:800;margin-bottom:12px">🏆 Troféu novo: '+d.novos[d.novos.length-1]+'</p>':'')+
    (t&&!t.fim?'<button class="btn" data-luz="perguntas">'+(t.k?"Continuar as 3 perguntas":"Responder 3 perguntas")+'</button>':'')+
    '<div class="luz-mais"><button data-luz="memoria">🧠 Memória</button><button data-luz="sala">🏆 Troféus</button></div></section>';
};
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  var p=e.target.closest("[data-pares]");if(p)return partida(+p.dataset.pares);
  var b=e.target.closest("[data-luz]");if(!b)return;
  var a=b.dataset.luz;
  if(a==="perguntas")jogarDia();
  else if(a==="memoria")memoria();
  else if(a==="sala")sala();
  else{fechar(a==="sair-sala"?"sala":"memoria");render();}
});
})();

(function(){
var N=[
[["Em que dia Deus criou o ser humano?","Sexto","Quarto","Sétimo"],["De que Deus formou o homem?","Do pó da terra","Da água","De uma árvore"],["Quem enganou Eva?","A serpente","O corvo","O leão"]],
[["Quem matou Abel?","Caim","Sete","Lameque"],["Quem viveu mais anos?","Matusalém","Adão","Enoque"],["Quem construiu a arca?","Noé","Abrão","Ló"]],
[["Quantos dias durou a chuva do dilúvio?","40","7","100"],["Que ave voltou com uma folha de oliveira?","A pomba","O corvo","A águia"],["Qual foi o sinal da aliança com Noé?","O arco-íris","Uma estrela","O fogo"]],
[["Qual torre os homens começaram a construir?","Babel","Siloé","Davi"],["Para qual terra Abrão foi?","Canaã","Babilônia","Moabe"],["Como se chamava a esposa de Abrão?","Sarai","Rebeca","Raquel"]],
[["Que região Ló escolheu?","A planície do Jordão","O monte Sinai","O Egito"],["Quem era rei de Salém e sacerdote?","Melquisedeque","Abimeleque","Faraó"],["Com o que Deus comparou a descendência de Abrão em Gênesis 15?","Estrelas","Árvores","Peixes"]]];
N.push.apply(N,[[["Quem era a mãe de Ismael?", "Agar", "Sara", "Rebeca"], ["Que novo nome Deus deu a Abrão?", "Abraão", "Israel", "Isaque"], ["Quem riu ao ouvir que teria um filho já idosa?", "Sara", "Agar", "Raquel"]], [["Em que se transformou a mulher de Ló?", "Estátua de sal", "Pedra", "Árvore"], ["Como se chamou o filho de Abraão e Sara?", "Isaque", "Ismael", "Jacó"], ["Que rei de Gerar mandou buscar Sara?", "Abimeleque", "Faraó", "Melquisedeque"]], [["Para que região Abraão levou Isaque?", "Moriá", "Gósen", "Edom"], ["Onde Sara foi sepultada?", "Caverna de Macpela", "Betel", "Siquém"], ["Quem deu água ao servo e aos camelos?", "Rebeca", "Raquel", "Lia"]], [["Por que comida Esaú vendeu a primogenitura?", "Guisado de lentilhas", "Pão com mel", "Figos"], ["Quem era o irmão gêmeo de Jacó?", "Esaú", "José", "Labão"], ["Quem abençoou Jacó pensando ser Esaú?", "Isaque", "Abraão", "Labão"]], [["Com o que Jacó sonhou?", "Uma escada", "Uma arca", "Uma torre"], ["Que nome Jacó deu àquele lugar?", "Betel", "Babel", "Salém"], ["Quantos anos Jacó combinou trabalhar por Raquel?", "7", "3", "12"]], [["Quem perseguiu Jacó quando ele partiu?", "Labão", "Esaú", "Faraó"], ["Que novo nome Jacó recebeu?", "Israel", "Judá", "Abraão"], ["Quem abraçou Jacó no reencontro?", "Esaú", "Labão", "Isaque"]], [["Como se chamava a filha de Jacó?", "Diná", "Tamar", "Lia"], ["Quem morreu depois de dar à luz Benjamim?", "Raquel", "Lia", "Rebeca"], ["Por qual outro nome Esaú é conhecido?", "Edom", "Moabe", "Amom"]], [["O que Jacó fez especialmente para José?", "Uma túnica", "Um anel", "Uma harpa"], ["Quem era a nora de Judá?", "Tamar", "Diná", "Rute"], ["Quem comprou José no Egito?", "Potifar", "Abimeleque", "Labão"]], [["José interpretou os sonhos do copeiro e de quem?", "Do padeiro", "Do pastor", "Do carcereiro"], ["Quantas vacas gordas Faraó viu no sonho?", "7", "10", "12"], ["Que irmão ficou preso no Egito?", "Simeão", "Rúben", "Judá"]], [["Que irmão foi levado na segunda viagem?", "Benjamim", "Levi", "Dã"], ["O que José mandou esconder no saco de Benjamim?", "Um copo de prata", "Uma túnica", "Um cajado"], ["Quem chorou e se revelou aos irmãos?", "José", "Judá", "Rúben"]], [["Em que terra a família de Jacó foi morar?", "Gósen", "Canaã", "Midiã"], ["Quantos filhos de José Jacó abençoou?", "2", "3", "12"], ["Quem recebeu a mão direita de Jacó?", "Efraim", "Manassés", "Benjamim"]], [["Que filho de Jacó é comparado a um leão?", "Judá", "Levi", "José"], ["Onde Jacó foi sepultado?", "Caverna de Macpela", "Egito", "Betel"], ["José disse que Deus transformou o mal em quê?", "Bem", "Silêncio", "Castigo"]]]);
var R=[["Como se chamava o filho de Adão nascido depois da morte de Abel?","Sete","Enos","Cam"],["Em que montes a arca parou?","Ararate","Sinai","Carmelo"],["Quem era o pai de Abrão?","Terá","Naor","Harã"],["Qual destes era filho de Noé?","Sem","Ló","Isaque"],["Como se chamava o jardim?","Éden","Getsêmani","Gerar"]];
var PT=[[680,2470],[940,2350],[700,2190],[690,2050],[960,1750],[1120,1610],[890,1520],[600,1485],[370,1410],[620,1290],[760,1190],[360,930],[380,790],[640,710],[890,600],[660,470],[850,320]];
var W=[[[800,2420]],[[950,2270],[830,2210]],[[560,2140],[620,2080]],[[750,2040],[900,1950],[1040,1870]],[[1040,1690]],[[1030,1540]],[[740,1505]],[[460,1470]],[[420,1350],[540,1305]],[[720,1260]],[[830,1130],[700,1030],[480,990]],[[280,870],[300,820]],[[430,750],[540,730]],[[760,690],[880,640]],[[960,560],[800,510]],[[640,420],[760,350]],[[900,290]]];

var FIG=[["eden","Jardim do Éden",function(g){return g.E.length>=1}],["arca","Arca de Noé",function(g){return g.E.length>=9}],["jose","José no Egito",function(g){return g.fim}]];
var tela,andando=false;
function G(){P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""};return P.j.jogo=P.j.jogo||{E:[],ganhas:0,fim:false,menina:false};}
function total(){return G().E.reduce(function(a,b){return a+b},0)+G().ganhas;}
function lido(c){return !!(P.j&&P.j.lidos["0-"+c]);}
function caps(i){return [1,2,3].map(function(x){return i*3+x}).filter(function(c){return c<=50});}
function q(s){return tela.querySelector(s);}
var andou=0;
var st=document.createElement("style");
st.textContent='#jogo{position:fixed;inset:0;z-index:50;overflow:auto;background:#173527;color:#fff}#jogo header{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#1F4D36;border-bottom:3px solid #E9A52F}#jogo header button{min-height:38px;border:2px solid #fff;border-radius:10px;background:none;color:#fff;padding:0 10px}#jmapa{position:relative;max-width:520px;margin:0 auto}#jmapa img{display:block;width:100%}#jmapa svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}#jmapa .n,#jmapa .tr{position:absolute;z-index:2;transform:translate(-50%,-50%);border:3px solid #fff;border-radius:50%;background:#8a5a2b;color:#fff;width:38px;height:38px;font-weight:700;padding:0}#jmapa .ok{background:#E9A52F}#jmapa .at{background:#fff;color:#1F4D36;box-shadow:0 0 0 7px #ffffff80}#jmapa .tr{width:52px;height:52px;font-size:28px}#jmapa .e{position:absolute;left:50%;top:-18px;transform:translateX(-50%);white-space:nowrap;font-size:14px;text-shadow:0 1px 3px #000;color:#ffd54a}#jd{width:min(92vw,380px);border:4px solid #E9A52F;border-radius:20px;background:#FFFDF8;color:#173527;padding:18px;text-align:center}#jd::backdrop{background:#0a1912bb}#jd button{display:block;width:100%;min-height:48px;margin-top:10px;border:2px solid #1F4D36;border-radius:12px;background:#fff;color:#173527;font-size:16px}#jd button.c{background:#1F7A45;color:#fff}#jd button.x{background:#A83A2E;color:#fff}#jd img{max-width:100%;max-height:55vh}#jd p.s{color:#fff;border-radius:10px;padding:10px;background:#A83A2E}#jd p.s.sim{background:#1F7A45}';
document.head.appendChild(st);
function caixa(){var d=document.getElementById("jd");if(!d){d=document.createElement("dialog");d.id="jd";d.addEventListener("cancel",function(e){e.preventDefault()});document.body.appendChild(d);}return d;}
function aviso(h,bt,f){var d=caixa();d.innerHTML=h+"<button>"+bt+"</button>";if(!d.open)d.showModal();d.querySelector("button").onclick=function(){d.close();if(f)f();};}
function figura(k,f){aviso('<h3>'+(f?'Nova figurinha!':'Sua figurinha')+'</h3><img src="img/'+FIG[k][0]+'.webp" alt="'+FIG[k][1]+'">',f?"Guardar":"Fechar",f);}
function quiz(lista,titulo,acabou){
  var k=0,ok=0,d=caixa();
  (function prox(){
    var p=lista[k],c=p[1],o=p.slice(1).sort(function(){return Math.random()-.5});
    d.innerHTML="<small>"+titulo+", pergunta "+(k+1)+" de "+lista.length+"</small><h3>"+p[0]+"</h3>"+o.map(function(x){return "<button>"+x+"</button>"}).join("");
    if(!d.open)d.showModal();
    var bs=[].slice.call(d.querySelectorAll("button"));
    bs.forEach(function(b){b.onclick=function(){
      bs.forEach(function(z){z.onclick=null;if(z.textContent===c)z.className="c"});
      if(b.textContent===c)ok++;else b.className="x";
      setTimeout(function(){++k<lista.length?prox():acabou(ok)},1100);
    };});
  })();
}
var trecho=function(i){return [PT[i]].concat(W[i],[i<16?PT[i+1]:[1090,210]]);};
function pontos(pts,ate){
  var h="",prox=45,feito=0,fim=pts[0];
  for(var k=1;k<pts.length;k++){
    var a=pts[k-1],b=pts[k],c=Math.hypot(b[0]-a[0],b[1]-a[1]);
    var em=function(x){return [a[0]+(b[0]-a[0])*(x-feito)/c,a[1]+(b[1]-a[1])*(x-feito)/c]};
    while(prox<=Math.min(ate,feito+c)){var p=em(prox);h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="#fff" stroke="#5a3a1b" stroke-width="4"/>';prox+=38;}
    if(ate>=feito)fim=em(Math.min(ate,feito+c));
    feito+=c;
  }
  return {h:h,fim:fim,total:feito};
}
function boneco(x,y){
  var m=G().menina,cor=m?"#e8559a":"#2478e0";
  return '<g transform="translate('+x+' '+y+')" stroke="#fff" stroke-width="5"><path d="M-12 -30V0M12 -30V0" stroke="#4a2f1a" stroke-width="12"/><path d="'+(m?"M-32 -22L-13 -76H13L32 -22Z":"M-23 -24V-70Q0 -84 23 -70V-24Z")+'" fill="'+cor+'"/><circle cy="-100" r="27" fill="#f1c29a"/><path d="'+(m?"M-30 -78Q-42 -140 0 -134Q42 -140 30 -78Q27 -118 0 -116Q-27 -118 -30 -78Z":"M-27 -106Q-24 -138 6 -132Q30 -128 27 -106Q0 -120 -27 -106Z")+'" fill="#5a3418" stroke="none"/><path d="M-9 -98h.1M9 -98h.1" stroke="#222" stroke-width="7" stroke-linecap="round"/></g>';
}
function trilha(){var h="";for(var i=0;i<andou;i++)h+=pontos(trecho(i),1e9).h;return h;}
function mapa(){
  var g=G(),n=g.E.length,m=q("#jmapa");
  var pos=function(p){return "left:"+p[0]/14.49+"%;top:"+p[1]/25.76+"%"};
  var p=andou<17?PT[andou]:[1090,210];
  m.innerHTML='<img src="img/genesis.webp" alt="Mapa de Gênesis">'+PT.map(function(pt,i){
    return '<button class="n '+(i<n?"ok":i===n?"at":"")+'" data-n="'+i+'" style="'+pos(pt)+'">'+(i===n&&!caps(i).every(lido)?"🔒":i+1)+(i<n?'<span class="e">'+"★".repeat(g.E[i])+"☆".repeat(3-g.E[i])+'</span>':"")+'</button>';
  }).join("")+'<button class="tr" data-t="1" style="'+pos([1090,210])+'" aria-label="Desafio final">🏆</button><svg viewBox="0 0 1449 2576">'+trilha()+boneco(p[0]-80,p[1]+25)+'</svg>';
  q("#jtot").textContent="★ "+total()+"/51";
  [].forEach.call(m.querySelectorAll("[data-n]"),function(b){b.onclick=function(){nivel(+b.dataset.n)}});
  q("[data-t]").onclick=function(){if(n===17&&!g.fim)final();else if(g.fim)figura(2);};
}
function rolar(y){var m=q("#jmapa");tela.scrollTo({top:m.offsetTop+y*m.offsetWidth/1449-tela.clientHeight*.65,behavior:"smooth"});}
function andar(depois){
  var pts=trecho(andou),len=pontos(pts,0).total,s=q("#jmapa svg"),antes=trilha(),t0;
  andando=true;rolar(pts[0][1]);
  requestAnimationFrame(function passo(t){
    if(!tela){andando=false;return;}
    t0=t0||t;var f=Math.min(1,(t-t0)/1800),r=pontos(pts,len*f);
    s.innerHTML=antes+r.h+boneco(r.fim[0],r.fim[1]-Math.abs(Math.sin(f*25))*14);
    if(f<1)return requestAnimationFrame(passo);
    andou++;andando=false;mapa();if(depois)depois();
  });
}
function nivel(i){
  var g=G();
  if(andando||i!==g.E.length)return;
  if(!caps(i).every(lido))return aviso("<h3>🔒 Nível "+(i+1)+"</h3>"+caps(i).map(function(c){return '<p class="s'+(lido(c)?" sim":"")+'">'+(lido(c)?"✓ Gênesis "+c+" marcado como lido":"Leia o capítulo "+c+" de Gênesis")+"</p>"}).join(""),"Voltar ao mapa");
  quiz(N[i],"Nível "+(i+1),function(ok){
    g.E.push(ok);P.xp+=ok*5;saveState();mapa();
    aviso("<h3>Nível "+(i+1)+" concluído</h3><h2>"+"★".repeat(ok)+"☆".repeat(3-ok)+"</h2>","Continuar",function(){andar(i===0?function(){figura(0,function(){})}:i===8?function(){figura(1,function(){})}:i===16?final:null);});
  });
}
function final(){
  var g=G(),falta=51-total();
  var fecha=function(ok){g.ganhas=ok;g.fim=true;saveState();mapa();aviso("<h3>Gênesis concluído</h3><p>Você terminou com "+total()+" de 51 estrelas.</p>","Ver figurinha",function(){figura(2,function(){})});};
  if(!falta)return fecha(0);
  var n=Math.min(5,falta);
  aviso("<h3>Desafio final</h3><p>Responda "+n+" pergunta(s) para recuperar estrelas.</p>","Começar",function(){quiz(R.slice(0,n),"Recuperação",fecha);});
}
function abrirJogo(){
  if(typeof sync==="function")sync();
  tela=document.createElement("div");tela.id="jogo";
  tela.innerHTML='<header><button data-v="1">‹ Voltar</button><button data-b="1"></button><b id="jtot"></b></header><div id="jmapa"></div>';
  document.body.appendChild(tela);andou=G().E.length;
  var b=q("[data-b]"),rot=function(){b.textContent=G().menina?"Boneco: menina":"Boneco: menino";b.style.background=G().menina?"#e8559a":"#2478e0";};
  b.onclick=function(){if(andando)return;G().menina=!G().menina;saveState();rot();mapa();};
  q("[data-v]").onclick=function(){tela.remove();tela=null;andando=false;render();};
  rot();mapa();q("#jmapa img").onload=function(){rolar((andou<17?PT[andou]:[1090,210])[1]);};
}
window.jogoCard=function(){
  var g=G(),tem=FIG.filter(function(f){return f[2](g)}).length;
  return '<div class="card"><h3>🗺️ Jogo de Gênesis</h3><p class="muted">Nível '+Math.min(g.E.length+1,17)+' de 17 · ★ '+total()+'</p><button class="btn gold" data-jogo="1">Jogar</button></div><details class="card" open><summary>🖼️ Figurinhas ('+tem+' de 3)</summary><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;text-align:center;font-size:12px">'+FIG.map(function(f,k){return f[2](g)?'<img data-fig="'+k+'" src="img/'+f[0]+'.webp" alt="'+f[1]+'" style="width:100%;border-radius:10px">':'<div style="border:2px dashed var(--line);border-radius:12px;padding:24px 4px">🔒<br>'+f[1]+'</div>';}).join("")+'</div></details>';
};
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  if(e.target.closest("[data-jogo]"))abrirJogo();
  var f=e.target.closest("[data-fig]");if(f)figura(+f.dataset.fig);
});
})();

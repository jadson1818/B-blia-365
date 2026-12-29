(function(){
var st=document.createElement("style");
st.textContent=':root:not([data-theme="dark"]){--bg:#FBF7EC;--bg-soft:#F3ECDA;--line:#E8DEC4;--gold:#9C5F08;--gold-soft:#FCEBC4}.jb{height:12px;border-radius:9px;background:var(--line);overflow:hidden;margin:10px 0}.jb i{display:block;height:100%;background:var(--gold);transition:width .6s}.jt{display:flex;align-items:center;gap:16px;margin-bottom:6px}.jr{width:104px;height:104px;flex:none;border-radius:50%;display:grid;place-items:center;background:radial-gradient(closest-side,var(--card) 76%,transparent 78%),conic-gradient(var(--gold) calc(var(--p)*1%),var(--line) 0)}.jr b{font-size:22px}.jg{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.jg summary,.jl{display:grid;grid-template-columns:1fr auto;gap:5px 10px}.jg summary{list-style:none}.jg summary::-webkit-details-marker{display:none}.jg summary span::after{content:" ▾";color:var(--mute)}.jg[open] summary span::after{content:" ▴"}.jp{grid-column:1/-1;height:7px;border-radius:9px;background:var(--line);overflow:hidden}.jp i{display:block;height:100%;background:var(--gold)}.jl{margin-top:14px;font-size:14px}.jl.on b,.jl.on .jp i{color:var(--sage)}.jl.on .jp i{background:var(--sage)}.card summary{font-weight:700;cursor:pointer}.card input{width:100%;padding:10px;margin-top:8px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}';
document.head.appendChild(st);
function J(){P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""};return P.j;}
var base=chaptersForDay;
chaptersForDay=function(plan,day){
  var r=J().red[plan.id];
  if(!r||day<r.d) return base(plan,day);
  var rem=plan.chapters.length-r.c,k=day-r.d;
  return plan.chapters.slice(r.c+Math.floor(k*rem/r.n),r.c+Math.floor((k+1)*rem/r.n));
};
function doneIdx(plan,pr){var n=0;for(var d=0;d<pr.dia&&d<plan.days;d++)n+=chaptersForDay(plan,d).length;return pr.dia>=plan.days?plan.chapters.length:n+pr.chIndex;}
function sync(){Object.keys(P.plans).forEach(function(id){var p=getPlan(id);p.chapters.slice(0,doneIdx(p,P.plans[id])).forEach(function(c){J().lidos[c[0]+"-"+c[1]]=1;});});}
function count(b){var n=0;for(var c=1;c<=B[b][1];c++)if(J().lidos[b+"-"+c])n++;return n;}
function days(a,b){return Math.round((new Date(b)-new Date(a))/864e5);}
function canRest(){return !J().folga||days(J().folga,todayStr(0))>=7;}
function streak(){if(!P.ult)return 0;var g=days(P.ult,todayStr(0));return g<=1||(g===2&&canRest())?P.seq:0;}
function rest(){if(P.ult===todayStr(-2)&&canRest()){J().folga=todayStr(0);P.ult=todayStr(-1);}}
function badges(){
  var full=function(a){return a.every(function(b){return count(b)===B[b][1];});},L=[];
  B.forEach(function(b,i){if(full([i]))L.push(["📘",b[0]]);});
  if(full([0,1,2,3,4]))L.push(["🏔️","Pentateuco"]);
  if(full([39,40,41,42]))L.push(["✝️","Evangelhos"]);
  [7,30,100,365].forEach(function(n){if(P.seq>=n)L.push(["🔥",n+" dias seguidos"]);});
  return L;
}
function pc(n,t){if(n>=t)return "100%";var v=n/t*100;return (v<10&&n?Math.max(.1,Math.floor(v*10)/10):Math.floor(v)).toString().replace(".",",")+"%";}
function jornada(total){
  var h='<section class="card"><div class="jt"><div class="jr" style="--p:'+(total/1189*100)+'"><b>'+pc(total,1189)+'</b></div><div><h3>Sua jornada</h3><p class="muted">'+total+' de 1189 capítulos lidos</p></div></div>';
  [["Antigo Testamento",0,39],["Novo Testamento",39,66]].forEach(function(g){
    var n=0,t=0,itens="";
    B.slice(g[1],g[2]).forEach(function(b,k){
      var c=count(g[1]+k);n+=c;t+=b[1];
      itens+='<div class="jl'+(c===b[1]?" on":"")+'"><span>'+esc(b[0])+'</span><b>'+(c===b[1]?"✓ ":"")+pc(c,b[1])+'</b><div class="jp"><i style="width:'+(c/b[1]*100)+'%"></i></div></div>';
    });
    h+='<details class="jg"'+(JA[g[1]]?" open":"")+' data-g="'+g[1]+'"><summary><span>'+g[0]+'</span><b>'+pc(n,t)+'</b><div class="jp"><i style="width:'+(n/t*100)+'%"></i></div></summary>'+itens+'</details>';
  });
  return h+'</section>';
}
var JA={};
document.addEventListener("toggle",function(e){var g=e.target.dataset&&e.target.dataset.g;if(g!==undefined)JA[g]=e.target.open;},true);
var FRASES=["Parabéns! Você concluiu a meta de hoje.", "Continue assim, crescendo no saber!", "Mais um dia alimentando a fé. Muito bem!", "Sua constância está dando frutos.", "Um passo de cada vez, você vai longe.", "Que a leitura de hoje ilumine o seu dia.", "Meta cumprida! Guarde a Palavra no coração.", "Você separou tempo para o que importa.", "Muito bem! Amanhã tem mais.", "Cada capítulo é uma semente plantada.", "Sua dedicação é inspiradora.", "Firme no propósito! Continue.", "Hoje você cresceu um pouco mais.", "Que o que você leu vire prática.", "Excelente! A jornada continua.", "Perseverar vale a pena. Parabéns!", "Mais perto de ler a Bíblia toda!", "Que a paz acompanhe você hoje.", "Lindo compromisso. Siga em frente!", "Que tal compartilhar o que aprendeu?", "Você está construindo um ótimo hábito.", "Leitura feita, coração fortalecido.", "Não desanime: você está avançando.", "Deus abençoe a sua caminhada.", "Bom trabalho! Medite no que leu.", "Pequenos passos fazem grandes jornadas.", "Sua luz de hoje está acesa.", "Continue buscando sabedoria.", "Parabéns pela fidelidade de hoje!", "Meta vencida. Celebre essa conquista!"];
function frase(){return FRASES[Math.floor(Date.parse(todayStr(0))/864e5)%FRASES.length];}
function parabens(){
  var h=todayStr(0);
  try{if(localStorage.getItem("luzFrase")===h)return;localStorage.setItem("luzFrase",h);}catch(e){}
  var d=document.createElement("div");
  d.style.cssText="position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:24px;background:rgba(10,25,18,.6)";
  d.innerHTML='<div class="card" style="max-width:340px;text-align:center"><div style="font-size:48px">🎉</div><h3>Meta do dia concluída!</h3><p style="font-size:18px">'+frase()+'</p><button class="btn gold">Amém</button></div>';
  d.querySelector("button").onclick=function(){d.remove();};
  document.body.appendChild(d);
}
renderHome=function(){
  if(!P.activePlan||S.choosePlan){renderPlanSelector(!!P.activePlan);return;}
  sync();
  var plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id),j=J();
  if(!j.start[plan.id])j.start[plan.id]=todayStr(-pr.dia);
  var list=pr.dia<plan.days?chaptersForDay(plan,pr.dia):[],feito=P.ult===todayStr(0);
  var late=days(j.start[plan.id],todayStr(0))-pr.dia;
  var total=Object.keys(j.lidos).length,bs=badges();
  saveState();
  var h=topbar()+'<div class="hud"><span class="pill">🔥 '+streak()+' dias</span><span class="pill">⭐ '+P.xp+' XP</span><span class="pill">'+(canRest()?"🛌 1 folga":"🛌 folga usada")+'</span></div>';
  if(feito)h+='<div class="card"><h3>🎉 '+frase()+'</h3></div>';
  h+='<div class="card"><small class="muted">'+(feito?"Leitura de hoje feita ✅":"Hoje")+' · dia '+Math.min(pr.dia+1,plan.days)+'</small><h2 style="font-size:28px">'+esc(list.length?groupTitle(list):"Plano concluído 🎉")+'</h2><div class="jb"><i style="width:'+(list.length?pr.chIndex/list.length*100:100)+'%"></i></div><p class="muted">'+pr.chIndex+' de '+list.length+' capítulos</p>';
  if(list.length)h+='<button class="btn gold" data-start-day="1">Continuar leitura</button><div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-j="curto">Dia corrido: só 1 capítulo</button></div>';
  h+='<div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-choose-plan="1">Trocar plano</button></div></div>';
  if(late>1&&list.length&&!j.red[plan.id])h+='<div class="card"><h3>Que bom te ver!</h3><p class="muted">Você pode seguir no seu ritmo ou dividir o que falta para terminar na data original.</p><button class="btn soft" data-j="red">Redistribuir leituras</button></div>';
  h+=jornada(total);
  var av=null;try{av=localStorage.getItem("luzLembrete");}catch(e){}
  h+='<div class="card"><h3>⏰ Hora da leitura</h3>'+(av?'<p style="color:var(--sage);font-weight:700">✅ Lembrete ativo todos os dias às '+esc(av)+'</p>':'<p class="muted">Escolha o horário para receber o aviso no celular.</p>')+'<input type="time" id="jh" aria-label="Horário da leitura" value="'+esc(av||"07:00")+'"><button class="btn '+(av?"soft":"gold")+'" style="margin-top:10px" data-j="on">'+(av?"Mudar horário":"Ativar lembrete")+'</button>'+(av?'<button class="btn soft" style="margin-top:8px" data-j="off">Desativar lembrete</button>':'')+'</div>';
  h+=album();
  h+='<details class="card"><summary>🏅 Conquistas ('+bs.length+')</summary>'+(bs.length?bs.map(function(x,i){return '<p>'+x[0]+' '+esc(x[1])+' <button class="btn soft sm" data-j="share" data-i="'+i+'">Compartilhar</button></p>';}).join(""):'<p class="muted">Termine seu primeiro livro para ganhar um selo.</p>')+'</details>';
  var rank=[{n:"Você",c:total,s:streak()}].concat(j.grupo).sort(function(a,b){return b.c-a.c;});
  h+='<details class="card"><summary>👥 Meu grupo</summary>'+rank.map(function(m,i){return '<p>'+(i+1)+'º '+esc(m.n)+': '+m.c+' cap. · 🔥'+m.s+(m.d?' <small class="muted">em '+m.d+'</small>':'')+'</p>';}).join("")+'<input id="jn" placeholder="Seu nome" value="'+esc(j.nome)+'"><button class="btn soft" data-j="send">Enviar meu progresso</button><input id="jc" placeholder="Cole aqui o código de um amigo"><button class="btn soft" data-j="add">Adicionar ao grupo</button></details>';
  appEl.innerHTML=h;barEl.innerHTML="";renderNav();if(feito)parabens();novaFigurinha();
};
var SERVIDOR="https://luz-diaria.jadsonsilva35.workers.dev"; // endereço do Worker, sem barra no final
async function lembrete(ligar){
  try{
    if(!SERVIDOR)return alert("O lembrete ainda não foi configurado.");
    if(!("PushManager" in window)||!("Notification" in window))return alert("Este navegador não permite notificações. No iPhone, adicione o app à Tela de Início e abra por lá.");
    var hora=document.getElementById("jh").value;
    if(ligar&&!hora)return alert("Escolha um horário.");
    if(ligar&&await Notification.requestPermission()!=="granted")return alert("Permita as notificações nas configurações do celular.");
    var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
    if(ligar&&!sub){
      var pub=await (await fetch(SERVIDOR)).text(),bin=atob(pub.replace(/-/g,"+").replace(/_/g,"/"));
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(bin,function(c){return c.charCodeAt(0);})});
    }
    if(sub){
      var r=await fetch(SERVIDOR+(ligar?"/entrar":"/sair"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({endpoint:sub.endpoint,hora:hora,tz:Intl.DateTimeFormat().resolvedOptions().timeZone})});
      if(!r.ok)throw new Error();
    }
    if(ligar)localStorage.setItem("luzLembrete",hora);else localStorage.removeItem("luzLembrete");render();
  }catch(e){alert("Não foi possível salvar o lembrete. Verifique a internet e tente de novo.");}
}
function send(text,file){
  var data=file&&navigator.canShare&&navigator.canShare({files:[file]})?{files:[file],text:text}:{text:text};
  if(navigator.share)navigator.share(data).catch(function(){});
  else window.open("https://wa.me/?text="+encodeURIComponent(text));
}
function card(b){
  var c=document.createElement("canvas");c.width=c.height=800;var x=c.getContext("2d");
  x.fillStyle="#FBF7EC";x.fillRect(0,0,800,800);x.textAlign="center";x.fillStyle="#1F4D36";
  x.font="200px sans-serif";x.fillText(b[0],400,340);x.font="bold 56px sans-serif";x.fillText(b[1],400,500);x.font="34px sans-serif";x.fillText("Conquista · Luz Diária",400,580);
  c.toBlob(function(bl){send("Conquistei: "+b[1]+" no Luz Diária!",new File([bl],"conquista.png",{type:"image/png"}));});
}
window.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  var j=J();
  if(t.dataset.startDay)j.curto=false;
  if(t.dataset.nextCh&&S.L[S.i]){
    var c=S.L[S.i];j.lidos[c[0]+"-"+c[1]]=1;
    var plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id);
    if(j.curto){
      e.stopImmediatePropagation();
      rest();var today=todayStr(0);
      if(P.ult!==today){P.seq=P.ult===todayStr(-1)?P.seq+1:1;P.ult=today;}
      pr.chIndex=S.i+1;if(pr.chIndex>=chaptersForDay(plan,pr.dia).length){pr.dia++;pr.chIndex=0;}
      j.curto=false;S.playing=false;saveState();barEl.innerHTML="";render();confetti("🔥");
    } else if(S.i===S.L.length-1)rest();
    var r=j.red[plan.id];
    setTimeout(function(){if(r&&pr.dia>=r.d+r.n){pr.dia=plan.days;saveState();render();}},0);
    return;
  }
  var a=t.dataset.j;if(!a)return;
  e.stopImmediatePropagation();
  var p=getPlan(P.activePlan),g=getPlanProgress(p.id);
  if(a==="curto"){j.curto=true;S.L=chaptersForDay(p,g.dia).slice(0,g.chIndex+1);S.i=g.chIndex;S.fase="ler";S.vidas=3;S.combo=0;S.playing=true;render();return;}
  if(a==="red")j.red[p.id]={d:g.dia,c:doneIdx(p,g)-g.chIndex,n:Math.max(1,p.days-days(j.start[p.id],todayStr(0)))};
  if(a==="on"||a==="off")return lembrete(a==="on");
  if(a==="share")return card(badges()[+t.dataset.i]);
  if(a==="send"){j.nome=document.getElementById("jn").value.trim()||"Amigo";saveState();return send("LUZ|"+j.nome.replace(/\|/g," ")+"|"+Object.keys(j.lidos).length+"|"+streak()+"|"+todayStr(0));}
  if(a==="add"){var m=document.getElementById("jc").value.match(/LUZ\|([^|]+)\|(\d+)\|(\d+)\|([\d-]+)/);if(!m)return alert("Código não reconhecido.");j.grupo=j.grupo.filter(function(x){return x.n!==m[1];});j.grupo.push({n:m[1],c:+m[2],s:+m[3],d:m[4]});}
  saveState();render();
},true);
})();

/* ===== figurinhas ===== */
var ARTE={"0": "<rect width=\"320\" height=\"300\" fill=\"#BFE6F5\"/><ellipse cx=\"160\" cy=\"290\" rx=\"220\" ry=\"60\" fill=\"#8CCB6A\"/><rect x=\"150\" y=\"90\" width=\"20\" height=\"160\" fill=\"#8a5a34\"/><circle cx=\"160\" cy=\"85\" r=\"55\" fill=\"#3f8f4a\"/><g fill=\"#d8402f\"><circle cx=\"135\" cy=\"75\" r=\"9\"/><circle cx=\"180\" cy=\"65\" r=\"9\"/><circle cx=\"170\" cy=\"108\" r=\"9\"/></g><path d=\"M85 225v30M105 225v30M78 185l-14 30M112 185l14 30\" stroke=\"#d9a074\" stroke-width=\"10\" stroke-linecap=\"round\"/><rect x=\"75\" y=\"172\" width=\"40\" height=\"55\" rx=\"16\" fill=\"#d9a074\"/><ellipse cx=\"79\" cy=\"188\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(30 79 188)\"/><ellipse cx=\"111\" cy=\"188\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(-30 111 188)\"/><ellipse cx=\"95\" cy=\"190\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(0 95 190)\"/><ellipse cx=\"82\" cy=\"214\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(20 82 214)\"/><ellipse cx=\"108\" cy=\"214\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(-20 108 214)\"/><ellipse cx=\"95\" cy=\"218\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(0 95 218)\"/><circle cx=\"95\" cy=\"141\" r=\"26\" fill=\"#4a2c1a\"/><circle cx=\"95\" cy=\"150\" r=\"23\" fill=\"#d9a074\"/><g fill=\"#2b1d14\"><circle cx=\"87\" cy=\"151\" r=\"3.2\"/><circle cx=\"103\" cy=\"151\" r=\"3.2\"/></g><path d=\"M89 160q6 6 12 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" stroke-linecap=\"round\"/><g fill=\"#f08a80\" opacity=\".6\"><circle cx=\"81\" cy=\"159\" r=\"4\"/><circle cx=\"109\" cy=\"159\" r=\"4\"/></g><path d=\"M197 150q-8 60 6 78h44q14-18 6-78z\" fill=\"#6b3b1f\"/><path d=\"M215 225v30M235 225v30M208 185l-14 30M242 185l14 30\" stroke=\"#e8b48a\" stroke-width=\"10\" stroke-linecap=\"round\"/><rect x=\"205\" y=\"172\" width=\"40\" height=\"55\" rx=\"16\" fill=\"#e8b48a\"/><ellipse cx=\"209\" cy=\"188\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(30 209 188)\"/><ellipse cx=\"241\" cy=\"188\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(-30 241 188)\"/><ellipse cx=\"225\" cy=\"190\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(0 225 190)\"/><ellipse cx=\"212\" cy=\"214\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(20 212 214)\"/><ellipse cx=\"238\" cy=\"214\" rx=\"11\" ry=\"16\" fill=\"#6fbf58\" stroke=\"#2f6b35\" transform=\"rotate(-20 238 214)\"/><ellipse cx=\"225\" cy=\"218\" rx=\"11\" ry=\"16\" fill=\"#5aa84a\" stroke=\"#2f6b35\" transform=\"rotate(0 225 218)\"/><circle cx=\"225\" cy=\"142\" r=\"28\" fill=\"#6b3b1f\"/><circle cx=\"225\" cy=\"150\" r=\"23\" fill=\"#e8b48a\"/><g fill=\"#2b1d14\"><circle cx=\"217\" cy=\"151\" r=\"3.2\"/><circle cx=\"233\" cy=\"151\" r=\"3.2\"/></g><path d=\"M219 160q6 6 12 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" stroke-linecap=\"round\"/><g fill=\"#f08a80\" opacity=\".6\"><circle cx=\"211\" cy=\"159\" r=\"4\"/><circle cx=\"239\" cy=\"159\" r=\"4\"/></g>", "1": "<rect width=\"320\" height=\"300\" fill=\"#F9D58B\"/><path d=\"M28 80q70 10 80 90t-5 120H28z\" fill=\"#2E86C1\"/><path d=\"M292 80q-70 10-80 90t5 120h75z\" fill=\"#2E86C1\"/><path d=\"M40 95q55 15 58 90M280 95q-55 15-58 90\" stroke=\"#D6F0FA\" stroke-width=\"7\" fill=\"none\"/><path d=\"M110 290l30-120h40l30 120z\" fill=\"#E7BF7A\"/><path d=\"M135 165l-25 100h100l-25-100z\" fill=\"#a83a2e\"/><path d=\"M160 170v95\" stroke=\"#E9A52F\" stroke-width=\"10\"/><path d=\"M180 180l35-28M140 180l-30 10\" stroke=\"#a83a2e\" stroke-width=\"15\" stroke-linecap=\"round\"/><path d=\"M220 75v185\" stroke=\"#7a4e28\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"217\" cy=\"151\" r=\"8\" fill=\"#d9a074\"/><circle cx=\"160\" cy=\"130\" r=\"30\" fill=\"#e6e6e6\"/><circle cx=\"160\" cy=\"135\" r=\"23\" fill=\"#d9a074\"/><g fill=\"#2b1d14\"><circle cx=\"152\" cy=\"136\" r=\"3.2\"/><circle cx=\"168\" cy=\"136\" r=\"3.2\"/></g><path d=\"M154 145q6 6 12 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" stroke-linecap=\"round\"/><g fill=\"#f08a80\" opacity=\".6\"><circle cx=\"146\" cy=\"144\" r=\"4\"/><circle cx=\"174\" cy=\"144\" r=\"4\"/></g><path d=\"M139 148q4 45 21 45t21-45q-21 14-42 0z\" fill=\"#f2f2f2\"/><path d=\"M152 148q8 6 16 0\" stroke=\"#2b1d14\" stroke-width=\"2\" fill=\"none\"/>", "31": "<rect width=\"320\" height=\"300\" fill=\"#BFE6F5\"/><path d=\"M28 190q40-20 66 0t66 0t66 0t66 0v100H28z\" fill=\"#2E86C1\"/><path d=\"M55 190C55 85 215 75 240 170l45-45q5 40-15 58q22 10 20 42l-50-20c-25 65-185 65-185-15z\" fill=\"#4A6FA5\"/><path d=\"M62 215q75 45 160-5q-30 55-90 50t-70-45z\" fill=\"#DCE8F5\"/><circle cx=\"205\" cy=\"160\" r=\"9\" fill=\"#fff\"/><circle cx=\"207\" cy=\"161\" r=\"5\" fill=\"#172038\"/><path d=\"M58 192q40 25 85 8\" stroke=\"#172038\" stroke-width=\"4\" fill=\"none\"/><path d=\"M145 98q0-35-28-40M145 98q0-35 28-40\" stroke=\"#fff\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"84\" y=\"150\" width=\"38\" height=\"45\" rx=\"14\" fill=\"#8d6a3f\"/><circle cx=\"103\" cy=\"129\" r=\"27\" fill=\"#3b2416\"/><circle cx=\"103\" cy=\"135\" r=\"23\" fill=\"#d9a074\"/><g fill=\"#2b1d14\"><circle cx=\"95\" cy=\"136\" r=\"3.2\"/><circle cx=\"111\" cy=\"136\" r=\"3.2\"/></g><path d=\"M97 145q6 6 12 0\" fill=\"none\" stroke=\"#2b1d14\" stroke-width=\"2\" stroke-linecap=\"round\"/><g fill=\"#f08a80\" opacity=\".6\"><circle cx=\"89\" cy=\"144\" r=\"4\"/><circle cx=\"117\" cy=\"144\" r=\"4\"/></g><path d=\"M88 148q15 22 30 0q-15 7-30 0z\" fill=\"#3b2416\"/><path d=\"M28 228q40-18 66 0t66 0t66 0t66 0v60H28z\" fill=\"#1F6A99\" opacity=\".85\"/>"};
var CENAS=["|||", "|||", "r|yb|🔥|🐑|Arão, o sacerdote", "s|g,o|🍇|🏕|Espias com o cacho de uvas", "s|rbo|🏞|📜|Moisés vendo a terra prometida", "s|g,y|🧱|🎺|As muralhas de Jericó", "r|g|🏛|💪|Sansão entre as colunas", "d|pw|🌾|🌾|Rute colhendo espigas", "s|ge|🪨|🐑|Davi com a funda", "r|pbc|🎵|👑|O rei Davi e a harpa", "r|pc|🏛|⚖|Salomão e o templo", "f|wbo|🔥|🐎|Elias na carruagem de fogo", "r|pbco|📐|🏛|Davi planeja o templo", "r|bce|📜|🏛|Josias e o Livro da Lei", "r|wb|📜|✒|Esdras com o pergaminho", "s|g,b|🧱|🔨|Neemias reconstrói o muro", "r|pwc|👑|✨|A rainha Ester", "s|gbo|🙏|🌤|Jó ora nas cinzas", "d|ge|🎵|🐑|Davi pastor e a harpa", "r|pbc,ge|📜|💡|Salomão ensina o filho", "f|wbo|⏳|🌅|O Pregador e o tempo", "d|pw,g|🌷|💞|Os noivos entre lírios", "f|wb|🔥|👼|Isaías e a brasa viva", "r|g|🏺|🖐|Jeremias na casa do oleiro", "n|gbo|🏚|💧|Choro por Jerusalém", "s|wb|💀|🌬|O vale de ossos secos", "n|b|🦁|🦁|Daniel na cova dos leões", "d|b,rw|💍|🏠|Oseias e Gômer", "s|g|🦗|🦗|A nuvem de gafanhotos", "d|gb|📏|🐑|Amós e o prumo", "s|rb|🦅|⛰|A águia nas rochas", "|||", "n|wb|⭐|🏘|A estrela sobre Belém", "d|rbo|⛰|📣|O profeta no monte", "n|gb|🗼|👀|O vigia na torre", "n|pb|🪔|🔍|A lamparina em Jerusalém", "d|g,y|🏗|🧱|Construtores do templo", "n|wb|🕎|🫒|O candelabro e as oliveiras", "f|gb|🌞|🌿|O sol da justiça", "n|yc,pc|⭐|🎁|Os magos e a estrela", "w|wb|⛵|🌊|Jesus acalma a tempestade", "s|g,w|🫏|❤|O bom samaritano", "d|wb|🐑|🐑|Jesus, o bom pastor", "r|gb,rb|🔥|🕊|Pentecostes", "r|rb|✉|✒|Paulo escreve a carta", "d|g,pw|🤝|🫂|Um corpo, muitos membros", "r|rb|🏺|💎|Tesouro em vaso de barro", "d|gb|🌳|🍎|O fruto do Espírito", "s|y|🛡|⚔|A armadura de Deus", "r|rb|⛓|😊|Paulo alegre na prisão", "f|wb|✝|👑|Cristo acima de tudo", "f|g|🎺|☁|A trombeta", "d|g|🔨|🌾|Trabalho perseverante", "r|rbo,g|📜|🤝|Paulo orienta Timóteo", "d|y|🏆|🏃|A coroa do atleta", "w|g|🏝|⛪|Tito em Creta", "r|b,g|🚪|🤗|Filemom recebe Onésimo", "w|wb|⚓|🌊|A âncora da esperança", "w|gb|☸|⛵|O leme do navio", "s|rb|🪨|🏠|A pedra viva", "n|rbo|🌟|🌅|A estrela da manhã", "d|wbo|❤|💡|Amor e luz", "r|pw|✉|🌷|A senhora e a carta", "r|g,y|🍞|🏠|Gaio hospeda viajantes", "s|y|🛡|🔥|O guardião da fé", "w|wbo|👑|🌈|João em Patmos"];
function boneco(x,c){
  var cor={w:"#F4EEDC",g:"#2F7D55",r:"#A83A2E",p:"#6B4C9A",y:"#D99A2B",b:"#3B6EA8"}[c[0]]||"#8d6a3f",f=c.slice(1);
  var vel=f.indexOf("o")>=0,mul=f.indexOf("w")>=0,cab=vel?"#e6e6e6":"#4a2c1a",s='<g transform="translate('+x+' 0)'+(f.indexOf("e")>=0?' translate(0 40) scale(1 .85)':'')+'">';
  if(mul)s+='<path d="M-30 150q-10 70 8 80h44q18-10 8-80z" fill="'+cab+'"/>';
  s+='<path d="M-20 172h40l18 92h-76z" fill="'+cor+'" stroke="#00000033"/><path d="M-22 188l-18 30M22 188l18 30" stroke="'+cor+'" stroke-width="12" stroke-linecap="round"/><circle cy="145" r="30" fill="'+cab+'"/><circle cy="152" r="24" fill="#d9a074"/><circle cx="-8" cy="151" r="3"/><circle cx="8" cy="151" r="3"/><path d="M-6 161q6 6 12 0" fill="none" stroke="#2b1d14" stroke-width="2"/>';
  if(f.indexOf("b")>=0)s+='<path d="M-22 160q4 42 22 42t22-42q-22 16-44 0z" fill="'+cab+'"/>';
  if(f.indexOf("c")>=0)s+='<path d="M-22 128l-3-26 14 12 11-19 11 19 14-12-3 26z" fill="#F2B52E" stroke="#9C5F08"/>';
  return s+'</g>';
}
function figura(i){
  var a=ARTE[i];
  if(!a){
    var c=CENAS[i].split("|"),p=c[1].split(","),f={d:["#BFE6F5","#8CCB6A"],n:["#243056","#31583f"],s:["#F9D58B","#D9A95B"],w:["#BFE6F5","#2E86C1"],r:["#EBDCC0","#A9784F"],f:["#F7B267","#8a5a34"]}[c[0]];
    a='<rect width="320" height="300" fill="'+f[0]+'"/><ellipse cx="160" cy="285" rx="220" ry="50" fill="'+f[1]+'"/>';
    a+=p.length>1?boneco(85,p[0])+boneco(235,p[1])+'<text x="160" y="110" font-size="80" text-anchor="middle">'+c[2]+'</text><text x="160" y="245" font-size="34" text-anchor="middle">'+c[3]+'</text>':boneco(105,p[0])+'<text x="218" y="185" font-size="96" text-anchor="middle">'+c[2]+'</text><text x="220" y="90" font-size="48" text-anchor="middle">'+c[3]+'</text>';
  }
  return '<svg viewBox="28 28 264 246" style="width:100%;display:block;border-radius:12px">'+a+'</svg>';
}
function selo(i){return '<div style="border:4px solid #E9A52F;border-radius:18px;padding:4px;background:#FFFDF8;color:#1F4D36;text-align:center">'+figura(i)+'<b>'+esc(B[i][0])+'</b></div>';}
function janela(i,titulo){
  var d=document.createElement("div");
  d.style.cssText="position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:24px;background:rgba(10,25,18,.7)";
  d.innerHTML='<div class="card" style="width:100%;max-width:320px;text-align:center"><h3>'+titulo+'</h3>'+selo(i)+'<p>'+esc(i===0?"Adão e Eva no jardim":i===1?"Moisés abrindo o mar":i===31?"Jonas e o grande peixe":CENAS[i].split("|")[4])+'</p><button class="btn gold">Fechar</button></div>';
  d.querySelector("button").onclick=function(){d.remove();};
  document.body.appendChild(d);
}
function album(){
  var n=0,s="";
  B.forEach(function(b,i){
    var ok=count(i)===b[1];if(ok)n++;
    s+=ok?'<div data-fig="'+i+'">'+selo(i)+'</div>':'<div style="border:2px dashed var(--line);border-radius:18px;padding:18px 4px;text-align:center;color:var(--mute);font-size:12px">🔒<br>'+esc(b[0])+'</div>';
  });
  return '<details class="card"><summary>🖼️ Figurinhas ('+n+' de 66)</summary><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;font-size:12px">'+s+'</div></details>';
}
function novaFigurinha(){
  var v=[];try{v=JSON.parse(localStorage.getItem("luzFig"))||[];}catch(e){}
  for(var i=0;i<66;i++)if(v.indexOf(i)<0&&count(i)===B[i][1]){v.push(i);try{localStorage.setItem("luzFig",JSON.stringify(v));}catch(e){}janela(i,"Nova figurinha! 🎉");return;}
}
document.addEventListener("click",function(e){var el=e.target.closest&&e.target.closest("[data-fig]");if(el)janela(+el.dataset.fig,"Sua figurinha");});

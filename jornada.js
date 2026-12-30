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
// terminou um livro antes do dia previsto no plano
function adiantou(){
  if(!P.activePlan)return false;
  var plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id),ini=J().start[plan.id];
  if(!ini)return false;
  var lidos=doneIdx(plan,pr),hoje=days(ini,todayStr(0)),n=0,fimDe={};
  for(var d=0;d<plan.days;d++)chaptersForDay(plan,d).forEach(function(c){fimDe[c[0]]={i:++n,d:d,c:c[1]};});
  return Object.keys(fimDe).some(function(b){var f=fimDe[b];return f.c===B[b][1]&&lidos>=f.i&&hoje<f.d&&count(+b)===B[b][1];});
}
function selos(){
  var j=J();j.selos=j.selos||{};
  var full=function(a){return a.every(function(b){return count(b)===B[b][1];});};
  var faixa=function(a,z){var r=[];for(var i=a;i<z;i++)r.push(i);return r;};
  var total=Object.keys(j.lidos).length;
  var jogos=["jogo","jogoExodo","jogoLevitico","jogoNumeros","jogoDeuteronomio","jogoMateus","jogoMarcos","jogoLucas","jogoSalmos","jogoJosue","jogoJuizesRute","jogo1Samuel","jogo2Samuel","jogo1Reis","jogo2Reis","jogo1Cronicas","jogo2Cronicas","jogoEsdrasNeemiasEster","jogoJo","jogoProverbios","jogoEclesiastesCantares","jogoJeremias","jogoIsaias","jogoLamentacoesDaniel","jogoEzequiel","jogoProfetas1","jogoProfetas2","jogoJoao","jogoAtos","jogoRomanos","jogoCorintios","jogoCartas1","jogoCartas2","jogoCartas3","jogoApocalipse"].map(function(k){return j[k];}).filter(function(g){return g&&g.fim;});
  var perfeito=jogos.some(function(g){return g.E.reduce(function(a,b){return a+b},0)+g.ganhas===g.E.length*3;});
  var plano=!!P.activePlan&&getPlanProgress(P.activePlan).dia>=getPlan(P.activePlan).days;
  var L=[["🌱","Primeiro passo","Leia o primeiro capítulo",total>0]];
  var livros=B.map(function(b,i){return i;}).filter(function(i){return full([i]);});
  if(livros.length)livros.forEach(function(i){L.push(["📘",B[i][0],"Livro concluído",true]);});
  else L.push(["📘","Primeiro livro","Termine um livro inteiro",false]);
  L.push(["⏩","Adiantado","Termine um livro antes do dia previsto no plano",adiantou()],
    ["🎯","Plano concluído","Chegue ao fim do seu plano de leitura",plano],
    ["🗺️","Primeiro jogo","Termine o jogo de um livro",jogos.length>0],
    ["🌟","Nota máxima","Termine um jogo com todas as estrelas",perfeito],
    ["🏔️","Pentateuco","Leia de Gênesis a Deuteronômio",full(faixa(0,5))],
    ["✝️","Evangelhos","Leia Mateus, Marcos, Lucas e João",full(faixa(39,43))],
    ["🕊️","Novo Testamento","Leia todo o Novo Testamento",full(faixa(39,66))],
    ["💯","100 capítulos","Leia 100 capítulos",total>=100],
    ["📚","500 capítulos","Leia 500 capítulos",total>=500],
    ["👑","Bíblia inteira","Leia os 66 livros",full(faixa(0,66))]);
  [7,30,100,365].forEach(function(n){L.push(["🔥",n+" dias seguidos","Leia "+n+" dias sem parar",P.seq>=n]);});
  // selo conquistado não se perde, mesmo se a sequência zerar
  L.forEach(function(s){if(s[3])j.selos[s[1]]=1;else if(j.selos[s[1]])s[3]=true;});
  return L;
}
function badges(){return selos().filter(function(s){return s[3];});}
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
  var h=topbar()+'<div class="hud"><span class="pill">🔥 '+streak()+' dias</span></div>';
  h+=jogoTopo();
  if(feito)h+='<div class="card"><h3>🎉 '+frase()+'</h3></div>';
  h+='<div class="card"><small class="muted">'+(feito?"Leitura de hoje feita ✅":"Hoje")+' · dia '+Math.min(pr.dia+1,plan.days)+'</small><h2 style="font-size:28px">'+esc(list.length?groupTitle(list):"Plano concluído 🎉")+'</h2><div class="jb"><i style="width:'+(list.length?pr.chIndex/list.length*100:100)+'%"></i></div><p class="muted">'+pr.chIndex+' de '+list.length+' capítulos</p>';
  if(list.length)h+='<button class="btn gold" data-start-day="1">Continuar leitura</button><div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-j="curto">Dia corrido: só 1 capítulo</button></div>';
  h+='<div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-choose-plan="1">Trocar plano</button></div></div>';
  if(late>1&&list.length&&!j.red[plan.id])h+='<div class="card"><h3>Que bom te ver!</h3><p class="muted">Você pode seguir no seu ritmo ou dividir o que falta para terminar na data original.</p><button class="btn soft" data-j="red">Redistribuir leituras</button></div>';
  h+=jogoCard();
  var k=0;
  h+='<details class="card"><summary>🏅 Conquistas ('+bs.length+')</summary>'+selos().map(function(s){
    return '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><span style="font-size:26px;width:34px;text-align:center">'+(s[3]?s[0]:"🔒")+'</span><div style="flex:1"><b>'+esc(s[1])+'</b><br><small class="muted">'+esc(s[2])+'</small></div>'+(s[3]?'<button class="btn soft sm" style="width:auto" data-j="share" data-i="'+(k++)+'">Compartilhar</button>':'')+'</div>';
  }).join("")+'</details>';
  h+=jornada(total);
  var av=null;try{av=localStorage.getItem("luzLembrete");}catch(e){}
  h+='<div class="card"><h3>⏰ Hora da leitura</h3>'+(av?'<p style="color:var(--sage);font-weight:700">✅ Lembrete ativo todos os dias às '+esc(av)+'</p>':'<p class="muted">Escolha o horário para receber o aviso no celular.</p>')+'<input type="time" id="jh" aria-label="Horário da leitura" value="'+esc(av||"07:00")+'"><button class="btn '+(av?"soft":"gold")+'" style="margin-top:10px" data-j="on">'+(av?"Mudar horário":"Ativar lembrete")+'</button>'+(av?'<button class="btn soft" style="margin-top:8px" data-j="off">Desativar lembrete</button>':'')+'</div>';
  var rank=[{n:"Você",c:total,s:streak()}].concat(j.grupo).sort(function(a,b){return b.c-a.c;});
  h+='<details class="card"><summary>👥 Meu grupo</summary>'+rank.map(function(m,i){return '<p>'+(i+1)+'º '+esc(m.n)+': '+m.c+' cap. · 🔥'+m.s+(m.d?' <small class="muted">em '+m.d+'</small>':'')+'</p>';}).join("")+'<input id="jn" placeholder="Seu nome" value="'+esc(j.nome)+'"><button class="btn soft" data-j="send">Enviar meu progresso</button><input id="jc" placeholder="Cole aqui o código de um amigo"><button class="btn soft" data-j="add">Adicionar ao grupo</button></details>';
  appEl.innerHTML=h;barEl.innerHTML="";renderNav();if(feito)parabens();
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
  if(t.dataset.selectPlan)setTimeout(function(){scrollTo(0,0);},0);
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

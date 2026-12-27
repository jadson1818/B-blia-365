(function(){
var st=document.createElement("style");
st.textContent=':root:not([data-theme="dark"]){--bg:#EEF5FB;--bg-soft:#E3EFF9;--line:#CFE0EF;--gold:#2F6FB0;--gold-soft:#DCEBF8}.jb{height:12px;border-radius:9px;background:var(--line);overflow:hidden;margin:10px 0}.jb i{display:block;height:100%;background:var(--gold);transition:width .6s}.jm{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin-top:12px}.jf{border:2px solid var(--line);border-radius:14px;padding:8px 4px;text-align:center;font-size:12px}.jf.on{background:var(--gold);border-color:var(--gold);color:#fff}.card summary{font-weight:700;cursor:pointer}.card input{width:100%;padding:10px;margin-top:8px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}';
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
  h+='<div class="card"><small class="muted">'+(feito?"Leitura de hoje feita ✅":"Hoje")+' · dia '+Math.min(pr.dia+1,plan.days)+'</small><h2 style="font-size:28px">'+esc(list.length?groupTitle(list):"Plano concluído 🎉")+'</h2><div class="jb"><i style="width:'+(list.length?pr.chIndex/list.length*100:100)+'%"></i></div><p class="muted">'+pr.chIndex+' de '+list.length+' capítulos</p>';
  if(list.length)h+='<button class="btn gold" data-start-day="1">Continuar leitura</button><div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-j="curto">Dia corrido: só 1 capítulo</button></div>';
  h+='<div class="btn-row" style="margin-top:10px"><button class="btn soft sm" style="flex:1" data-choose-plan="1">Trocar plano</button></div></div>';
  if(late>1&&list.length&&!j.red[plan.id])h+='<div class="card"><h3>Que bom te ver!</h3><p class="muted">Você pode seguir no seu ritmo ou dividir o que falta para terminar na data original.</p><button class="btn soft" data-j="red">Redistribuir leituras</button></div>';
  h+='<details class="card" open><summary>🗺️ Jornada: '+total+' de 1189 capítulos</summary><div class="jm">'+B.map(function(b,i){var n=count(i);return '<div class="jf'+(n===b[1]?" on":"")+'">'+esc(b[0])+'<br>'+(n===b[1]?"★":n+"/"+b[1])+'</div>';}).join("")+'</div></details>';
  h+='<details class="card"><summary>🏅 Conquistas ('+bs.length+')</summary>'+(bs.length?bs.map(function(x,i){return '<p>'+x[0]+' '+esc(x[1])+' <button class="btn soft sm" data-j="share" data-i="'+i+'">Compartilhar</button></p>';}).join(""):'<p class="muted">Termine seu primeiro livro para ganhar um selo.</p>')+'</details>';
  var rank=[{n:"Você",c:total,s:streak()}].concat(j.grupo).sort(function(a,b){return b.c-a.c;});
  h+='<details class="card"><summary>👥 Meu grupo</summary>'+rank.map(function(m,i){return '<p>'+(i+1)+'º '+esc(m.n)+': '+m.c+' cap. · 🔥'+m.s+(m.d?' <small class="muted">em '+m.d+'</small>':'')+'</p>';}).join("")+'<input id="jn" placeholder="Seu nome" value="'+esc(j.nome)+'"><button class="btn soft" data-j="send">Enviar meu progresso</button><input id="jc" placeholder="Cole aqui o código de um amigo"><button class="btn soft" data-j="add">Adicionar ao grupo</button></details>';
  appEl.innerHTML=h;barEl.innerHTML="";renderNav();
};
function send(text,file){
  var data=file&&navigator.canShare&&navigator.canShare({files:[file]})?{files:[file],text:text}:{text:text};
  if(navigator.share)navigator.share(data).catch(function(){});
  else window.open("https://wa.me/?text="+encodeURIComponent(text));
}
function card(b){
  var c=document.createElement("canvas");c.width=c.height=800;var x=c.getContext("2d");
  x.fillStyle="#DCEBF8";x.fillRect(0,0,800,800);x.textAlign="center";x.fillStyle="#1F4E80";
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
  if(a==="share")return card(badges()[+t.dataset.i]);
  if(a==="send"){j.nome=document.getElementById("jn").value.trim()||"Amigo";saveState();return send("LUZ|"+j.nome.replace(/\|/g," ")+"|"+Object.keys(j.lidos).length+"|"+streak()+"|"+todayStr(0));}
  if(a==="add"){var m=document.getElementById("jc").value.match(/LUZ\|([^|]+)\|(\d+)\|(\d+)\|([\d-]+)/);if(!m)return alert("Código não reconhecido.");j.grupo=j.grupo.filter(function(x){return x.n!==m[1];});j.grupo.push({n:m[1],c:+m[2],s:+m[3],d:m[4]});}
  saveState();render();
},true);
})();

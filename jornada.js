(function(){
var st=document.createElement("style");
st.textContent=
':root:not([data-theme="dark"]){--bg:#EEF5FB;--bg-soft:#E3EFF9;--line:#CFE0EF;--gold:#2F6FB0;--gold-soft:#DCEBF8}'+
'.jb{position:relative;height:12px;border-radius:99px;background:var(--bg-soft);border:1px solid var(--line);overflow:hidden;margin:12px 0}'+
'.jb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold),#4B8FD1);transition:width .6s ease;box-shadow:0 0 12px rgba(47,111,176,.28)}'+
'.j-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}'+
'.j-sub{font-size:12px;font-weight:700;color:var(--mute)}'+
'.jm{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin-top:12px}'+
'.jf{position:relative;border:1.5px solid var(--line);border-radius:14px;padding:9px 6px 8px;text-align:center;font-size:12px;background:var(--card);overflow:hidden;transition:transform .14s,border-color .16s}'+
'.jf b{display:block;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.jf small{display:block;font-size:11px;color:var(--mute);font-weight:700;margin-top:2px}'+
'.jf .mini{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--bg-soft)}'+
'.jf .mini span{display:block;height:100%;background:var(--gold)}'+
'.jf.mid{border-color:color-mix(in srgb,var(--gold) 45%,var(--line));background:var(--gold-soft)}'+
'.jf.on{background:linear-gradient(135deg,var(--gold),#23588E);border-color:var(--gold);color:#fff;box-shadow:0 6px 14px rgba(47,111,176,.22)}'+
'.jf.on small{color:rgba(255,255,255,.9)}'+
'.jf.on .mini{display:none}'+
'.j-badge-list{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}'+
'.j-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 11px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--line);font-size:13px;font-weight:700}'+
'.j-rank{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--line);margin-top:8px;font-size:14px}'+
'.j-rank.me{border-color:var(--gold);background:var(--gold-soft)}'+
'.card summary{font-weight:800;cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between}'+
'.card summary::-webkit-details-marker{display:none}'+
'.card input{width:100%;padding:11px 12px;margin-top:9px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font-size:14px}'+
'.card input:focus{outline:none;border-color:var(--gold)}'+
'.j-note{font-size:12px;color:var(--mute);margin-top:8px}';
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
  B.forEach(function(b,i){if(full([i]))L.push(["📖",b[0]]);});
  if(full([0,1,2,3,4]))L.push(["🏔️","Pentateuco"]);
  if(full([39,40,41,42]))L.push(["📜","Evangelhos"]);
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
  var booksDone=B.filter(function(b,i){return count(i)===b[1];}).length;
  var pctCh=list.length?Math.round(pr.chIndex/list.length*100):100;
  saveState();
  var h=topbar()+'<div class="hud"><span class="pill">🔥 '+streak()+' dias</span><span class="pill">⭐ '+P.xp+' XP</span><span class="pill">'+(canRest()?"🛌 1 folga":"🛌 folga usada")+'</span></div>';
  h+='<div class="card"><div class="j-head"><small class="muted" style="font-weight:700">'+(feito?"Leitura de hoje feita ✅":"Hoje")+' · dia '+Math.min(pr.dia+1,plan.days)+' de '+plan.days+'</small><span class="tag gold">'+esc(plan.title)+'</span></div><h2 style="font-family:var(--font-serif);font-size:27px;margin-top:6px">'+esc(list.length?groupTitle(list):"Plano concluído 🎉")+'</h2><div class="jb"><i style="width:'+pctCh+'%"></i></div><div class="j-head"><p class="muted" style="font-size:13px">'+pr.chIndex+' de '+list.length+' capítulos</p><span class="j-sub">'+pctCh+'%</span></div>';
  if(list.length)h+='<button class="btn gold" style="margin-top:12px" data-start-day="1">Continuar leitura</button><div class="btn-row" style="margin-top:9px"><button class="btn soft sm" style="flex:1" data-j="curto">Dia corrido: só 1 capítulo</button><button class="btn soft sm" data-choose-plan="1">Trocar plano</button></div>';
  else h+='<div class="btn-row" style="margin-top:12px"><button class="btn soft sm" style="flex:1" data-choose-plan="1">Trocar plano</button></div>';
  h+='</div>';
  if(late>1&&list.length&&!j.red[plan.id])h+='<div class="card"><h3>Que bom te ver!</h3><p class="muted" style="font-size:14px;margin:6px 0 12px">Você pode seguir no seu ritmo ou dividir o que falta para terminar na data original.</p><button class="btn soft" data-j="red">Redistribuir leituras</button></div>';
  h+='<details class="card" open><summary><span>🗺️ Jornada: '+total+' de 1189 capítulos</span><span class="j-sub">'+booksDone+'/66 livros</span></summary><div class="jm">'+B.map(function(b,i){var n=count(i),full=n===b[1],p=Math.round(n/b[1]*100);return '<div class="jf'+(full?" on":n>0?" mid":"")+'"><b>'+esc(b[0])+'</b><small>'+(full?"★ Completo":n+"/"+b[1])+'</small><div class="mini"><span style="width:'+p+'%"></span></div></div>';}).join("")+'</div></details>';
  h+='<details class="card"><summary><span>🏅 Conquistas</span><span class="j-sub">'+bs.length+' selos</span></summary>'+(bs.length?'<div class="j-badge-list">'+bs.map(function(x,i){return '<div class="j-badge"><span>'+x[0]+'</span><span>'+esc(x[1])+'</span><button class="btn soft sm" data-j="share" data-i="'+i+'">Compartilhar</button></div>';}).join("")+'</div>':'<p class="j-note">Termine seu primeiro livro para ganhar um selo.</p>')+'</details>';
  var rank=[{n:"Você",c:total,s:streak(),me:1}].concat(j.grupo).sort(function(a,b){return b.c-a.c;});
  h+='<details class="card"><summary><span>👥 Meu grupo</span><span class="j-sub">'+rank.length+' leitores</span></summary>'+rank.map(function(m,i){var medal=i===0?"🥇":i===1?"🥈":i===2?"🥉":(i+1)+"º";return '<div class="j-rank'+(m.me?" me":"")+'"><span><b>'+medal+' '+esc(m.n)+'</b>'+(m.d?' <small class="muted">· '+esc(m.d)+'</small>':'')+'</span><span><b>'+m.c+'</b> cap. · 🔥'+m.s+'</span></div>';}).join("")+'<input id="jn" placeholder="Seu nome" value="'+esc(j.nome)+'"><button class="btn soft" style="margin-top:8px" data-j="send">Enviar meu progresso</button><input id="jc" placeholder="Cole aqui o código de um amigo"><button class="btn soft" style="margin-top:8px" data-j="add">Adicionar ao grupo</button></details>';
  appEl.innerHTML=h;barEl.innerHTML="";renderNav();
};
function send(text,file){
  var data=file&&navigator.canShare&&navigator.canShare({files:[file]})?{files:[file],text:text}:{text:text};
  if(navigator.share)navigator.share(data).catch(function(){});
  else window.open("https://wa.me/?text="+encodeURIComponent(text));
}
function card(b){
  var c=document.createElement("canvas");c.width=c.height=800;var x=c.getContext("2d");
  var g=x.createLinearGradient(0,0,800,800);g.addColorStop(0,"#EEF5FB");g.addColorStop(1,"#CFE0EF");
  x.fillStyle=g;x.fillRect(0,0,800,800);
  x.fillStyle="#FFFFFF";x.beginPath();x.roundRect(64,64,672,672,44);x.fill();
  x.textAlign="center";x.fillStyle="#1F4E80";
  x.font="170px sans-serif";x.fillText(b[0],400,320);
  x.font="bold 54px sans-serif";x.fillText(b[1],400,470);
  x.fillStyle="#5B7894";x.font="30px sans-serif";x.fillText("Conquista · Luz Diária",400,555);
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

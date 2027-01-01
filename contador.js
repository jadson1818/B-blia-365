// Conta aberturas e instalações, sem mostrar nada na tela e sem guardar nada no aparelho.
// Não envia nome, leitura, notas nem progresso. Se falhar ou estiver sem internet, o app segue igual.
(function(){
var CONTA="luzdiaria"; // código da conta no GoatCounter; vazio = desligado
if(!CONTA||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return;
var dia="";
function enviar(p,t,evento){
  try{
    var de="";try{de=document.referrer?new URL(document.referrer).origin:"";}catch(e){}
    if(de===location.origin)de="";
    var i=new Image();i.referrerPolicy="no-referrer";
    i.src="https://"+CONTA+".goatcounter.com/count?p="+encodeURIComponent(p)+"&t="+encodeURIComponent(t)+(evento?"&e=1":"")+(de?"&r="+encodeURIComponent(de):"")+"&rnd="+Math.random().toString(36).slice(2);
  }catch(e){}
}
// uma vez ao abrir e uma vez a cada novo dia, para quem deixa o app aberto
function abriu(){
  if(document.hidden)return;
  var h=new Date().toDateString();if(h===dia)return;dia=h;
  var tela=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
  enviar(tela?"/app-instalado":"/navegador",tela?"Aberto pelo app instalado":"Aberto pelo navegador");
}
window.addEventListener("appinstalled",function(){enviar("instalou","Instalou o app",true);});
document.addEventListener("visibilitychange",abriu);
abriu();
})();
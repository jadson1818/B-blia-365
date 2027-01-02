// Desenhos da imagem de compartilhar versículo: o mapa do livro, paisagens, molduras e o bonequinho.
// Tudo é desenhado na hora; só o mapa e os bonequinhos são arquivos do app. Quem mostra a janela e a tirinha é o compartilhar.js.
(function(){
var W=1080,H=1350,SERIF="Literata, Georgia, serif",SANS="Nunito, sans-serif",TITULO='"Baloo 2", Nunito, sans-serif';
var K=1; // tamanho do desenho: 1 na imagem de verdade, menor nas miniaturas (a sombra do canvas não encolhe sozinha)

// ---------- ajudas ----------
function sorte(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function dgr(x,y0,y1,cores){var g=x.createLinearGradient(0,y0,0,y1);cores.forEach(function(c){g.addColorStop(c[0],c[1]);});return g;}
function bola(x,cx,cy,r,cores){var g=x.createRadialGradient(cx,cy,0,cx,cy,r);cores.forEach(function(c){g.addColorStop(c[0],c[1]);});x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r);}
function quadro(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function linhas(x,texto,larg){
  var r=[],l="";
  texto.split(/\s+/).forEach(function(p){var n=l?l+" "+p:p;if(l&&x.measureText(n).width>larg){r.push(l);l=p;}else l=n;});
  r.push(l);return r;
}
var ruido=null;
function textura(x,forca){
  if(K<1)return; // não aparece nas miniaturas
  if(!ruido){ruido=document.createElement("canvas");ruido.width=ruido.height=256;var n=ruido.getContext("2d"),d=n.createImageData(256,256),s=sorte(7);for(var i=0;i<d.data.length;i+=4){var v=s()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}n.putImageData(d,0,0);}
  x.save();x.globalCompositeOperation="overlay";x.globalAlpha=forca;x.fillStyle=x.createPattern(ruido,"repeat");x.fillRect(0,0,W,H);x.restore();
}
// escreve o versículo no maior tamanho que couber entre topo e base, no meio desse espaço
function versiculo(x,v,o){
  var t=o.max||78,alt,ls,peso=o.peso||600,fonte=o.fonte||SERIF,refAlt=o.semRef?0:92;
  for(;;t-=2){x.font=peso+" "+t+"px "+fonte;alt=Math.round(t*(o.entre||1.3));ls=linhas(x,v.text,o.larg);
    var maior=Math.max.apply(0,ls.map(function(l){return x.measureText(l).width;}));
    if((ls.length*alt+refAlt<=o.base-o.topo&&maior<=o.larg)||t<=26)break;}
  for(var a=o.larg/2,b=o.larg,m;b-a>4;){m=(a+b)/2;if(linhas(x,v.text,m).length<=ls.length)b=m;else a=m;}
  ls=linhas(x,v.text,b);
  var tot=ls.length*alt+refAlt,y=o.colar?o.topo:o.topo+(o.base-o.topo-tot)*(o.pos==null?.5:o.pos);
  x.save();x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle=o.cor;
  if(o.brilho){x.shadowColor=o.brilho;x.shadowBlur=K*(o.borrao||18);}
  ls.forEach(function(l,i){x.fillText(l,o.cx||W/2,y+i*alt+t*.95);});
  if(!o.semRef){x.fillStyle=o.corRef||o.cor;x.font="800 42px "+(o.fonteRef||SANS);x.fillText(v.ref+" · "+v.version,o.cx||W/2,y+ls.length*alt+68);}
  x.restore();
  return {topo:y,base:y+tot,t:t};
}
function medir(x,v,o){var c=document.createElement("canvas").getContext("2d");return versiculo(c,v,o);}
// nome do app: "Luz Diária" grande, com a letra dos títulos do app, e "Bíblia em 1 Ano" embaixo
function marca(x,y,cor,corSub,o){
  o=o||{};x.save();x.textAlign="center";if(o.brilho){x.shadowColor=o.brilho;x.shadowBlur=K*(16);}
  x.fillStyle=cor;x.font="800 54px "+TITULO;x.fillText("Luz Diária",W/2,y);
  x.fillStyle=corSub||cor;x.font="800 27px "+SANS;x.fillText("Bíblia em 1 Ano"+(o.mais||""),W/2,y+36);x.restore();
}
function marcaVerde(x,topo,mais){x.save();x.fillStyle="rgba(16,58,33,.9)";quadro(x,W/2-172,topo,344,108,32);x.fill();x.restore();marca(x,topo+55,"#FFFFFF","#FFE7A8",{mais:mais});}

// ---------- terreno ----------
function morro(seed,base,amp){
  var s=sorte(seed),f=[1.1+s()*.8,2.4+s()*1.2,5+s()*2],p=[s()*6.3,s()*6.3,s()*6.3];
  return function(px){var k=px/W*Math.PI;return base-amp*(.62*Math.sin(k*f[0]+p[0])+.28*Math.sin(k*f[1]+p[1])+.1*Math.sin(k*f[2]+p[2]));};
}
function serra(seed,base,amp){
  var s=sorte(seed),n=256,a=new Array(n+1);a[0]=s()-.5;a[n]=s()-.5;
  for(var q=n,k=1;q>1;q/=2,k*=.56)for(var i=q/2;i<n;i+=q)a[i]=(a[i-q/2]+a[i+q/2])/2+(s()-.5)*k*1.5;
  return function(px){var u=Math.max(0,Math.min(n-.001,px/W*n)),j=u|0;return base-amp*(a[j]+(a[j+1]-a[j])*(u-j));};
}
function terra(x,f,cor){x.beginPath();x.moveTo(0,H);for(var p=0;p<=W;p+=4)x.lineTo(p,f(p));x.lineTo(W,H);x.closePath();x.fillStyle=cor;x.fill();}
function cipreste(x,px,py,h,cor){x.fillStyle=cor;x.beginPath();x.moveTo(px,py-h);x.bezierCurveTo(px+h*.16,py-h*.62,px+h*.15,py-h*.16,px+h*.035,py-h*.06);x.lineTo(px+h*.03,py+4);x.lineTo(px-h*.03,py+4);x.lineTo(px-h*.035,py-h*.06);x.bezierCurveTo(px-h*.15,py-h*.16,px-h*.16,py-h*.62,px,py-h);x.fill();}
function oliveira(x,px,py,h,c1,c2,seed){
  var s=sorte(seed);x.save();x.strokeStyle="#5A4630";x.lineCap="round";x.lineWidth=h*.1;x.beginPath();x.moveTo(px,py+4);x.quadraticCurveTo(px-h*.06,py-h*.25,px+h*.03,py-h*.5);x.stroke();
  x.lineWidth=h*.05;x.beginPath();x.moveTo(px-h*.01,py-h*.3);x.lineTo(px-h*.2,py-h*.52);x.moveTo(px,py-h*.34);x.lineTo(px+h*.22,py-h*.55);x.stroke();
  for(var i=0;i<46;i++){var a=s()*6.3,r=Math.sqrt(s()),cx=px+Math.cos(a)*r*h*.42,cy=py-h*.68+Math.sin(a)*r*h*.24;x.fillStyle=i<22?c1:c2;x.globalAlpha=.85;x.beginPath();x.ellipse(cx-(i<22?0:h*.03),cy-(i<22?0:h*.04),h*(.08+s()*.06),h*(.06+s()*.04),0,0,7);x.fill();}
  x.restore();
}
function palmeira(x,px,py,h,cor){
  x.save();x.strokeStyle=cor;x.fillStyle=cor;x.lineCap="round";x.lineWidth=h*.05;x.beginPath();x.moveTo(px,py+4);x.quadraticCurveTo(px+h*.1,py-h*.5,px+h*.04,py-h);x.stroke();
  for(var i=0;i<9;i++){var a=Math.PI*(-1.12+i*.155),l=h*.44,ex=px+h*.04+Math.cos(a)*l,ey=py-h+Math.sin(a)*l*.55+h*.13;x.beginPath();x.moveTo(px+h*.04,py-h);x.quadraticCurveTo(px+h*.04+Math.cos(a)*l*.6,py-h+Math.sin(a)*l*.9-h*.08,ex,ey);x.quadraticCurveTo(px+h*.04+Math.cos(a)*l*.5,py-h+Math.sin(a)*l*.55,px+h*.04,py-h);x.fill();}
  x.restore();
}
function nuvem(x,cx,cy,t,alfa,cor){
  var s=sorte(cx*31+cy|0);x.save();x.globalAlpha=alfa;
  for(var i=0;i<16;i++){var u=(i/15-.5)*2,r=t*(.16+.2*(1-u*u)*(.6+s()*.7)),px=cx+u*t,py=cy-(1-u*u)*t*.16*s();var g=x.createRadialGradient(px,py-r*.25,r*.1,px,py,r);g.addColorStop(0,cor);g.addColorStop(.6,cor);g.addColorStop(1,cor+"00");x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();}
  x.restore();
}
function passaros(x,lista,cor){x.save();x.strokeStyle=cor;x.lineCap="round";lista.forEach(function(p){var t=p[2];x.lineWidth=t*.13;x.beginPath();x.moveTo(p[0]-t,p[1]-t*.3);x.quadraticCurveTo(p[0]-t*.4,p[1]-t*.55,p[0],p[1]);x.quadraticCurveTo(p[0]+t*.4,p[1]-t*.55,p[0]+t,p[1]-t*.3);x.stroke();});x.restore();}
function estrela4(x,cx,cy,r,cor){x.fillStyle=cor;x.beginPath();for(var i=0;i<8;i++){var a=i*Math.PI/4-Math.PI/2,q=i%2?r*.28:r;x[i?"lineTo":"moveTo"](cx+Math.cos(a)*q,cy+Math.sin(a)*q);}x.closePath();x.fill();}

// ---------- paisagens ----------
function amanhecer(x,v){
  x.fillStyle=dgr(x,0,960,[[0,"#C4DDD6"],[.34,"#F5EBCF"],[.66,"#FCD595"],[1,"#F4A35C"]]);x.fillRect(0,0,W,H);
  var sx=735,sy=880;
  x.save();x.globalCompositeOperation="soft-light";x.translate(sx,sy);for(var i=0;i<22;i++){var a=-Math.PI*(i+.5)/22,l=.018+.016*((i*7)%5)/4;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-l)*1300,Math.sin(a-l)*1300);x.lineTo(Math.cos(a+l)*1300,Math.sin(a+l)*1300);x.closePath();x.fillStyle="rgba(255,255,240,.32)";x.fill();}x.restore();
  bola(x,sx,sy,430,[[0,"rgba(255,246,214,1)"],[.16,"rgba(255,240,190,.9)"],[.45,"rgba(255,214,130,.38)"],[1,"rgba(255,200,120,0)"]]);
  x.fillStyle="#FFFBE8";x.beginPath();x.arc(sx,sy,62,0,7);x.fill();
  terra(x,serra(21,965,150),dgr(x,830,1120,[[0,"#D88E5E"],[1,"#F5C68D"]]));
  terra(x,serra(34,1045,165),dgr(x,900,1180,[[0,"#A4705A"],[1,"#DDAA7C"]]));
  terra(x,serra(8,1125,120),dgr(x,1010,1260,[[0,"#63705A"],[1,"#A99B72"]]));
  var m=morro(5,1205,46);terra(x,m,dgr(x,1140,H,[[0,"#3E6B49"],[1,"#1B4431"]]));
  [[70,150],[128,205],[178,128],[905,120],[958,190],[1016,150]].forEach(function(c){cipreste(x,c[0],m(c[0])+8,c[1],"#193C2B");});
  oliveira(x,800,m(800)+8,120,"#2C5638","#3F6F47",3);
  var n=morro(17,1290,26);terra(x,n,dgr(x,1250,H,[[0,"#1F4D36"],[1,"#123425"]]));
  passaros(x,[[250,800,24],[312,772,17],[196,764,15]],"#6B4A35");
  textura(x,.07);
  versiculo(x,v,{topo:90,base:745,larg:850,max:96,cor:"#173B2E",corRef:"#7A3E12",brilho:"rgba(255,248,225,.9)"});
  marca(x,1284,"#FFF6DC","#F7DFA0",{brilho:"rgba(10,40,26,.9)"});
}
function noite(x,v){
  x.fillStyle=dgr(x,0,1130,[[0,"#08112E"],[.45,"#182A60"],[.74,"#3F4B8C"],[.9,"#8C6C9E"],[1,"#DB9C86"]]);x.fillRect(0,0,W,H);
  var s=sorte(44);
  // via láctea
  x.save();x.translate(560,470);x.rotate(-.62);for(var k=0;k<26;k++){var px=(s()-.5)*1500,r=90+s()*130;var g=x.createRadialGradient(px,(s()-.5)*70,0,px,0,r);g.addColorStop(0,"rgba(170,180,240,.11)");g.addColorStop(1,"rgba(170,180,240,0)");x.fillStyle=g;x.fillRect(px-r,-r,2*r,2*r);}
  for(k=0;k<620;k++){x.fillStyle="rgba(235,238,255,"+(.15+s()*.5)+")";x.beginPath();x.arc((s()-.5)*1600,(s()+s()+s()-1.5)*150,.6+s()*1.1,0,7);x.fill();}x.restore();
  for(k=0;k<230;k++){var y=Math.pow(s(),1.25)*980;x.fillStyle=["#FFFFFF","#FFF1CF","#D6E2FF"][k%3];x.globalAlpha=(.35+s()*.65)*(1-y/1300);x.beginPath();x.arc(s()*W,y,.9+s()*s()*2.6,0,7);x.fill();}x.globalAlpha=1;
  [[120,150,17],[980,640,13],[70,700,11],[330,80,10],[690,120,12],[1010,390,10]].forEach(function(e){bola(x,e[0],e[1],e[2]*4,[[0,"rgba(225,232,255,.5)"],[.25,"rgba(200,212,255,.16)"],[1,"rgba(190,205,255,0)"]]);estrela4(x,e[0],e[1],e[2],"#FFF9E4");});
  // lua
  bola(x,905,150,290,[[0,"rgba(200,212,255,.36)"],[.3,"rgba(170,188,250,.16)"],[1,"rgba(150,170,240,0)"]]);
  var l=document.createElement("canvas");l.width=l.height=140;var lx=l.getContext("2d");lx.fillStyle="#FFF3CE";lx.beginPath();lx.arc(70,70,56,0,7);lx.fill();lx.globalCompositeOperation="destination-out";lx.beginPath();lx.arc(44,56,50,0,7);lx.fill();x.drawImage(l,835,80);
  terra(x,serra(12,1085,130),dgr(x,960,1200,[[0,"#3B3F78"],[1,"#6C5B8C"]]));
  terra(x,serra(51,1150,100),dgr(x,1050,1260,[[0,"#222A5C"],[1,"#3B3A70"]]));
  var m=morro(9,1215,36);terra(x,m,dgr(x,1170,H,[[0,"#131B42"],[1,"#090E26"]]));
  // vila com janelas acesas
  bola(x,560,1180,300,[[0,"rgba(255,190,100,.2)"],[.5,"rgba(255,190,100,.06)"],[1,"rgba(255,190,100,0)"]]);
  [[380,64,58],[438,84,86],[516,70,64],[580,96,76],[668,62,52],[724,78,70]].forEach(function(c,i){var b=m(c[0]+c[1]/2)+14;x.fillStyle=i%2?"#1B2450":"#202A5A";x.fillRect(c[0],b-c[2],c[1],c[2]);x.fillStyle="#2E396E";x.fillRect(c[0]-3,b-c[2]-5,c[1]+6,7);x.save();x.shadowColor="#FFC05A";x.shadowBlur=K*(22);x.fillStyle="#FFD27A";x.fillRect(c[0]+c[1]*.28,b-c[2]*.66,13,18);if(i%2)x.fillRect(c[0]+c[1]*.62,b-c[2]*.66,13,18);x.restore();});
  palmeira(x,350,m(350)+14,128,"#0C1230");palmeira(x,838,m(838)+14,150,"#0C1230");cipreste(x,905,m(905)+12,120,"#0C1230");cipreste(x,292,m(292)+12,96,"#0C1230");
  terra(x,morro(27,1298,18),"#070B1F");
  textura(x,.05);
  versiculo(x,v,{topo:215,base:935,larg:850,max:96,cor:"#FFFFFF",corRef:"#FFD98A",brilho:"rgba(6,12,38,.95)",borrao:26});
  marca(x,1280,"#FFFFFF","#FFD98A",{brilho:"rgba(4,8,28,1)"});
}
function mar(x,v){
  var hz=985,s=sorte(90);
  x.fillStyle=dgr(x,0,hz,[[0,"#1D2A5A"],[.34,"#56407F"],[.6,"#A94E78"],[.82,"#EF8459"],[1,"#FFD27C"]]);x.fillRect(0,0,W,hz);
  bola(x,540,hz,560,[[0,"rgba(255,236,170,.95)"],[.22,"rgba(255,205,120,.6)"],[1,"rgba(255,150,90,0)"]]);
  // nuvens compridas perto do horizonte
  x.save();for(var i=0;i<34;i++){var y=700+s()*230,px=s()*W,w=120+s()*260,h=5+s()*12;x.globalAlpha=.1+s()*.2;x.fillStyle=y>840?"#FFE2A6":"#F2A08A";x.beginPath();x.ellipse(px,y,w,h,0,0,7);x.fill();}x.restore();
  x.fillStyle="#FFF4CC";x.beginPath();x.arc(540,hz,98,Math.PI,0);x.fill();
  terra(x,function(p){return hz-Math.max(0,70*Math.sin((p+60)/360*Math.PI))*(p<300?1:0);},"#6A3F6B");
  terra(x,function(p){return hz-(p>770?52*Math.sin((p-770)/420*Math.PI)+8*Math.sin(p/23):0);},"#7B466D");
  x.fillStyle=dgr(x,hz,H,[[0,"#F3A566"],[.12,"#D0706A"],[.45,"#6E4880"],[1,"#1E2957"]]);x.fillRect(0,hz,W,H-hz);
  for(i=0;i<420;i++){var u=Math.pow(s(),1.5),yy=hz+4+u*(H-hz),lg=(8+u*70)*(.5+s()),perto=Math.abs(s()+s()-1);x.globalAlpha=.1+s()*.35;x.fillStyle=i%3?"#FFD08A":"#2A2C63";x.beginPath();x.ellipse(i%3?540+(s()-.5)*(150+u*620)*(.4+perto):s()*W,yy,lg,1.2+u*3.4,0,0,7);x.fill();}
  x.globalAlpha=1;
  // água mais escura embaixo, para o nome do app aparecer
  x.fillStyle=dgr(x,1150,H,[[0,"rgba(24,26,70,0)"],[.5,"rgba(24,26,70,.72)"],[1,"rgba(20,22,62,.92)"]]);x.fillRect(0,1150,W,H-1150);
  // barco de pesca
  x.save();x.translate(800,1040);x.fillStyle="#2B1E44";x.beginPath();x.moveTo(-92,-6);x.quadraticCurveTo(0,20,96,-16);x.quadraticCurveTo(72,36,44,38);x.lineTo(-52,38);x.quadraticCurveTo(-82,24,-92,-6);x.fill();x.fillRect(-7,-150,6,150);
  x.fillStyle="#F8D9A4";x.beginPath();x.moveTo(-2,-168);x.quadraticCurveTo(82,-92,74,-18);x.quadraticCurveTo(28,-34,0,-26);x.closePath();x.fill();x.fillStyle="#DDA777";x.beginPath();x.moveTo(-10,-150);x.quadraticCurveTo(-54,-80,-62,-18);x.quadraticCurveTo(-32,-28,-10,-26);x.closePath();x.fill();
  x.globalAlpha=.35;x.fillStyle="#1E1638";for(i=0;i<9;i++){x.beginPath();x.ellipse((s()-.5)*30,48+i*11,86-i*7,3,0,0,7);x.fill();}x.restore();
  passaros(x,[[262,905,22],[318,878,16],[222,866,13]],"#4A2C55");
  textura(x,.06);
  versiculo(x,v,{topo:95,base:800,larg:860,max:96,pos:.42,cor:"#FFFFFF",corRef:"#FFE3A0",brilho:"rgba(40,20,66,.85)",borrao:26});
  marca(x,1284,"#FFFFFF","#FFE3A0",{brilho:"rgba(16,18,56,1)"});
}
function anemona(x,cx,cy,r,cor,s){
  x.save();x.translate(cx,cy);x.scale(1,.78);x.rotate(s()*6);
  for(var i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);var g=x.createRadialGradient(0,0,0,0,-r*.5,r);g.addColorStop(0,cor[1]);g.addColorStop(1,cor[0]);x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(r*.62,-r*.3,r*.5,-r*1.05,0,-r);x.bezierCurveTo(-r*.5,-r*1.05,-r*.62,-r*.3,0,0);x.fill();x.restore();}
  x.fillStyle=cor[2];x.beginPath();x.arc(0,0,r*.24,0,7);x.fill();x.restore();
}
function floresCampo(x,topo,qtd,seed,livre){
  var s=sorte(seed),tipos=[["#D92B2B","#8E1420","#22121A"],["#FFFFFF","#F4E9D8","#E9A52F"],["#E8588B","#B62C66","#3A1428"],["#FFFFFF","#EFEAF7","#E9A52F"]],l=[];
  for(var i=0;i<qtd;i++){var u=Math.pow(s(),1.15);l.push([s()*W,topo+u*(H-topo+10),5+u*25,i%7===0?2:i%2]);}
  l.sort(function(a,b){return a[1]-b[1];}).forEach(function(f){if(livre&&livre(f[0],f[1]))return;x.strokeStyle="#2D6B33";x.lineWidth=Math.max(1,f[2]*.13);x.beginPath();x.moveTo(f[0],f[1]);x.quadraticCurveTo(f[0]+f[2]*.3,f[1]+f[2],f[0],f[1]+f[2]*2.2);x.stroke();anemona(x,f[0],f[1],f[2],tipos[f[3]],s);});
}
function capim(x,topo,qtd,seed){var s=sorte(seed);for(var i=0;i<qtd;i++){var u=s(),y=topo+u*(H-topo+20),h=10+u*44,px=s()*W;x.strokeStyle=["#3F8A3C","#67AC4A","#2D6B33","#8CC75D"][i%4];x.globalAlpha=.75;x.lineWidth=1+u*2.4;x.beginPath();x.moveTo(px,y);x.quadraticCurveTo(px+(s()-.5)*8,y-h*.6,px+(s()-.5)*26,y-h);x.stroke();}x.globalAlpha=1;}
function ceuDia(x){
  x.fillStyle=dgr(x,0,900,[[0,"#8CCBE2"],[.55,"#CFEBEC"],[1,"#FFF4D2"]]);x.fillRect(0,0,W,H);
  bola(x,930,110,420,[[0,"rgba(255,250,215,.95)"],[.2,"rgba(255,246,200,.55)"],[1,"rgba(255,246,200,0)"]]);
}
function campo(x,v){
  ceuDia(x);
  nuvem(x,150,120,210,.9,"#FFFFFF");nuvem(x,960,800,190,.85,"#FFFFFF");nuvem(x,190,835,160,.75,"#FFFFFF");
  terra(x,morro(14,905,48),dgr(x,850,1020,[[0,"#A8CFA9"],[1,"#CFE2A8"]]));
  terra(x,morro(31,965,52),dgr(x,900,1120,[[0,"#8CC072"],[1,"#B8D67C"]]));
  var m=morro(3,1030,44);terra(x,m,dgr(x,980,H,[[0,"#7DBB55"],[.4,"#57A046"],[1,"#2F7A38"]]));
  oliveira(x,880,m(880)+14,230,"#4E7F46","#7BA65F",12);[[120,120],[165,160],[205,104]].forEach(function(c){cipreste(x,c[0],m(c[0])+8,c[1],"#2C6340");});
  capim(x,1060,520,5);floresCampo(x,1085,120,61);
  textura(x,.06);
  versiculo(x,v,{topo:85,base:775,larg:860,max:96,cor:"#0F3A46",corRef:"#8E1F2A",brilho:"rgba(255,255,255,.85)",borrao:22});
  marcaVerde(x,1224);
}

// ---------- molduras ----------
function ouro(x,a,b,c,d){var g=x.createLinearGradient(a,b,c,d);[[0,"#8A5F14"],[.2,"#E6BE5E"],[.38,"#B98222"],[.55,"#F6E2A0"],[.72,"#B47C1C"],[.88,"#E9C567"],[1,"#8A5F14"]].forEach(function(p){g.addColorStop(p[0],p[1]);});return g;}
function papel(x,c1,c2){var g=x.createRadialGradient(W/2,H*.46,120,W/2,H*.5,900);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,H);}
function voluta(x,cx,cy,r,ini,voltas,sent){x.beginPath();for(var i=0;i<=60;i++){var u=i/60,a=ini+sent*u*voltas*Math.PI*2,q=r*(1-u*.86);x[i?"lineTo":"moveTo"](cx+Math.cos(a)*q,cy+Math.sin(a)*q);}x.stroke();}
function folha(x,px,py,ang,l,g,cor,veio){x.save();x.translate(px,py);x.rotate(ang);x.fillStyle=cor;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(l*.3,-g,l*.75,-g*.8,l,0);x.bezierCurveTo(l*.75,g*.8,l*.3,g,0,0);x.fill();if(veio){x.strokeStyle=veio;x.lineWidth=1.6;x.beginPath();x.moveTo(l*.06,0);x.lineTo(l*.9,0);x.stroke();}x.restore();}
function canto(x){ // desenhado para o canto de cima, à esquerda
  x.lineCap="round";x.lineWidth=8;
  voluta(x,190,128,44,Math.PI*.5,1.35,-1);voluta(x,128,190,44,0,1.35,1);
  x.beginPath();x.moveTo(190,172);x.bezierCurveTo(150,176,118,150,100,100);x.stroke();x.beginPath();x.moveTo(172,190);x.bezierCurveTo(176,150,150,118,100,100);x.stroke();
  x.lineWidth=6;voluta(x,290,106,26,Math.PI,1.2,1);voluta(x,106,290,26,-Math.PI/2,1.2,-1);
  x.beginPath();x.moveTo(234,128);x.quadraticCurveTo(250,112,264,106);x.stroke();x.beginPath();x.moveTo(128,234);x.quadraticCurveTo(112,250,106,264);x.stroke();
  [[176,176,Math.PI*.25,74,17],[170,180,Math.PI*.42,58,13],[180,170,Math.PI*.08,58,13],[330,100,-.12,60,11],[100,330,Math.PI/2+.12,60,11],[236,150,.5,40,10],[150,236,1.07,40,10]].forEach(function(f){folha(x,f[0],f[1],f[2],f[3],f[4],x.strokeStyle);});
  x.beginPath();x.arc(98,98,15,0,7);x.fillStyle=x.strokeStyle;x.fill();
}
function livroLuz(x,cx,cy,t,cor){
  x.save();x.translate(cx,cy);x.strokeStyle=cor;x.fillStyle=cor;x.lineCap="round";x.lineJoin="round";x.lineWidth=t*.075;
  x.beginPath();x.moveTo(0,t*.1);x.bezierCurveTo(-t*.3,-t*.16,-t*.72,-t*.12,-t*.95,-t*.02);x.lineTo(-t*.95,t*.56);x.bezierCurveTo(-t*.7,t*.46,-t*.3,t*.44,0,t*.68);x.bezierCurveTo(t*.3,t*.44,t*.7,t*.46,t*.95,t*.56);x.lineTo(t*.95,-t*.02);x.bezierCurveTo(t*.72,-t*.12,t*.3,-t*.16,0,t*.1);x.lineTo(0,t*.68);x.stroke();
  for(var i=0;i<7;i++){var a=-Math.PI/2+(i-3)*.36,r1=t*.5,r2=t*(i%2?.78:.96);x.beginPath();x.moveTo(Math.cos(a)*r1,Math.sin(a)*r1+t*.1);x.lineTo(Math.cos(a)*r2,Math.sin(a)*r2+t*.1);x.stroke();}
  x.restore();
}
function classica(x,v){
  papel(x,"#FFFBEF","#EAD6A6");textura(x,.22);
  var o=ouro(x,0,0,W,H);
  x.save();x.shadowColor="rgba(90,58,10,.35)";x.shadowBlur=K*(10);x.shadowOffsetY=K*(3);x.strokeStyle=o;x.lineWidth=16;x.strokeRect(44,44,W-88,H-88);x.restore();
  x.strokeStyle="#7A5210";x.lineWidth=1.5;x.strokeRect(35,35,W-70,H-70);x.strokeRect(53,53,W-106,H-106);
  x.strokeStyle=o;x.lineWidth=4;x.beginPath();[[400,80,W-400,80],[400,H-80,W-400,H-80],[80,400,80,H-400],[W-80,400,W-80,H-400]].forEach(function(l){x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);});x.stroke();
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(function(e){x.save();x.translate(e[0]<0?W:0,e[1]<0?H:0);x.scale(e[0],e[1]);x.strokeStyle=ouro(x,60,60,380,380);canto(x);x.restore();});
  livroLuz(x,W/2,222,62,"#A8741A");
  var r=versiculo(x,v,{topo:310,base:1080,larg:740,max:92,cor:"#33240F",corRef:"#8A5A10"});
  x.strokeStyle="#B98222";x.lineWidth=3;x.beginPath();x.moveTo(W/2-150,1126);x.lineTo(W/2-26,1126);x.moveTo(W/2+26,1126);x.lineTo(W/2+150,1126);x.stroke();estrela4(x,W/2,1126,17,"#B98222");
  marca(x,1210,"#6B430A","#7E5310");
}
function ramos(x,v){
  papel(x,"#FFFFFF","#E3EBD3");textura(x,.14);
  var s=sorte(19),cx=W/2,cy=622,rx=428,ry=536;
  function pt(a){var c=Math.cos(a),q=Math.sin(a),p=.78;return [cx+rx*Math.sign(c)*Math.pow(Math.abs(c),p),cy+ry*Math.sign(q)*Math.pow(Math.abs(q),p)];}
  [1,-1].forEach(function(lado){
    var fim=1.43,n=34,pts=[];
    for(var i=0;i<=n;i++){var a=Math.PI/2-lado*(.05+(Math.PI-.05-(Math.PI/2-fim))*i/n);pts.push(pt(a));}
    x.strokeStyle="#7A6540";x.lineCap="round";for(i=1;i<=n;i++){x.lineWidth=9*(1-i/n)+2.5;x.beginPath();x.moveTo(pts[i-1][0],pts[i-1][1]);x.lineTo(pts[i][0],pts[i][1]);x.stroke();}
    for(i=1;i<=n;i++){
      var p=pts[i],q=pts[i-1],t=Math.atan2(p[1]-q[1],p[0]-q[0]),l=(104-i*1.05)*(.86+s()*.28),g=17+s()*5;
      [1,-1].forEach(function(d,k){var cor=[["#5E7F4A","#466638"],["#7E9C63","#5E7F4A"],["#9DB584","#7A9660"]][(i+k*2+(s()*2|0))%3],gr=x.createLinearGradient(0,-g,0,g);gr.addColorStop(0,cor[0]);gr.addColorStop(1,cor[1]);folha(x,p[0],p[1],t+d*(.5+s()*.3),l,g,gr,"rgba(255,255,255,.35)");});
      if(i%5===3&&i<n-3){var oa=t+(i%2?1:-1)*1.5,ox=p[0]+Math.cos(oa)*36,oy=p[1]+Math.sin(oa)*36;x.strokeStyle="#7A6540";x.lineWidth=2.5;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(ox,oy);x.stroke();var og=x.createRadialGradient(ox-5,oy-7,2,ox,oy,20);og.addColorStop(0,"#8D7FA0");og.addColorStop(1,"#3B2F4D");x.save();x.translate(ox,oy);x.rotate(oa);x.fillStyle=og;x.beginPath();x.ellipse(6,0,19,14,0,0,7);x.fill();x.restore();}
    }
    folha(x,pts[n][0],pts[n][1],Math.atan2(pts[n][1]-pts[n-1][1],pts[n][0]-pts[n-1][0]),70,15,"#7E9C63","rgba(255,255,255,.35)");
  });
  x.save();x.translate(cx,cy+ry+2);x.scale(.9,.9);x.fillStyle="#C58B1E";[1,-1].forEach(function(d){x.save();x.scale(d,1);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(30,-46,92,-44,86,-4);x.bezierCurveTo(82,28,30,22,0,0);x.fill();x.fillStyle="#A8741A";x.beginPath();x.moveTo(4,6);x.quadraticCurveTo(34,30,66,62);x.lineTo(44,62);x.lineTo(36,80);x.quadraticCurveTo(16,40,-4,8);x.closePath();x.fill();x.fillStyle="#F0CF84";x.beginPath();x.moveTo(22,-8);x.bezierCurveTo(40,-28,70,-26,68,-5);x.bezierCurveTo(64,10,38,6,22,-8);x.fill();x.restore();x.fillStyle="#C58B1E";});x.fillStyle="#E2B04A";quadro(x,-17,-17,34,36,11);x.fill();x.restore();
  versiculo(x,v,{topo:240,base:990,larg:640,max:82,cor:"#22381F",corRef:"#4B6A35"});
  marca(x,1287,"#2F4F22","#4B6A35");
}
function vitral(x,v){
  var s=sorte(23),cx=W/2,cy=560,n=26,aneis=[300,520,640,770,930,1250],g=[];
  for(var r=0;r<aneis.length;r++){g[r]=[];for(var i=0;i<n;i++){var a=(i+(r%2?.5:0)+(s()-.5)*.34)/n*Math.PI*2,q=aneis[r]*(1+(s()-.5)*.1);g[r][i]=[cx+Math.cos(a)*q,cy+Math.sin(a)*q*1.08];}}
  var cores=[["#F6C445","#F2A52B","#FBE08A"],["#E4572E","#F08A3C","#C9302C","#F6B53D"],["#1F7A8C","#2F6DB5","#2A9D8F","#7B3FA0"],["#1D4E9E","#274690","#156064","#5B2A86"],["#14306B","#1B3F7D","#0F4C4A","#3B1D66"]];
  function vidro(p,cor){x.beginPath();p.forEach(function(k,i){x[i?"lineTo":"moveTo"](k[0],k[1]);});x.closePath();
    var mx=p.reduce(function(t,k){return t+k[0];},0)/p.length,my=p.reduce(function(t,k){return t+k[1];},0)/p.length;x.fillStyle=cor;x.fill();
    x.save();x.clip();x.globalCompositeOperation="soft-light";bola(x,mx-20,my-25,150,[[0,"rgba(255,255,255,.95)"],[1,"rgba(0,0,0,.35)"]]);x.restore();
    x.strokeStyle="#241A14";x.lineWidth=9;x.lineJoin="round";x.stroke();x.strokeStyle="rgba(255,255,255,.13)";x.lineWidth=2;x.stroke();}
  x.fillStyle="#14306B";x.fillRect(0,0,W,H);
  for(r=0;r<aneis.length-1;r++)for(i=0;i<n;i++){var j=(i+1)%n,a1=g[r][i],a2=g[r][j],c=cores[r];
    if(r%2===0){vidro([a1,g[r+1][i],a2],c[s()*c.length|0]);vidro([g[r+1][i],a2,g[r+1][j]],c[s()*c.length|0]);}
    else{vidro([a1,g[r+1][i],g[r+1][j]],c[s()*c.length|0]);vidro([a1,a2,g[r+1][j]],c[s()*c.length|0]);}}
  // claridade vindo de cima
  x.save();x.globalCompositeOperation="soft-light";bola(x,cx,300,900,[[0,"rgba(255,255,255,.6)"],[1,"rgba(0,0,0,.25)"]]);x.restore();
  function arco(m){var e=128+m,d=W-e,b=1236-m,o=470;x.beginPath();x.moveTo(e,b);x.lineTo(e,o);x.bezierCurveTo(e+4,o-190,cx-150,150+m*1.2,cx,92+m*1.25);x.bezierCurveTo(cx+150,150+m*1.2,d-4,o-190,d,o);x.lineTo(d,b);x.closePath();}
  x.save();x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=K*(40);arco(0);x.fillStyle="#241A14";x.fill();x.restore();
  arco(9);x.fillStyle=ouro(x,128,92,952,1236);x.fill();arco(28);x.fillStyle="#241A14";x.fill();
  arco(34);var f=x.createRadialGradient(cx,600,60,cx,660,720);f.addColorStop(0,"#FFFDF4");f.addColorStop(1,"#F7E5B8");x.fillStyle=f;x.fill();x.save();arco(34);x.clip();textura(x,.16);x.restore();
  livroLuz(x,cx,330,52,"#A8741A");
  versiculo(x,v,{topo:400,base:1060,larg:640,max:82,cor:"#2A1B3D",corRef:"#A3281F"});
  marca(x,1136,"#5A3A0A","#7A5210");
}

// ---------- bonequinho ----------
function pessoa(x,im,cx,pe,maxH,maxW){
  var e=Math.min(maxH/im.naturalHeight,maxW/im.naturalWidth),w=im.naturalWidth*e,h=im.naturalHeight*e;
  x.save();x.translate(cx,pe-6);x.scale(1,.16);bola(x,0,0,w*.56,[[0,"rgba(20,40,20,.55)"],[.6,"rgba(20,40,20,.3)"],[1,"rgba(20,40,20,0)"]]);x.restore();
  x.drawImage(im,cx-w/2,pe-h,w,h);return {topo:pe-h,w:w,h:h};
}
function colina(x,base){
  terra(x,morro(14,base-130,44),dgr(x,base-190,base,[[0,"#A8CFA9"],[1,"#CFE2A8"]]));
  terra(x,morro(31,base-70,46),dgr(x,base-130,base+60,[[0,"#8CC072"],[1,"#B8D67C"]]));
}
function balao(x,v,im){
  ceuDia(x);nuvem(x,120,830,170,.9,"#FFFFFF");nuvem(x,965,770,180,.85,"#FFFFFF");
  colina(x,1090);
  var m=morro(3,1120,30);terra(x,m,dgr(x,1080,H,[[0,"#86C25A"],[.5,"#57A046"],[1,"#357F3B"]]));
  // caminho
  x.save();x.fillStyle=dgr(x,1100,H,[[0,"#F3DDA6"],[1,"#DDB775"]]);x.beginPath();x.moveTo(250,H);x.bezierCurveTo(330,1230,470,1210,505,m(520)+4);x.lineTo(560,m(560)+4);x.bezierCurveTo(600,1210,760,1230,840,H);x.closePath();x.fill();x.restore();
  cipreste(x,92,m(92)+8,210,"#2C6340");cipreste(x,160,m(160)+8,150,"#3A7549");oliveira(x,935,m(935)+14,250,"#4E7F46","#7BA65F",12);
  capim(x,1150,260,5);floresCampo(x,1170,80,61,function(a,b){return Math.abs(a-545)<(b-1080)*1.25+70;});
  var op={topo:112,base:640,larg:800,max:88,peso:700,fonte:TITULO,entre:1.16,cor:"#23382F",corRef:"#B4430F"},md=medir(x,v,op),alto=Math.max(md.base-md.topo+96,250),pe=1222,bh=alto,by=Math.max(54,(660-bh)*.55);
  var altura=Math.min(740,pe-(by+bh)-64);
  // balão
  x.save();x.shadowColor="rgba(30,60,50,.35)";x.shadowBlur=K*(34);x.shadowOffsetY=K*(12);x.fillStyle="#FFFDF7";quadro(x,70,by,W-140,bh,58);x.fill();x.restore();
  x.fillStyle="#FFFDF7";x.strokeStyle="#E9A52F";x.lineWidth=7;x.lineJoin="round";
  x.beginPath();var b=by+bh,e=70,d=W-70,r=58;x.moveTo(e+r,by);x.arcTo(d,by,d,b,r);x.arcTo(d,b,e,b,r);x.lineTo(640,b);x.quadraticCurveTo(610,b+38,560,b+54);x.quadraticCurveTo(568,b+22,548,b);x.arcTo(e,b,e,by,r);x.arcTo(e,by,d,by,r);x.closePath();x.fill();x.stroke();
  op.topo=by+40;op.base=b-34;versiculo(x,v,op);
  pessoa(x,im,540,pe,altura,820);
  textura(x,.07);
  marcaVerde(x,1230);
}
function figurinha(x,v,quem){
  var so=quem.length===1;
  papel(x,"#FFF9E8","#F3E2BA");textura(x,.14);
  [[78,82,34],[W-78,82,34],[128,134,13],[W-128,134,13]].forEach(function(e){estrela4(x,e[0],e[1],e[2],"#E2B04A");});
  function arco(m){var e=66+m,d=W-66-m,b=1292-m,o=330;x.beginPath();x.moveTo(e+34,b);x.arcTo(e,b,e,b-40,34);x.lineTo(e,o);x.bezierCurveTo(e,o-70,e+70,o-96,e+116,o-108);x.bezierCurveTo(e+190,62+m,d-190,62+m,d-116,o-108);x.bezierCurveTo(d-70,o-96,d,o-70,d,o);x.lineTo(d,b-40);x.arcTo(d,b,d-34,b,34);x.closePath();}
  x.save();x.shadowColor="rgba(90,58,10,.4)";x.shadowBlur=K*(30);x.shadowOffsetY=K*(8);arco(0);x.fillStyle="#FFFFFF";x.fill();x.restore();
  arco(14);x.fillStyle=ouro(x,80,60,1000,1290);x.fill();arco(30);x.fillStyle="#FFF6DC";x.fill();
  x.save();arco(36);x.clip();
  x.fillStyle=dgr(x,60,1000,[[0,"#BFE2E8"],[.5,"#FFF7DF"],[1,"#FFEBC0"]]);x.fillRect(0,0,W,H);
  bola(x,W/2,620,520,[[0,"rgba(255,253,244,1)"],[.6,"rgba(255,253,244,.8)"],[1,"rgba(255,253,244,0)"]]);
  colina(x,1130);var m=morro(3,1150,24);terra(x,m,dgr(x,1110,1290,[[0,"#86C25A"],[1,"#3F8C40"]]));
  (so?[[190,150],[232,104],[858,112],[900,160]]:[[418,120],[452,84],[640,96],[672,128]]).forEach(function(c,i){cipreste(x,c[0],m(c[0])+6,c[1],i%3?"#2C6340":"#3A7549");});
  capim(x,1170,170,8);floresCampo(x,1180,46,33,function(a){return so?Math.abs(a-540)<130:Math.abs(a-250)<110||Math.abs(a-830)<110;});
  textura(x,.1);x.restore();
  // faixa com a referência
  x.save();x.shadowColor="rgba(90,58,10,.35)";x.shadowBlur=K*(14);x.shadowOffsetY=K*(5);x.fillStyle="#C58B1E";
  [[1],[-1]].forEach(function(k){x.save();x.translate(W/2,0);x.scale(k[0],1);x.beginPath();x.moveTo(300,212);x.lineTo(412,232);x.lineTo(378,272);x.lineTo(412,318);x.lineTo(300,300);x.closePath();x.fill();x.restore();});
  x.fillStyle=dgr(x,170,290,[[0,"#FFF3CF"],[1,"#F0CF84"]]);x.beginPath();x.moveTo(W/2-340,202);x.quadraticCurveTo(W/2,142,W/2+340,202);x.lineTo(W/2+340,300);x.quadraticCurveTo(W/2,240,W/2-340,300);x.closePath();x.fill();x.restore();x.strokeStyle="#A8741A";x.lineWidth=4;x.stroke();
  var ref=v.ref,tf=60;x.textAlign="center";x.fillStyle="#5A3A0A";for(;;tf-=2){x.font="800 "+tf+"px "+TITULO;if(x.measureText(ref).width<560||tf<30)break;}
  // letras acompanham a curva da faixa
  var larg=x.measureText(ref).width,px=W/2-larg/2;ref.split("").forEach(function(l,i){var ate=x.measureText(ref.slice(0,i)).width,w=x.measureText(l).width,mx=px+ate+w/2,u=(mx-W/2)/340;x.save();x.translate(mx,221+30*u*u+tf*.33);x.rotate(u*.17);x.fillText(l,0,0);x.restore();});
  versiculo(x,v,{topo:330,base:so?735:850,larg:770,max:100,peso:700,fonte:TITULO,entre:1.16,semRef:1,cor:"#23382F"});
  if(so){
    pessoa(x,quem[0],540,1216,460,620);
    // plaquinha de baixo, como nas figurinhas do jogo
    x.save();x.shadowColor="rgba(90,58,10,.35)";x.shadowBlur=K*(12);x.shadowOffsetY=K*(4);x.fillStyle=dgr(x,1228,1332,[[0,"#FFF3CF"],[1,"#F0CF84"]]);quadro(x,W/2-200,1228,400,104,28);x.fill();x.restore();
    x.strokeStyle="#A8741A";x.lineWidth=4;quadro(x,W/2-200,1228,400,104,28);x.stroke();
    marca(x,1281,"#5A3A0A","#6B430A",{mais:" · "+v.version});return;
  }
  [[quem[0],0],[quem[1],1]].forEach(function(p){var im=p[0],l=im.naturalWidth*Math.min(370/im.naturalHeight,290/im.naturalWidth),c=l>240?84+l/2:240;pessoa(x,im,p[1]?W-c:c,1262,370,290);});
  marcaVerde(x,1134," · "+v.version);
}

// ---------- como é hoje (mesmo desenho do compartilhar.js) ----------
function atual(x,v,mapa,salmos1){
  var M=54,E=64,larg=W-2*M-2*E,t=66,alt,ls;
  x.drawImage(mapa,0,salmos1?570:0,W,H,0,0,W,H);
  for(;;t-=2){x.font="600 "+t+"px "+SERIF;alt=Math.round(t*1.32);ls=linhas(x,v.text,larg);if(ls.length*alt<=560||t<=24)break;}
  for(var a=larg/2,b=larg,m;b-a>4;){m=(a+b)/2;if(linhas(x,v.text,m).length<=ls.length)b=m;else a=m;}
  ls=linhas(x,v.text,b);
  var h=E+ls.length*alt+260,y=H-M-h,w=W-2*M;
  x.save();x.shadowColor="rgba(40,30,10,.35)";x.shadowBlur=K*(40);x.shadowOffsetY=K*(12);x.fillStyle="#FBF7EC";quadro(x,M,y,w,h,36);x.fill();x.restore();
  x.strokeStyle="#C58B1E";x.lineWidth=3;quadro(x,M+16,y+16,w-32,h-32,24);x.stroke();
  x.textAlign="center";x.fillStyle="#1F2937";x.font="600 "+t+"px "+SERIF;
  ls.forEach(function(l,i){x.fillText(l,W/2,y+E+i*alt+t*.95);});
  y+=E+ls.length*alt+78;
  x.fillStyle="#1F4D36";x.font="700 42px "+SANS;x.fillText(v.ref+" · "+v.version,W/2,y);
  marca(x,y+80,"#7A4E0A","#7A4E0A");
}
// ---------- bonequinho sozinho em um pedaço do mapa do livro ----------
// um ponto da estrada de cada mapa (1080 x 1920), onde o bonequinho fica em pé; tirado dos caminhos do jogo.js
var ESTRADA={genesis:[565,1830],exodo:[546,1429],levitico:[535,1429],numeros:[537,1429],deuteronomio:[542,1428],josue:[547,1283],"juizes-rute":[533,1561],"1samuel":[539,1485],"2samuel":[537,1546],"1reis":[533,1494],"2reis":[552,1529],"1cronicas":[547,1486],"2cronicas":[533,1354],"esdras-neemias-ester":[537,1512],jo:[550,1448],salmos1:[500,1640],salmos2:[552,1338],salmos3:[552,1343],proverbios:[545,1431],"eclesiastes-cantares":[537,1459],isaias:[538,1478],"isaias-mapa2":[533,1343],jeremias:[549,1384],"lamentacoes-daniel":[555,1516],ezequiel:[545,1566],profetas1:[536,1504],profetas2:[528,1401],mateus:[543,1403],marcos:[537,1430],lucas:[537,1429],joao:[566,1469],atos:[537,1373],romanos:[544,1526],corintios:[551,1396],cartas1:[538,1534],cartas2:[533,1450],cartas3:[543,1550],apocalipse:[545,1418]};
function noMapa(x,v,mapa,im){
  var z=1.35,p=ESTRADA[fundoLivro(v.ref)],sx=Math.max(0,Math.min(1080-W/z,p[0]-W/2/z)),sy=Math.max(0,Math.min(1920-H/z,p[1]-1225/z));
  x.drawImage(mapa,sx,sy,W/z,H/z,0,0,W,H);
  var op={topo:0,base:480,larg:850,max:76,cor:"#1F2937",corRef:"#1F4D36"},md=medir(x,v,op),tot=md.base-md.topo,by=54,bh=tot+174,pe=(p[1]-sy)*z;
  x.save();x.shadowColor="rgba(40,30,10,.4)";x.shadowBlur=K*(40);x.shadowOffsetY=K*(12);x.fillStyle="#FBF7EC";quadro(x,54,by,W-108,bh,36);x.fill();x.restore();
  x.strokeStyle="#C58B1E";x.lineWidth=3;quadro(x,70,by+16,W-140,bh-32,24);x.stroke();
  op.topo=by+42;op.base=op.topo+tot;versiculo(x,v,op);
  marca(x,by+bh-77,"#7A4E0A","#7A4E0A");
  pessoa(x,im,(p[0]-sx)*z,pe,Math.min(640,pe-by-bh-34),760);
}

// ---------- o que cada opção precisa ----------
// roupa do boneco em cada livro, na ordem de B, igual à do jogo
var VESTE=("genesis moises levitico moises moises josue juizes rute "+"rei ".repeat(6)+"cartas cartas rei profeta salmos rei rei rei "+"profeta ".repeat(4)+"daniel "+"profeta ".repeat(4)+"jonas "+"profeta ".repeat(7)+"pescador ".repeat(4)+"cartas ".repeat(22)+"apocalipse").split(" ");
function boneco(ref,quem){
  var i=B.findIndex(function(l){return l[0]===ref.replace(/ \d+:\d+$/,"");}),r=VESTE[i]||"cartas";
  if(r==="rute"&&quem==="menino")r="cartas"; // em Rute só existe o desenho da menina com Noemi
  return "./img/boneco-"+quem+"-"+r+".webp";
}
function abrir(src){return new Promise(function(ok,erro){var i=new Image();i.onload=function(){ok(i);};i.onerror=erro;i.src=src;});}
var letras=null;
function carregarLetras(){
  letras=letras||Promise.all(["600 60px Literata",'700 60px "Baloo 2"','800 60px "Baloo 2"',"600 28px Nunito","700 42px Nunito","800 42px Nunito"].map(function(f){return document.fonts.load(f,"ãÊç");})).catch(function(){letras=null;});
  return Promise.race([letras,new Promise(function(r){setTimeout(r,3000);})]);
}
function bonecoNoMapa(quem){return [function(ref){return ["./img/"+fundoLivro(ref)+".webp",boneco(ref,quem)];},function(x,v,im){noMapa(x,v,im[0],im[1]);}];}
function comBoneco(pinta,quem){return [function(ref){return quem.map(function(q){return boneco(ref,q);});},pinta];}
var semArquivo=function(){return [];};
var OPCOES={
  mapa:[function(ref){return ["./img/"+fundoLivro(ref)+".webp"];},function(x,v,im){atual(x,v,im[0],fundoLivro(v.ref)==="salmos1");}],
  amanhecer:[semArquivo,amanhecer],noite:[semArquivo,noite],mar:[semArquivo,mar],campo:[semArquivo,campo],
  classica:[semArquivo,classica],ramos:[semArquivo,ramos],vitral:[semArquivo,vitral],
  "balao-menino":comBoneco(function(x,v,im){balao(x,v,im[0]);},["menino"]),"balao-menina":comBoneco(function(x,v,im){balao(x,v,im[0]);},["menina"]),
  "mapa-menino":bonecoNoMapa("menino"),"mapa-menina":bonecoNoMapa("menina"),
  figurinha:comBoneco(figurinha,["menino","menina"]),"figurinha-menino":comBoneco(figurinha,["menino"]),"figurinha-menina":comBoneco(figurinha,["menina"])
};
window.ImagemVersiculo={
  lista:[["mapa","Mapa do livro"],["mapa-menino","Menino no mapa"],["mapa-menina","Menina no mapa"],["amanhecer","Amanhecer"],["noite","Noite estrelada"],["mar","Mar da Galileia"],["campo","Lírios do campo"],["classica","Moldura dourada"],["ramos","Ramos de oliveira"],["vitral","Vitral"],["balao-menino","Menino contando"],["balao-menina","Menina contando"],["figurinha","Figurinha dos dois"],["figurinha-menino","Figurinha do menino"],["figurinha-menina","Figurinha da menina"]],
  // devolve o canvas pronto, com a largura pedida (1080 é a imagem de verdade)
  desenhar:async function(v,nome,larg){
    var o=OPCOES[nome],r=await Promise.all([Promise.all(o[0](v.ref).map(abrir)),carregarLetras()]);
    var c=document.createElement("canvas");c.width=larg;c.height=Math.round(larg*H/W);
    var x=c.getContext("2d");x.imageSmoothingQuality="high";
    K=larg/W;x.scale(K,K);o[1](x,v,r[0]);K=1;
    return c;
  }};
})();
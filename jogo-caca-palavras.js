// Prévia: Caça-palavras por temas da Bíblia. As palavras de cada tema estão escritas (ARC) nos capítulos citados.
(function(){
// [chave, título, capítulos onde estão as palavras, versículo do primeiro capítulo mostrado no fim, palavras]
var TEMAS=[
["criacao","A criação do mundo","Gênesis 1",1,"luz trevas céus terra mares erva semente estrelas noite aves peixes baleias gado répteis homem"],
["eden","O jardim do Éden","Gênesis 2,3",8,"jardim árvore fruto serpente Adão Eva rio ouro costela figueira Éden"],
["arca","Noé e a arca","Gênesis 6,7,8",22,"arca Noé chuva janela corvo pomba oliveira Ararate betume porta altar águas"],
["visitas","Abraão recebe visitas","Gênesis 18",14,"Abraão Sara tenda pão vitela manteiga leite filho árvore água"],
["rebeca","Rebeca junto à fonte","Gênesis 24",40,"Rebeca Isaque camelos cântaro fonte servo pendente Labão donzela juramento"],
["escada","O sonho de Jacó","Gênesis 28",15,"Jacó escada anjos pedra Betel terra céus azeite voto coluna"],
["doze-filhos","Os filhos de Jacó","Gênesis 35",3,"Rúben Simeão Levi Judá Issacar Zebulom José Benjamim Naftali Gade Aser"],
["jose","José e seus irmãos","Gênesis 37",3,"José irmãos túnica sonho cova ovelhas Egito prata molhos estrelas"],
["farao","O sonho de Faraó","Gênesis 41",38,"Faraó vacas espigas fome fartura anel trigo carro linho colar ouro"],
["bebe-moises","O bebê Moisés","Êxodo 2",10,"arca menino filha rio irmã ama Moisés juncos betume Faraó"],
["sarca","A sarça que não queimava","Êxodo 3",14,"sarça fogo Moisés rebanho monte Horebe Jetro deserto leite mel"],
["pragas","As pragas do Egito","Êxodo 7,8,9,10",5,"sangue rãs piolhos moscas úlceras sarna saraiva gafanhotos trevas vara"],
["mar","A passagem do mar","Êxodo 14,15",14,"mar vara nuvem vento carros cavalos muro cântico Miriã fogo tamboris"],
["mana","Comida no deserto","Êxodo 16,17",4,"maná codornizes orvalho gômer pão rocha água carne sábado mel"],
["tabernaculo","O tabernáculo","Êxodo 25,26,27",8,"arca mesa castiçal altar cortinas véu azeite ouro tábuas colunas pão"],
["sacerdote","As roupas do sacerdote","Êxodo 28",29,"peitoral éfode manto túnica mitra cinto linho ouro romãs campainhas"],
["pedras","As pedras do peitoral","Êxodo 28",29,"sárdio topázio carbúnculo esmeralda safira diamante jacinto ágata ametista turquesa jaspe"],
["festas","As festas do povo de Deus","Levítico 23",3,"Páscoa sábado primícias pães cordeiro palmas ribeiras sega festa"],
["espias","Os espias na terra prometida","Números 13",30,"Josué Calebe uvas romãs figos leite mel Hebrom ramo cidades cacho"],
["boa-terra","A boa terra","Deuteronômio 8",3,"trigo cevada vides figueiras romeiras oliveiras azeite mel pão ferro cobre ribeiros fontes"],
["jerico","Os muros de Jericó","Josué 6",16,"Jericó arca buzinas sacerdotes muro povo sete Raabe prata Josué"],
["juizes","Os juízes de Israel","Juízes 3,4,6,10,11,12,13",9,"Otniel Eúde Sangar Débora Gideão Tola Jair Jefté Ibsã Elom Abdom Sansão"],
["gideao","Gideão e os trezentos","Juízes 7",7,"Gideão buzinas cântaros tochas trezentos águas arraial sonho pão"],
["rute","A história de Rute","Rute 1,2,3,4",16,"Rute Noemi Boaz Orfa Moabe Belém cevada espigas Obede eira trigo"],
["samuel","O menino Samuel","1 Samuel 1,2,3",27,"Samuel Ana Eli Elcana Siló túnica lâmpada templo voto menino"],
["golias","Davi e Golias","1 Samuel 17",47,"Davi Golias funda seixos ribeiro lança escudo ovelhas leão urso capacete Saul"],
["templo","O templo de Salomão","1 Reis 6",13,"cedro ouro pedras querubins portas palmas flores janelas oliveira Salomão"],
["elias","O profeta Elias","1 Reis 17,18",14,"Elias corvos pão carne farinha azeite panela viúva altar fogo chuva nuvem Carmelo"],
["eliseu","O profeta Eliseu","2 Reis 4,5",2,"Eliseu azeite vasos menino cama mesa farinha Naamã Jordão panela"],
["louvor","Música para Deus","1 Crônicas 15,16",28,"harpas alaúdes címbalos trombetas Asafe arca salmo levitas júbilo Davi"],
["muros","Os muros de Jerusalém","Neemias 2,3,4",18,"muro portas pedras Judá lanças buzina escudos arcos cidade fogo"],
["ester","A rainha Ester","Ester 2,5,7,8",17,"Ester Mardoqueu Assuero Hamã coroa cetro banquete rainha judeus anel"],
["bichos","Os bichos no livro de Jó","Jó 38,39",4,"leoa corvos cabras cavalo avestruz águia gavião cervas jumento"],
["pastor","O Senhor é o meu pastor","Salmos 23",1,"pastor pastos águas alma vara cajado mesa óleo cálice bondade vale"],
["obras","As obras de Deus","Salmos 104",24,"nuvens vento nascentes montes aves cedros cegonha lua sol mar vinho azeite"],
["tudo-louva","Toda a criação louva","Salmos 148",13,"sol lua estrelas céus fogo saraiva neve montes outeiros cedros baleias aves"],
["instrumentos","Instrumentos de louvor","Salmos 149,150",4,"trombeta saltério harpa adufe flauta címbalos cântico cordas"],
["virtuosa","A mulher virtuosa","Provérbios 31",10,"mulher linho rubins fuso roca pão vinha marido filhos mãos lã casa"],
["tempo","Tempo para tudo","Eclesiastes 3",1,"tempo nascer plantar rir chorar abraçar paz curar falar amar edificar"],
["primavera","A primavera chegou","Cantares 2",12,"flores rola figueira vides lírio rosa macieira inverno chuva pomba"],
["reino-paz","O reino de paz","Isaías 11",6,"lobo cordeiro leopardo cabrito bezerro leão vaca ursa boi palha menino"],
["oleiro","O oleiro e o barro","Jeremias 18",6,"oleiro barro vaso rodas mão casa obra Israel"],
["fornalha","A fornalha de fogo","Daniel 3",17,"estátua ouro Sadraque Mesaque forno fogo harpa buzina anjo rei"],
["leoes","A cova dos leões","Daniel 6",22,"Daniel leões cova anjo Dario janelas pedra anel rei jejum"],
["jonas","Jonas e o grande peixe","Jonas 1,2,3,4",17,"Jonas navio mar vento peixe Nínive Társis sortes jejum aboboreira bicho cinza"],
["profetas","Livros dos profetas","*28-39",0,""],
["familia","A família de Jesus","Mateus 1",21,"Abraão Isaque Jacó Judá Boaz Rute Davi Salomão Josafá Ezequias Josias José Maria"],
["magos","Os magos do Oriente","Mateus 2",11,"magos estrela Oriente ouro incenso mirra Belém Herodes menino Egito"],
["belem","A noite em Belém","Lucas 2",11,"pastores anjo manjedoura Belém menino panos rebanho Maria José glória paz"],
["felizes","As bem-aventuranças","Mateus 5",8,"pobres mansos justiça coração céus terra sal luz cidade candeia"],
["pai-nosso","A oração do Pai-Nosso","Mateus 6",33,"pai céus nome reino vontade terra pão dívidas tentação mal glória"],
["discipulos","Os doze discípulos","Mateus 10",32,"Pedro André Tiago João Filipe Bartolomeu Tomé Mateus Tadeu Simão Judas"],
["semeador","As parábolas de Jesus","Mateus 13",44,"aves sol raiz espinhos terra fruto joio trigo mostarda fermento rede tesouro"],
["paes","Pães e peixes","Marcos 6",42,"pães peixes cestos erva multidão cinco dois doze deserto barco"],
["samaritano","O bom samaritano","Lucas 10",27,"samaritano azeite vinho sacerdote levita estalagem caminho próximo Jericó"],
["perdidos","Perdidos e achados","Lucas 15",10,"ovelha dracma filho pai anel bezerro casa porcos fome candeia deserto"],
["zaqueu","Zaqueu na árvore","Lucas 19",10,"Zaqueu Jericó Jesus casa pobres rico multidão salvação"],
["cana","A festa em Caná","João 2",5,"Caná vinho água talhas bodas mãe esposo Galileia Jesus"],
["eu-sou","Eu sou, disse Jesus","João 14,6,8,10,11,15",6,"pão luz porta pastor caminho verdade vida videira ressurreição"],
["ressurreicao","A manhã da ressurreição","João 20",29,"Maria sepulcro pedra lençóis anjos Pedro Tomé paz portas lenço discípulos"],
["pentecostes","O dia de Pentecostes","Atos 2",42,"Pentecostes vento línguas fogo casa Espírito Pedro Jerusalém pão alegria"],
["viagens","As viagens de Paulo","Atos 16,17,18,19,20",31,"Filipos Tessalônica Bereia Atenas Corinto Éfeso Trôade Mileto Derbe Listra"],
["naufragio","O naufrágio de Paulo","Atos 27,28",25,"navio vento âncoras Malta ilha Creta trigo Roma víbora fogo Paulo"],
["fruto","O fruto do Espírito","Gálatas 5",22,"amor gozo paz longanimidade benignidade bondade mansidão temperança Espírito"],
["armadura","A armadura de Deus","Efésios 6",10,"armadura verdade justiça escudo capacete salvação espada Espírito paz oração"],
["amor","O maior é o amor","1 Coríntios 13",13,"amor esperança benigno verdade espelho ciência menino línguas sino fé"],
["herois","Os heróis da fé","Hebreus 11",1,"Abel Enoque Noé Abraão Sara Isaque Jacó José Moisés Raabe Gideão Baraque Sansão Davi Samuel"],
["igrejas","As sete igrejas","Apocalipse 1",8,"Éfeso Esmirna Pérgamo Tiatira Sardes Filadélfia Laodiceia"],
["nova-jerusalem","A Nova Jerusalém","Apocalipse 21,22",4,"cidade portas pérolas ouro muro jaspe rio árvore trono Cordeiro anjos"],
["mulheres","Mulheres da Bíblia","Rute 1;Gênesis 21,24,29;Êxodo 15;Juízes 4;1 Samuel 1;Ester 2;Lucas 1,10;Atos 16",16,"Rute Sara Rebeca Raquel Miriã Débora Ana Ester Maria Marta Lídia Isabel"],
["montes","Montes da Bíblia","Salmos 133;Êxodo 3,19;Gênesis 8;1 Reis 18;Deuteronômio 34;2 Crônicas 3;Juízes 4;1 Samuel 31;Mateus 24",3,"Hermom Sião Sinai Horebe Ararate Carmelo Nebo Moriá Tabor Gilboa Oliveiras"],
["evangelho","Livros do Novo Testamento","*40-66",0,""]
].map(function(t){
  var o={id:t[0],nome:t[1],v:t[3],caps:[]};
  if(t[2][0]==="*"){
    // nomes dos próprios livros; os que têm número (1 Pedro) ficam de fora
    var f=t[2].slice(1).split("-");o.livros=true;
    o.w=B.slice(f[0]-1,+f[1]).map(function(b){return b[0];}).filter(function(n){return !/\d/.test(n);});
    o.caps=[[f[0]-1,1]];o.ref="de "+B[f[0]-1][0]+" a "+B[f[1]-1][0];
  }else{
    t[2].split(";").forEach(function(p){var m=p.match(/^(.+) ([\d,]+)$/);m[2].split(",").forEach(function(c){o.caps.push([BOOK_IDX[m[1]],+c]);});});
    o.w=t[4].split(" ");
    var b0=o.caps[0][0],cs=o.caps.filter(function(c){return c[0]===b0;}).map(function(c){return c[1];}).sort(function(a,b){return a-b;}),u=cs.length-1;
    o.ref=B[b0][0]+" "+cs[0]+(u?(cs[u]-cs[0]===1?" e ":" a ")+cs[u]:"")+(cs.length<o.caps.length?" e outros livros":"");
  }
  return o;
});
var NIVEL=[
  {i:"🌱",n:"Fácil",lado:8,q:5,d:[[1,0],[0,1]]},
  {i:"🌿",n:"Médio",lado:9,q:7,d:[[1,0],[0,1],[1,1]]},
  {i:"🌳",n:"Difícil",lado:10,q:9,d:[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1]]}
];
var OITO=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
var FEIAS=/PUT[AO]|MERD|PORR|BUND|SEXO|FODA|FODE|BOST|CAGA|CAGO|VADI|CORN[AO]|PENIS|CUZA|XOTA|PICA|PEID|MIJ|TESAO|RABO|DIAB|DEMON|SATA/;

var st=document.createElement("style");
st.textContent='.com-jogos button:not(.toda){flex:1 1 40%}'+
'.cp-lista{display:flex;flex-wrap:wrap;gap:6px 8px;margin:10px 0 12px;padding:0;list-style:none}.cp-lista li{padding:4px 10px;border-radius:10px;background:var(--bg-soft);font-size:16px;font-weight:800;letter-spacing:.02em}.cp-lista li.ok{background:var(--sage-soft);color:var(--sage);text-decoration:line-through}@media(max-height:680px){.cp-lista{gap:4px 5px;margin:6px 0 8px}.cp-lista li{padding:1px 7px;font-size:15px}#sala .cp-quadro+.achou{margin:4px 0;min-height:24px}}'+
'#sala>.cp-quadro{max-width:min(520px,calc(100vh - 250px),calc(100dvh - 250px));min-width:min(100%,280px)}.cp-quadro{display:grid;padding:4px;border:2px solid var(--line);border-radius:18px;background:var(--card);touch-action:none;user-select:none;-webkit-user-select:none}'+
'.cp-quadro button{aspect-ratio:1;min-width:0;padding:0;border:0;border-radius:9px;background:none;color:var(--ink);font:800 21px/1 var(--font-sans);display:grid;place-items:center;pointer-events:none}.cp-quadro.n9 button{font-size:20px}.cp-quadro.n10 button{font-size:18px}'+
'.cp-quadro .c0{background:#BFE3C8;color:#173527}.cp-quadro .c1{background:#FFDF94;color:#3a2a05}.cp-quadro .c2{background:#C9DDF7;color:#12294a}.cp-quadro .c3{background:#F6CBBB;color:#4a1a0a}.cp-quadro .c4{background:#DFCFF2;color:#2d1650}'+
'.cp-quadro button.sel{background:var(--acao);color:var(--acao-txt)}.cp-quadro button.dica{outline:3px solid var(--gold);outline-offset:-3px}'+
'.cp-temas{display:grid;gap:8px;margin-top:12px}.cp-temas button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:52px;padding:8px 14px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font-size:17px;font-weight:700;text-align:left}.cp-temas small{display:block;font-weight:500;color:var(--mute);font-size:14px}';
document.head.appendChild(st);

// partida guardada que não vale (uma cópia mexida à mão) é deixada de lado, em vez de travar o jogo
function vale(m){
  var nv=[0,1,2].indexOf(m.nv)>=0&&NIVEL[m.nv],n=nv&&nv.lado,cabe=function(x){return x>=0&&x<n&&x%1===0;};
  return !!nv&&!!tema(m.t)&&typeof m.g==="string"&&m.g.length===n*n&&/^[A-ZÀ-Ý]+$/.test(m.g)&&Array.isArray(m.w)&&m.w.length>0&&m.w.every(function(w){
    return Array.isArray(w)&&/^[A-ZÀ-Ý]+$/.test(w[0])&&OITO.some(function(d){return d[0]===w[3]&&d[1]===w[4];})&&cabe(w[1])&&cabe(w[2])&&cabe(w[1]+w[3]*(w[0].length-1))&&cabe(w[2]+w[4]*(w[0].length-1));
  })&&Array.isArray(m.a)&&m.a.every(function(k){return !!m.w[k];});
}
function G(){
  var j=P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""},g=j.caca;
  if(!g||!Array.isArray(g.vistos))g=j.caca={v:1,n:0,vistos:[],meio:null};
  if(g.meio&&!vale(g.meio))g.meio=null;
  return g;
}
function sorte(n){return Math.floor(Math.random()*n);}
function misturar(a){for(var i=a.length-1;i>0;i--){var k=sorte(i+1),t=a[i];a[i]=a[k];a[k]=t;}return a;}
function tema(id){return TEMAS.filter(function(t){return t.id===id;})[0];}
function tela(h){
  var v=document.getElementById("sala");if(v)v.remove();
  var t=document.createElement("div");t.id="sala";t.innerHTML='<button class="back volta" data-luz="sair-sala">‹ Voltar</button>'+h;
  document.body.appendChild(t);
  t.querySelector(".volta").onclick=function(){if(window.calarTexto)calarTexto();}; // quem fecha a tela é o diario.js
  var f=t.querySelector("h2");f.tabIndex=-1;f.style.outline="none";f.focus({preventScroll:true});
  if(window.travar)travar(350);
  return t;
}
function acenderDia(){
  if(window.acenderDia)return window.acenderDia(todayStr(0)); // se o diario.js um dia abrir essa porta, os troféus saem na hora
  if(!P.j.diario&&window.luzHoje)luzHoje();
  if(P.j.diario)P.j.diario.dias[todayStr(0)]=1;
}

// ---- montagem do quadro
function tirarAcento(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function linha(g,n,x,y,d,q){var r="";for(var i=0;i<q;i++){var a=x+d[0]*i,b=y+d[1]*i;if(a<0||b<0||a>=n||b>=n)return "";r+=g[b*n+a];}return r;}
// quantos lugares diferentes do quadro formam a palavra
function vezes(g,n,w){
  var foi={};
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)OITO.forEach(function(d){
    if(linha(g,n,x,y,d,w.length)===w)foi[[x+y*n,x+d[0]*(w.length-1)+(y+d[1]*(w.length-1))*n].sort().join()]=1;
  });
  return Object.keys(foi).length;
}
function feio(g,n){
  var s=g.map(tirarAcento),L=[],i;
  for(i=0;i<n;i++){L.push([0,i,[1,0]],[i,0,[0,1]],[i,0,[1,1]],[0,i,[1,1]],[i,0,[-1,1]],[n-1,i,[-1,1]]);}
  return L.some(function(l){for(var r="",x=l[0],y=l[1];x>=0&&x<n&&y<n;x+=l[2][0],y+=l[2][1])r+=s[y*n+x];return FEIAS.test(r)||FEIAS.test(r.split("").reverse().join(""));});
}
var ENCHE="AAAAAEEEEEOOOOIIIUUSSSRRRNNNTTTDDMMLLCCPPVGBFHJQZ",RARAS="ÃÇÉÓÍÂÊ";
function escolherPalavras(t,nv){
  var r=[];
  misturar(t.w.map(function(w){return w.toUpperCase();})).sort(function(a,b){return (b.length>3)-(a.length>3);}).forEach(function(w){
    if(r.length>=nv.q||w.length<3||w.length>nv.lado)return;
    var volta=w.split("").reverse().join("");
    if(r.some(function(o){return o.indexOf(w)>=0||w.indexOf(o)>=0||o.indexOf(volta)>=0||volta.indexOf(o)>=0;}))return;
    r.push(w);
  });
  return r;
}
function montar(t,nv){
  var n=nv.lado;
  for(var tentativa=0;tentativa<400;tentativa++){
    var ps=escolherPalavras(t,nv).sort(function(a,b){return b.length-a.length;}),g=[],w=[];
    var coube=ps.every(function(p,k){
      for(var i=0;i<120;i++){
        // reveza a direção para não ficar tudo deitado
        var d=nv.d[i<20?(k+tentativa)%nv.d.length:sorte(nv.d.length)],x=sorte(n),y=sorte(n),fx=x+d[0]*(p.length-1),fy=y+d[1]*(p.length-1),ok=fx>=0&&fy>=0&&fx<n&&fy<n;
        for(var c=0;ok&&c<p.length;c++){var o=g[(y+d[1]*c)*n+x+d[0]*c];if(o&&o!==p[c])ok=false;}
        if(!ok)continue;
        for(c=0;c<p.length;c++)g[(y+d[1]*c)*n+x+d[0]*c]=p[c];
        w.push([p,x,y,d[0],d[1]]);return true;
      }
      return false;
    });
    if(!coube)continue;
    for(var i=0;i<n*n;i++)if(!g[i])g[i]=Math.random()<.05?RARAS[sorte(RARAS.length)]:ENCHE[sorte(ENCHE.length)];
    if(feio(g,n)||ps.some(function(p){return vezes(g,n,p)!==1;}))continue;
    return {g:g.join(""),w:misturar(w)};
  }
  return null;
}

// ---- qual tema vem agora: primeiro os da leitura da pessoa, do capítulo mais novo para o mais antigo
function proximoTema(){
  var g=G(),l=(P.j&&P.j.lidos)||{},ordem={};
  getPlan(P.activePlan).chapters.forEach(function(c,i){if(l[c[0]+"-"+c[1]])ordem[c[0]+"-"+c[1]]=i+1;});
  var nota=function(t){
    var visto=g.vistos.indexOf(t.id);
    if(visto>=0)return -1e6+visto; // o que faz mais tempo volta antes
    var lido=t.livros?0:t.caps.filter(function(c){return c[0]===t.caps[0][0];}).reduce(function(m,c){var k=c[0]+"-"+c[1];return Math.max(m,ordem[k]||(l[k]?1:0));},0);
    return lido?1e4+lido:-TEMAS.indexOf(t);
  };
  return TEMAS.slice().sort(function(a,b){return nota(b)-nota(a);})[0];
}

// ---- telas
var escolhido=null;
function menu(){
  var g=G(),m=g.meio,t=escolhido||proximoTema();
  if(m&&!tema(m.t))m=g.meio=null;
  var e=tela('<h2>Caça-palavras</h2><p class="muted" style="margin:6px 0 14px">Ache as palavras no quadro e passe o dedo por cima delas.</p>'+
    (m?'<button class="btn" data-cp="ir" style="margin-bottom:16px">▶️ Continuar: '+esc(tema(m.t).nome)+'</button>':"")+
    '<p style="font-size:18px"><b>Tema: '+esc(t.nome)+'</b><br><span class="muted" style="font-size:16px">'+esc(t.ref)+(P.version==="NVI"?' · palavras da ARC':'')+'</span></p>'+
    NIVEL.map(function(x,i){return '<button class="btn'+(m||i?" soft":"")+'" style="margin-top:12px" data-cp="'+i+'">'+x.i+" "+x.n+": "+Math.min(x.q,t.w.filter(function(w){return w.length>2&&w.length<=x.lado;}).length)+' palavras</button>';}).join("")+
    '<button class="btn soft" style="margin-top:24px" data-cp="temas">Escolher outro tema</button>');
  e.querySelectorAll("[data-cp]").forEach(function(b){b.onclick=function(){
    var a=b.dataset.cp;
    if(a==="ir")return partida();
    if(a==="temas")return temas();
    novo(t,+a);
  };});
}
function temas(){
  var g=G();
  var e=tela('<h2>Escolha o tema</h2><p class="muted" style="margin:6px 0">'+g.vistos.length+' de '+TEMAS.length+' temas feitos</p><div class="cp-temas">'+TEMAS.map(function(t,i){
    return '<button data-t="'+i+'"><span>'+esc(t.nome)+'<small>'+esc(t.ref)+'</small></span>'+(g.vistos.indexOf(t.id)>=0?'<span aria-label="feito">✅</span>':"")+'</button>';}).join("")+'</div>');
  e.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){escolhido=TEMAS[+b.dataset.t];menu();};});
}
function novo(t,i){
  var q=montar(t,NIVEL[i]);if(!q)return menu();
  G().meio={t:t.id,nv:i,g:q.g,w:q.w,a:[]};escolhido=null;saveState();partida();
}
function partida(){
  var m=G().meio,t=m&&tema(m.t);if(!t)return menu();
  if(m.a.length>=m.w.length)return resultado();
  var nv=NIVEL[m.nv],n=nv.lado,ancora=-1,de=-1,ate=-1,dica=null;
  var e=tela('<small class="muted" style="display:block">'+nv.i+" "+nv.n+" · "+esc(t.ref)+'</small><h2>'+esc(t.nome)+'</h2><ul class="cp-lista">'+m.w.map(function(w){return "<li>"+esc(w[0])+"</li>";}).join("")+'</ul>'+
    '<div class="cp-quadro n'+n+'" style="grid-template-columns:repeat('+n+',1fr)">'+m.g.split("").map(function(l,i){return '<button data-l="'+i+'" aria-label="'+l+', linha '+(Math.floor(i/n)+1)+', coluna '+(i%n+1)+'">'+l+'</button>';}).join("")+'</div>'+
    '<p class="achou" role="status"></p><div class="luz-mais"><button data-cp="dica">💡 Dica</button></div>');
  var quadro=e.querySelector(".cp-quadro"),cs=[].slice.call(quadro.children),msg=e.querySelector(".achou"),lis=[].slice.call(e.querySelectorAll(".cp-lista li"));
  function casas(w){var r=[];for(var i=0;i<w[0].length;i++)r.push((w[2]+w[4]*i)*n+w[1]+w[3]*i);return r;}
  function pintar(k,cor){casas(m.w[k]).forEach(function(i){cs[i].className="c"+cor%5;});lis[k].className="ok";lis[k].setAttribute("aria-label",m.w[k][0]+", achada");}
  m.a.forEach(pintar);
  // da primeira casa até perto do dedo, sempre em linha reta
  function reta(a,b,solta){
    var ax=a%n,ay=Math.floor(a/n),dx=b%n-ax,dy=Math.floor(b/n)-ay,q=Math.max(Math.abs(dx),Math.abs(dy)),r=[a];
    if(!q)return r;
    if(!solta&&dx&&dy&&Math.abs(dx)!==Math.abs(dy))return r;
    var d=OITO[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
    for(var i=1;i<=q;i++){var x=ax+d[0]*i,y=ay+d[1]*i;if(x<0||y<0||x>=n||y>=n)break;r.push(y*n+x);}
    return r;
  }
  function marcar(l){cs.forEach(function(c,i){c.classList.toggle("sel",l.indexOf(i)>=0);});}
  function conferir(l){
    var s=l.map(function(i){return m.g[i];}).join(""),v=s.split("").reverse().join(""),k=-1;
    m.w.forEach(function(w,i){if(m.a.indexOf(i)<0&&(w[0]===s||w[0]===v))k=i;});
    ancora=-1;marcar([]);
    if(k<0){if(l.length>2)msg.textContent="Ainda não. Tente de novo.";return;}
    m.a.push(k);pintar(k,m.a.length-1);cs.forEach(function(c){c.classList.remove("dica");});dica=null;
    var falta=m.w.length-m.a.length;
    msg.textContent="✨ "+m.w[k][0]+(falta?falta===1?". Falta 1.":". Faltam "+falta+".":". Você achou todas!");
    saveState();
    if(!falta)setTimeout(function(){if(e.isConnected)resultado();},900);
  }
  // sem arrastar: um toque na primeira letra e outro na última
  function toque(i){
    if(ancora<0){ancora=i;marcar([i]);msg.textContent="Agora toque na última letra.";return;}
    if(ancora===i){ancora=-1;marcar([]);msg.textContent="";return;}
    var l=reta(ancora,i);
    if(l.length<2){ancora=i;marcar([i]);return;}
    conferir(l);
  }
  function casaEm(ev){
    var r=quadro.getBoundingClientRect(),b=quadro.clientLeft+4,x=Math.floor((ev.clientX-r.left-b)/(r.width-2*b)*n),y=Math.floor((ev.clientY-r.top-b)/(r.height-2*b)*n);
    return Math.max(0,Math.min(n-1,y))*n+Math.max(0,Math.min(n-1,x));
  }
  quadro.addEventListener("pointerdown",function(ev){
    if(de>=0||ev.button>0||m.a.length>=m.w.length)return;
    ev.preventDefault();de=ate=casaEm(ev);try{quadro.setPointerCapture(ev.pointerId);}catch(x){}
    if(ancora<0)marcar([de]);
  });
  quadro.addEventListener("pointermove",function(ev){if(de<0)return;var c=casaEm(ev);if(c===ate)return;ate=c;if(ate!==de)ancora=-1;marcar(reta(de,ate,true));});
  quadro.addEventListener("pointerup",function(ev){if(de<0)return;var a=de,b=casaEm(ev);de=-1;if(a===b)toque(a);else conferir(reta(a,b,true));});
  quadro.addEventListener("pointercancel",function(){de=-1;ancora=-1;marcar([]);});
  // teclado e leitor de tela: o clique chega sem ponteiro
  quadro.addEventListener("click",function(ev){var b=ev.target.closest("[data-l]");if(b&&ev.detail===0&&m.a.length<m.w.length)toque(+b.dataset.l);});
  e.querySelector("[data-cp=dica]").onclick=function(){
    // a primeira dica mostra a letra do começo; a segunda, a do fim
    if(dica===null)for(dica=0;m.a.indexOf(dica)>=0;)dica++;
    if(dica>=m.w.length)return;
    var c=casas(m.w[dica]),um=cs[c[0]].classList.contains("dica");
    cs[um?c[c.length-1]:c[0]].classList.add("dica");
    msg.textContent=(um?"Aqui termina ":"Aqui começa ")+m.w[dica][0]+".";
  };
}
function resultado(){
  var g=G(),m=g.meio;if(!m)return menu();
  var t=tema(m.t),c=t.caps[0],liv=B[c[0]][0];
  g.n++;g.meio=null;g.vistos=[t.id].concat(g.vistos.filter(function(x){return x!==t.id;}));acenderDia();saveState();
  var e=tela('<div class="card revela"><h2>Você achou todas! 🎉</h2><p style="margin-top:8px"><b>'+esc(t.nome)+'</b></p><p data-cp="verso" style="font-size:20px;line-height:1.5;margin:12px 0" hidden></p><button class="btn" style="margin-top:14px" data-cp="outro">Próximo tema</button><button class="btn soft" style="margin-top:12px" data-cp="ler">📖 Reler '+esc(liv)+" "+c[1]+'</button><button class="btn soft" style="margin-top:12px" data-cp="menu">Escolher o nível</button></div>');
  if(t.v)idbGetChapter(P.version==="NVI"?"NVI":"ARC",liv,c[1]).then(function(r){
    var x=r&&r.verses&&r.verses[t.v],p=e.querySelector("[data-cp=verso]");
    if(x){p.innerHTML=esc(x)+'<br><b style="font-size:17px">'+esc(liv)+" "+c[1]+":"+t.v+'</b>';p.hidden=false;}
  });
  e.querySelector("[data-cp=outro]").onclick=function(){novo(proximoTema(),m.nv);};
  e.querySelector("[data-cp=menu]").onclick=menu;
  e.querySelector("[data-cp=ler]").onclick=function(){e.remove();S.bibleBook=liv;S.bibleChapter=c[1];S.tab="bible";render();scrollTo(0,0);};
}

// ---- entrada na tela inicial, junto dos outros jogos
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  var m=appEl.querySelector(".luz .luz-mais");if(!m)return;
  var b=document.createElement("button");b.textContent="🔍 Caça-palavras";b.onclick=function(){escolhido=null;menu();};
  m.classList.add("com-jogos");m.insertBefore(b,m.querySelector("[data-luz=sala]"));
};
window.JOGO_CACA={TEMAS:TEMAS,NIVEL:NIVEL,montar:montar,vezes:vezes,feio:feio};
})();

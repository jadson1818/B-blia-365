// Linha do tempo: numerar os fatos na ordem em que aconteceram e só depois conferir. Cada fato tem a referência de onde foi tirado.
(function(){
// [chave, título, livro, fatos em ordem]; fato = "texto|capítulo:versículo|imagem" (ou "Livro capítulo:versículo" quando muda de livro)
var HISTORIAS=[
["criacao","A criação do mundo","Gênesis",["Deus fez a luz|1:3","Deus fez o céu|1:8","Nasceram as plantas|1:12","Deus fez o sol e a lua|1:16","Deus fez os peixes e as aves|1:21","Deus fez os animais da terra|1:25","Deus fez o homem e a mulher|1:27|eden","Deus descansou|2:2"]],
["eden","Adão e Eva","Gênesis",["Deus plantou um jardim|2:8|eden","Adão deu nome aos animais|2:20","Deus fez a mulher|2:22","A serpente enganou a mulher|3:4","Os dois comeram o fruto|3:6","Eles se esconderam de Deus|3:8","Deus fez roupas para eles|3:21","Eles saíram do jardim|3:23","Nasceu Caim|4:1"]],
["noe","Noé e a arca","Gênesis",["Deus mandou fazer a arca|6:14|quem-noe","Noé entrou na arca com a família|7:7","Choveu quarenta dias|7:12","A arca parou nos montes|8:4","Noé soltou um corvo|8:7","A pomba trouxe uma folha|8:11","Noé saiu da arca|8:18","Noé fez um altar|8:20","Deus pôs o arco nas nuvens|9:13|arca"]],
["abraao","A vida de Abraão","Gênesis",["Deus chamou Abrão|12:1|quem-abraao","Abrão foi ao Egito por causa da fome|12:10","Abrão e Ló se separaram|13:11","Deus mostrou as estrelas a Abrão|15:5","Nasceu Ismael|16:15","Abrão ganhou o nome de Abraão|17:5","Três visitantes chegaram à tenda|18:2","Nasceu Isaque|21:3","Deus deu um carneiro no lugar de Isaque|22:13"]],
["rebeca","Uma noiva para Isaque","Gênesis",["Abraão mandou o servo buscar uma noiva|24:4","O servo orou junto ao poço|24:12","Rebeca deu água ao servo|24:18|quem-rebeca","Rebeca deu água aos camelos|24:20","O servo deu joias a Rebeca|24:22","Rebeca aceitou ir com ele|24:58","Rebeca viu Isaque de longe|24:64","Isaque se casou com Rebeca|24:67"]],
["jaco","A vida de Jacó","Gênesis",["Nasceram Esaú e Jacó|25:26","Esaú vendeu seu direito por comida|25:33","Jacó recebeu a bênção no lugar do irmão|27:28","Jacó sonhou com uma escada|28:12","Jacó encontrou Raquel no poço|29:10","Jacó trabalhou sete anos por Raquel|29:20","Jacó lutou até o dia nascer|32:24","Esaú abraçou Jacó|33:4","Nasceu Benjamim|35:18"]],
["jose","José no Egito","Gênesis",["José ganhou uma túnica colorida|37:3|jose","Os irmãos venderam José|37:28","José foi preso|39:20","José explicou um sonho na prisão|40:12","José explicou o sonho de Faraó|41:25","José virou governador do Egito|41:41","Os irmãos foram comprar trigo|42:3","José contou quem ele era|45:3","José abraçou o pai no Egito|46:29"]],
["moises","Moisés e o povo no Egito","Êxodo",["A mãe pôs Moisés num cesto|2:3","A filha de Faraó adotou Moisés|2:10","Moisés fugiu para Midiã|2:15","Deus falou na sarça|3:4|sarca","Moisés pediu a Faraó para soltar o povo|5:1","A água do rio virou sangue|7:20","O Egito ficou três dias no escuro|10:22","O mar se abriu|14:21|travessia","Miriã cantou com o tamboril|15:20|quem-miria"]],
["deserto","O povo no deserto","Êxodo",["A água amarga ficou doce|15:25","Caiu o maná|16:15","Saiu água da rocha|17:6","Jetro deu um conselho a Moisés|18:19","Deus desceu no monte Sinai|19:20","Deus deu os Dez Mandamentos|20:3|tabuas","O povo fez um bezerro de ouro|32:4","Moisés levou novas tábuas ao monte|34:4","A nuvem cobriu o tabernáculo|40:34|tabernaculo"]],
["numeros","A caminho da terra prometida","Números",["O povo saiu do monte Sinai|10:12|acampamento","Setenta homens ajudaram Moisés|11:24","Os espias trouxeram um cacho de uvas|13:23|espias","O povo teve de andar quarenta anos|14:33","A vara de Arão floresceu|17:8|quem-arao","Moisés feriu a rocha duas vezes|20:11","Moisés levantou a serpente de metal|21:9","A jumenta de Balaão falou|22:28|quem-balaao","Deus escolheu Josué para guiar o povo|27:18|quem-josue"]],
["josue","Josué e a terra prometida","Josué",["Deus animou Josué|1:9|quem-josue","Raabe escondeu os espias|2:4|quem-raabe","O povo passou o Jordão a seco|3:17|josue-1","Josué levantou doze pedras|4:20","O povo celebrou a Páscoa|5:10","O muro de Jericó caiu|6:20","O sol parou|10:13|josue-2","Calebe recebeu Hebrom|14:13|quem-calebe","Josué e sua casa escolheram servir a Deus|24:15|josue-3"]],
["gideao","Gideão e os trezentos","Juízes",["O Anjo do Senhor falou com Gideão|6:12|quem-gideao","Gideão derrubou o altar de Baal|6:27","Gideão pediu o sinal da lã|6:37","Ficaram só trezentos homens|7:7","Gideão ouviu contar um sonho|7:13","Tocaram as buzinas e quebraram os cântaros|7:19","Gideão não quis ser rei|8:23"]],
["sansao","A vida de Sansão","Juízes",["O anjo avisou que nasceria um menino|13:3","Nasceu Sansão|13:24","Sansão venceu um leão|14:6","Sansão achou mel no leão|14:8","Sansão contou um enigma|14:14","Sansão carregou as portas da cidade|16:3","Cortaram o cabelo de Sansão|16:19","Sansão orou pedindo força|16:28|juizes-rute-2"]],
["rute","A história de Rute","Rute",["Noemi foi morar em Moabe|1:2","Rute não quis deixar Noemi|1:16","As duas chegaram a Belém|1:22","Rute foi colher espigas|2:3|juizes-rute-3","Boaz falou bem com Rute|2:8","Rute foi à eira falar com Boaz|3:6","Boaz se casou com Rute|4:13","Deram ao menino o nome de Obede|4:17"]],
["samuel","A vida de Samuel","1 Samuel",["Ana orou pedindo um filho|1:11|quem-ana","Nasceu Samuel|1:20","Ana levou Samuel à casa do Senhor|1:24","Deus chamou Samuel de noite|3:4|1samuel-1","Os filisteus levaram a arca|5:1","A arca voltou puxada por vacas|6:12","O povo pediu um rei|8:5","Samuel ungiu Saul|10:1","Samuel ungiu Davi|16:13"]],
["golias","Davi e Golias","1 Samuel",["Jessé mandou Davi levar comida aos irmãos|17:17","Davi ouviu Golias falar|17:23","Davi disse a Saul que ia lutar|17:32","Davi não quis usar a armadura|17:39","Davi escolheu cinco pedras|17:40|1samuel-2","Davi disse: vou em nome do Senhor|17:45","A pedra acertou Golias|17:49","Os filisteus fugiram|17:51"]],
["davi-jovem","Davi antes de ser rei","1 Samuel",["Samuel ungiu Davi|16:13","Davi tocou harpa para Saul|16:23","Davi venceu Golias|17:50|1samuel-2","Davi e Jônatas ficaram amigos|18:3|quem-jonatas","Mical ajudou Davi a fugir pela janela|19:12","Davi cortou a capa de Saul na caverna|24:4|1samuel-3","Abigail levou comida para Davi|25:18","Davi pegou a lança de Saul de noite|26:12"]],
["davi-rei","O rei Davi","2 Samuel",["Davi foi rei só de Judá|2:4","Davi virou rei de todo o Israel|5:3","Davi tomou Jerusalém|5:7","A arca chegou a Jerusalém com festa|6:15|1cronicas-2","Deus prometeu um trono para sempre|7:16","Davi cuidou de Mefibosete|9:7|2samuel-2","Nasceu Salomão|12:24","Davi fugiu de Absalão|15:14","Davi chorou por Absalão|18:33"]],
["salomao","O rei Salomão","1 Reis",["Salomão foi ungido rei|1:39","Salomão pediu sabedoria|3:9|1reis-1","Salomão descobriu a mãe verdadeira|3:27","Começou a obra do templo|6:1","O templo ficou pronto|6:38|2cronicas-1","A arca foi levada para o templo|8:6","A rainha de Sabá visitou Salomão|10:1|1reis-2","O reino se dividiu|12:20"]],
["elias","O profeta Elias","1 Reis",["Elias avisou que não ia chover|17:1","Os corvos levaram comida a Elias|17:6","A farinha da viúva não acabou|17:16","O filho da viúva voltou a viver|17:22","Desceu fogo do céu no Carmelo|18:38|1reis-3","A chuva voltou|18:45","Um anjo deu comida a Elias|19:5","Elias ouviu uma voz mansa|19:12","Elias pôs a capa sobre Eliseu|19:19"]],
["eliseu","O profeta Eliseu","2 Reis",["Elias subiu ao céu|2:11|2reis-1","Eliseu abriu as águas do Jordão|2:14|quem-eliseu","O azeite da viúva aumentou|4:6","O filho da sunamita voltou a viver|4:35","Naamã entrou no Jordão e sarou|5:14|quem-naama","O ferro do machado flutuou|6:6","O moço viu os carros de fogo|6:17"]],
["reis","Os últimos reis","2 Reis",["Joás virou rei com sete anos|11:21|2reis-2","Israel foi levado para a Assíria|17:6","Deus livrou Jerusalém dos assírios|19:35|quem-ezequias","Acharam o livro da Lei|22:8|2reis-3","Josias celebrou a Páscoa|23:21","Queimaram o templo de Jerusalém|25:9","O rei Joaquim saiu da prisão|25:27"]],
["volta","A volta para Jerusalém","Esdras",["Ciro deixou o povo voltar|1:3|esdras-neemias-ester-1","O povo refez o altar|3:2","Puseram os alicerces do templo|3:10","A obra parou|4:24","Os profetas animaram o povo|5:1","O templo ficou pronto|6:15|profetas2-2","O povo celebrou a Páscoa|6:19","Esdras chegou a Jerusalém|7:8|quem-esdras"]],
["neemias","Neemias e os muros","Neemias",["Neemias chorou por Jerusalém|1:4","O rei deixou Neemias ir|2:6","Neemias viu os muros de noite|2:15","O povo começou a reconstruir|3:1","Trabalharam com a espada na cinta|4:18","O muro ficou pronto|6:15|esdras-neemias-ester-2","Esdras leu a Lei para o povo|8:5","Fizeram festa pelos muros|12:27"]],
["ester","A rainha Ester","Ester",["A rainha Vasti não quis ir à festa|1:12","Ester virou rainha|2:17|esdras-neemias-ester-3","Hamã fez um plano contra os judeus|3:6","Ester pediu que o povo jejuasse|4:16","Ester foi falar com o rei|5:2","Mardoqueu foi honrado num cavalo|6:11","Ester contou quem era o inimigo|7:6","Os judeus criaram a festa de Purim|9:26"]],
["jo","A história de Jó","Jó",["Jó tinha dez filhos e muitos bens|1:2","Jó perdeu tudo e adorou a Deus|1:20|jo-1","Jó ficou doente|2:7","Três amigos foram visitar Jó|2:11","Jó disse: meu Redentor vive|19:25","O jovem Eliú falou|32:6","Deus respondeu a Jó|38:1","Jó orou pelos amigos|42:10","Jó viveu muitos anos mais|42:16|jo-3"]],
["daniel","Daniel na Babilônia","Daniel",["Daniel ganhou um nome novo|1:7","Daniel não quis a comida do rei|1:8","Daniel explicou o sonho da estátua|2:36","Três amigos saíram vivos do fogo|3:26|lamentacoes-daniel-2","O rei viveu como os bichos|4:33|quem-nabucodonosor","Uma mão escreveu na parede|5:5","Daniel foi jogado na cova dos leões|6:16|lamentacoes-daniel-3","Tiraram Daniel da cova sem ferida|6:23"]],
["jonas","Jonas e o grande peixe","Jonas",["Deus mandou Jonas a Nínive|1:2","Jonas fugiu de navio|1:3","Veio uma grande tempestade|1:4","Jogaram Jonas no mar|1:15","Um grande peixe engoliu Jonas|1:17|profetas1-3","Jonas orou dentro do peixe|2:1","O peixe deixou Jonas em terra|2:10","O povo de Nínive creu em Deus|3:5","Uma planta deu sombra a Jonas|4:6"]],
["nascimento","O nascimento de Jesus","Lucas",["O anjo falou com Zacarias|1:13","O anjo falou com Maria|1:30|quem-maria","Maria visitou Isabel|1:40|quem-isabel","Nasceu João Batista|1:57","José e Maria foram a Belém|2:4","Nasceu Jesus|2:7|nascimento","Os pastores acharam o menino|2:16|pastores","Simeão pegou Jesus nos braços|2:28","Aos doze anos, Jesus ficou no templo|2:46"]],
["magos","Os magos e o menino","Mateus",["O anjo falou com José em sonho|1:20|quem-jose-nazare","Os magos chegaram a Jerusalém|2:1","A estrela parou sobre o lugar do menino|2:9","Os magos deram ouro, incenso e mirra|2:11","José fugiu com a família para o Egito|2:14","A família foi morar em Nazaré|2:23","João batizou Jesus|3:16|batismo","Jesus foi tentado no deserto|4:1","Jesus chamou Pedro e André|4:19"]],
["marcos","Jesus no livro de Marcos","Marcos",["João batizou Jesus|1:9|batismo","Jesus chamou os pescadores|1:17","Desceram um paralítico pelo telhado|2:4","Jesus acalmou a tempestade|4:39|milagres","A filha de Jairo voltou a viver|5:42","Jesus deu pão a cinco mil homens|6:44","Jesus andou sobre o mar|6:48","Pedro disse: Tu és o Cristo|8:29|quem-pedro","As roupas de Jesus brilharam no monte|9:3","O cego Bartimeu passou a ver|10:52|quem-bartimeu"]],
["sinais","Jesus no livro de João","João",["A água virou vinho|2:9|joao-1","Nicodemos foi falar com Jesus de noite|3:2|quem-nicodemos","Jesus falou com a samaritana no poço|4:7","Jesus curou um homem no tanque de Betesda|5:8","Jesus deu pão a cinco mil homens|6:10","Um cego de nascença passou a ver|9:7","Lázaro voltou a viver|11:44|joao-2","Jesus lavou os pés dos discípulos|13:5","Jesus ressuscitado falou com Maria|20:16|quem-maria-madalena"]],
["semana","A última semana de Jesus","Mateus",["Jesus entrou em Jerusalém num jumentinho|21:7|profetas2-3","Jesus expulsou os vendedores do templo|21:12","Jesus deu o pão e o cálice|26:26","Jesus orou no Getsêmani|26:39","Judas traiu Jesus com um beijo|26:49","Pedro chorou depois de negar|26:75","Pilatos lavou as mãos|27:24","Jesus morreu na cruz|27:50","Jesus foi posto no túmulo|27:60","O anjo disse: ele ressuscitou|28:6|vive"]],
["ressurreicao","Depois da ressurreição","João",["Maria viu o túmulo aberto|20:1|quem-maria-madalena","Pedro correu ao túmulo|20:4","Jesus falou com Maria|20:16|ressuscitou","Jesus apareceu com as portas fechadas|20:19","Tomé viu Jesus e creu|20:28|quem-tome","Jesus deu peixe aos discípulos na praia|21:13|joao-3","Jesus pediu a Pedro: cuide das ovelhas|21:17|quem-pedro","Jesus subiu ao céu|Atos 1:9","O Espírito Santo encheu os discípulos|Atos 2:4|atos-1"]],
["prodigo","O filho que voltou","Lucas",["O filho pediu a sua parte dos bens|15:12","Ele gastou tudo longe de casa|15:13","Veio uma grande fome|15:14","Ele foi cuidar de porcos|15:15","Ele resolveu voltar para o pai|15:18","O pai correu e o abraçou|15:20|profetas1-1","O pai mandou trazer a melhor roupa|15:22","O irmão mais velho ficou zangado|15:28"]],
["samaritano","O bom samaritano","Lucas",["Ladrões feriram um homem no caminho|10:30","Um sacerdote passou longe dele|10:31","Um levita passou longe dele|10:32","Um samaritano teve pena|10:33","O samaritano tratou as feridas|10:34|samaritano","O samaritano pagou a hospedaria|10:35","Jesus disse: vá e faça o mesmo|10:37"]],
["igreja","O começo da igreja","Atos",["Jesus subiu ao céu|1:9","O Espírito Santo encheu os discípulos|2:4|atos-1","Um coxo andou na porta do templo|3:8","Escolheram sete homens para servir|6:5","Estêvão viu o céu aberto|7:56|quem-estevao","Filipe batizou o etíope|8:38","Saulo viu uma luz no caminho|9:3|quem-paulo","Dorcas voltou a viver|9:40","Pedro foi à casa de Cornélio|10:25|quem-pedro","Um anjo tirou Pedro da prisão|12:7"]],
["paulo","As viagens de Paulo","Atos",["Saulo viu uma luz no caminho|9:3|quem-paulo","Saulo desceu do muro num cesto|9:25","Barnabé e Saulo foram enviados|13:3","Lídia foi batizada|16:15|quem-lidia","Paulo e Silas cantaram na prisão|16:25|atos-2","Paulo falou em Atenas|17:22","Êutico caiu da janela e viveu|20:10","Paulo foi preso em Jerusalém|21:33","O navio de Paulo se quebrou|27:41|atos-3","Paulo chegou a Roma|28:16"]],
["biblia","A Bíblia inteira","*",["Deus criou o céu e a terra|Gênesis 1:1|eden","Noé entrou na arca|Gênesis 7:7|arca","Deus chamou Abrão|Gênesis 12:1|quem-abraao","José virou governador do Egito|Gênesis 41:41|jose","O mar se abriu|Êxodo 14:21|travessia","Deus deu os Dez Mandamentos|Êxodo 20:3|tabuas","O muro de Jericó caiu|Josué 6:20","Deus chamou o menino Samuel|1 Samuel 3:4|1samuel-1","Davi venceu Golias|1 Samuel 17:50|1samuel-2","Salomão fez o templo|1 Reis 6:14|2cronicas-1","Desceu fogo do céu no Carmelo|1 Reis 18:38|1reis-3","Elias subiu ao céu|2 Reis 2:11|2reis-1","Queimaram o templo de Jerusalém|2 Reis 25:9","Daniel foi jogado na cova dos leões|Daniel 6:16|lamentacoes-daniel-3","Ester virou rainha|Ester 2:17|esdras-neemias-ester-3","Neemias terminou o muro|Neemias 6:15|esdras-neemias-ester-2","Nasceu Jesus|Lucas 2:7|nascimento","João batizou Jesus|Mateus 3:16|batismo","Lázaro voltou a viver|João 11:44|joao-2","Jesus morreu na cruz|Mateus 27:50","Jesus ressuscitou|Mateus 28:6|ressuscitou","O Espírito Santo encheu os discípulos|Atos 2:4|atos-1","Saulo viu uma luz no caminho|Atos 9:3|quem-paulo","Paulo chegou a Roma|Atos 28:16"]],
["quem","Quem viveu primeiro?","*",["Noé, da arca|Gênesis 6:14|quem-noe","Abraão, pai de Isaque|Gênesis 21:3|quem-abraao","José, vendido pelos irmãos|Gênesis 37:28|jose","Miriã, irmã de Moisés e Arão|Êxodo 15:20|quem-miria","Raabe, de Jericó|Josué 2:1|quem-raabe","Débora, a juíza|Juízes 4:4|quem-debora","Ana, mãe de Samuel|1 Samuel 1:20|quem-ana","Davi, que venceu Golias|1 Samuel 17:50|1samuel-2","Salomão, que fez o templo|1 Reis 6:14|1reis-1","Eliseu, que ajudou Naamã|2 Reis 5:10|quem-eliseu","Ezequias, rei de Judá|2 Reis 18:1|quem-ezequias","Daniel, na Babilônia|Daniel 1:8|lamentacoes-daniel-3","Esdras, que ensinou a Lei|Esdras 7:10|quem-esdras","João Batista|Lucas 1:57|quem-joao-batista","Paulo, que chegou a Roma|Atos 28:16|quem-paulo"]],
["livros-at","Os livros do Antigo Testamento","*",[0,39]],
["livros-nt","Os livros do Novo Testamento","*",[39,66]]
].map(function(h){
  var o={id:h[0],nome:h[1],livros:h[0].indexOf("livros")===0,mistura:h[2]==="*"};
  if(o.livros){o.f=[];for(var i=h[3][0];i<h[3][1];i++)o.f.push({x:B[i][0],b:i,c:1,v:1});}
  else o.f=h[3].map(function(s){var p=s.split("|"),m=p[1].match(/^(?:(.+) )?(\d+):(\d+)$/);return {x:p[0],b:BOOK_IDX[m[1]||h[2]],c:+m[2],v:+m[3],img:p[2]};});
  var a=o.f[0],z=o.f.filter(function(f){return f.b===a.b;}).pop();
  o.ref=o.livros?B[a.b][0]+" a "+B[o.f[o.f.length-1].b][0]:o.mistura?"De Gênesis a Atos":h[2]+" "+a.c+(z.c>a.c?(z.c-a.c===1?" e ":" a ")+z.c:"");
  return o;
});
var NIVEL=[{i:"🌱",n:"Fácil",q:3},{i:"🌿",n:"Médio",q:5},{i:"🌳",n:"Difícil",q:7}];

var st=document.createElement("style");
st.textContent='.com-jogos button:not(.toda){flex:1 1 40%}'+
'#sala .lt-msg{margin:4px 0 0;min-height:26px;text-align:left}.lt{display:grid;gap:10px;margin-top:10px}.lt button{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:8px 12px;border:2px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font-size:18px;font-weight:700;line-height:1.3;text-align:left}'+
'.lt .n{flex:0 0 34px;height:34px;border:2px dashed var(--mute);border-radius:50%;display:grid;place-items:center;font-size:18px;font-weight:800}'+
'.lt .certo{background:var(--sage-soft);border-color:var(--sage)}.lt .certo .n{border:0;background:var(--sage);color:var(--card)}.lt .posto{border-color:var(--acao)}.lt .posto .n{border:0;background:#FFDF94;color:#3a2a05}#sala [data-lt=ver][hidden]{display:none}.lt-fim{position:sticky;bottom:10px;margin-top:16px}.lt-fim .btn.soft{border:1.5px solid var(--line)}'+
'.lt img{width:58px;height:58px;flex:0 0 58px;border-radius:12px;object-fit:cover;object-position:50% 30%}.lt small{display:block;font-size:15px;font-weight:600;color:var(--mute);margin-top:2px}.lt .certo small{color:var(--ink)}'+
'.lt-temas{display:grid;gap:8px;margin-top:12px}.lt-temas button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:52px;padding:8px 14px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font-size:17px;font-weight:700;text-align:left}.lt-temas small{display:block;font-weight:500;color:var(--mute);font-size:14px}';
document.head.appendChild(st);

// partida guardada que não vale (cópia mexida à mão, ou fatos que mudaram numa versão nova) é deixada de lado, em vez de travar o jogo
function vale(m){
  var h=historia(m.t);
  return !!h&&[0,1,2].indexOf(m.nv)>=0&&Array.isArray(m.i)&&m.i.length>1&&m.i.every(function(x){return x%1===0&&!!h.f[x];})&&
    Array.isArray(m.o)&&m.o.length===m.i.length&&m.i.every(function(_,k){return m.o.indexOf(k)>=0;})&&m.e>=0&&m.cer>=0&&
    Array.isArray(m.s)&&m.s.length===m.i.length&&m.s.every(function(x,p){return x===null||(m.o.indexOf(x)>=0&&m.s.indexOf(x)===p);})&&
    Array.isArray(m.c)&&m.c.every(function(x,p){return m.o.indexOf(x)>=0&&m.s[x]===x&&m.c.indexOf(x)===p;});
}
function G(){
  var j=P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""},g=j.linha;
  if(!g||!Array.isArray(g.vistos))g=j.linha={v:1,n:0,vistos:[],meio:null};
  if(g.meio&&!vale(g.meio))g.meio=null;
  return g;
}
function sorte(n){return Math.floor(Math.random()*n);}
function misturar(a){for(var i=a.length-1;i>0;i--){var k=sorte(i+1),t=a[i];a[i]=a[k];a[k]=t;}return a;}
function historia(id){return HISTORIAS.filter(function(h){return h.id===id;})[0];}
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
function pergunta(h){return h.livros?"Que livro vem primeiro?":h.id==="quem"?"Quem viveu primeiro?":"O que aconteceu primeiro?";}

// ---- qual história vem agora: primeiro as que a pessoa já leu inteiras, da mais nova para a mais antiga
function proxima(){
  var g=G(),l=(P.j&&P.j.lidos)||{},ordem={};
  getPlan(P.activePlan).chapters.forEach(function(c,i){if(l[c[0]+"-"+c[1]])ordem[c[0]+"-"+c[1]]=i+1;});
  var nota=function(h){
    var visto=g.vistos.indexOf(h.id);
    if(visto>=0)return -1e6+visto; // a que faz mais tempo volta antes
    if(h.mistura)return -HISTORIAS.indexOf(h);
    var todos=true,m=0;h.f.forEach(function(f){var k=f.b+"-"+f.c;if(!l[k])todos=false;else m=Math.max(m,ordem[k]||1);});
    return todos?1e5+m:m?1e4+m:-HISTORIAS.indexOf(h);
  };
  return HISTORIAS.slice().sort(function(a,b){return nota(b)-nota(a);})[0];
}
// escolhe os fatos (sempre guardados na ordem certa) e a ordem em que aparecem embaralhados
function sortear(h,q){
  var ix=h.f.map(function(f,i){return i;}),n=Math.min(q,ix.length);
  if(h.livros){var a=sorte(ix.length-n-1);ix=ix.slice(a,a+n+2);} // livros vizinhos, para aprender a sequência
  ix=misturar(ix).slice(0,n).sort(function(a,b){return a-b;});
  var o=ix.map(function(x,i){return i;});
  do misturar(o);while(o.every(function(x,i){return x===i;}));
  return {i:ix,o:o};
}

// ---- telas
var escolhida=null;
function menu(){
  var g=G(),m=g.meio,h=escolhida||proxima();
  var e=tela('<h2>Linha do tempo</h2><p class="muted" style="margin:6px 0 14px">Toque nos fatos na ordem em que aconteceram. Depois toque em Conferir.</p>'+
    (m?'<button class="btn" data-lt="ir" style="margin-bottom:16px">▶️ Continuar: '+esc(historia(m.t).nome)+'</button>':"")+
    '<p style="font-size:18px"><b>'+esc(h.nome)+'</b><br><span class="muted" style="font-size:16px">'+esc(h.ref)+'</span></p>'+
    NIVEL.map(function(x,i){return '<button class="btn'+(m||i?" soft":"")+'" style="margin-top:12px" data-lt="'+i+'">'+x.i+" "+x.n+": "+x.q+(h.livros?" livros":h.id==="quem"?" pessoas":" fatos")+'</button>';}).join("")+
    '<button class="btn soft" style="margin-top:24px" data-lt="temas">Escolher outra história</button>');
  e.querySelectorAll("[data-lt]").forEach(function(b){b.onclick=function(){
    var a=b.dataset.lt;
    if(a==="ir")return partida();
    if(a==="temas")return lista();
    nova(h,+a);
  };});
}
function lista(){
  var g=G();
  var e=tela('<h2>Escolha a história</h2><p class="muted" style="margin:6px 0">'+g.vistos.length+' de '+HISTORIAS.length+' histórias feitas</p><div class="lt-temas">'+HISTORIAS.map(function(h,i){
    return '<button data-h="'+i+'"><span>'+esc(h.nome)+'<small>'+esc(h.ref)+'</small></span>'+(g.vistos.indexOf(h.id)>=0?'<span aria-label="feita">✅</span>':"")+'</button>';}).join("")+'</div>');
  e.querySelectorAll("[data-h]").forEach(function(b){b.onclick=function(){escolhida=HISTORIAS[+b.dataset.h];menu();};});
}
function nova(h,nv){
  var s=sortear(h,NIVEL[nv].q);
  G().meio={t:h.id,nv:nv,i:s.i,o:s.o,s:s.i.map(function(){return null;}),c:[],e:0,cer:0};escolhida=null;saveState();partida();
}
// m.s[posição]=fato que a pessoa pôs ali (ou null); m.c=fatos já conferidos e certos; m.e=quantas vezes conferiu
function partida(){
  var m=G().meio,h=m&&historia(m.t);if(!h)return menu();
  var N=m.i.length;if(m.viu||m.c.length===N)return resultado();
  var nv=NIVEL[m.nv];
  var e=tela('<small class="muted" style="display:block">'+nv.i+" "+nv.n+" · "+esc(h.nome)+'</small><h2 data-lt="p"></h2><p class="achou lt-msg" role="status"></p><div class="lt">'+m.o.map(function(x){
    return '<button data-x="'+x+'"><span class="n" aria-hidden="true"></span><span>'+esc(h.f[m.i[x]].x)+'</span></button>';}).join("")+'</div><div class="lt-fim"><button class="btn" data-lt="conferir">Conferir</button></div><button class="btn soft" style="margin-top:12px" data-lt="ver" hidden>Ver a ordem certa</button>');
  var msg=e.querySelector(".achou"),tit=e.querySelector("[data-lt=p]"),bt=e.querySelector("[data-lt=conferir]"),ver=e.querySelector("[data-lt=ver]"),bs=[].slice.call(e.querySelectorAll("[data-x]"));
  function falta(){return m.s.filter(function(x){return x===null;}).length;}
  function pintar(){
    var f=falta();
    tit.textContent=m.c.length===N?"Tudo em ordem! 🎉":!f?"Pronto para conferir?":f===N?pergunta(h):"E depois?";
    bs.forEach(function(b){
      var x=+b.dataset.x,p=m.s.indexOf(x),certo=m.c.indexOf(x)>=0;
      b.className=certo?"certo":p>=0?"posto":"";b.querySelector(".n").textContent=p>=0?p+1:"";
      b.setAttribute("aria-label",(p>=0?"Número "+(p+1)+(certo?", certo: ":": "):"Sem número: ")+h.f[m.i[x]].x);
    });
    bt.classList.toggle("soft",!!f);bt.parentElement.hidden=m.c.length===N;ver.hidden=m.e<2||m.c.length===N;
  }
  bs.forEach(function(b){b.onclick=function(){
    var x=+b.dataset.x,p=m.s.indexOf(x);
    if(m.c.indexOf(x)>=0||m.c.length===N)return;
    if(p>=0)m.s[p]=null;else m.s[m.s.indexOf(null)]=x; // tocar de novo tira o número
    msg.textContent=falta()?"":"Para trocar, toque de novo no fato e ele perde o número.";
    pintar();saveState();
  };});
  bt.onclick=function(){
    var f=falta();if(m.c.length===N)return;
    if(f){msg.textContent=f===1?"Falta pôr número em 1.":"Falta pôr número em "+f+".";return;}
    m.c=m.s.filter(function(x,p){return x===p;});
    if(!m.e)m.cer=m.c.length;
    m.e++;m.s=m.s.map(function(x,p){return x===p?x:null;}); // quem errou o lugar perde o número e tenta outra vez
    var n=m.c.length;
    msg.textContent=n===N?"":n?(n===1?"1 está no lugar certo, em verde.":n+" estão no lugar certo, em verde.")+" Ponha número nos outros.":"Ainda não. Tente outra ordem.";
    pintar();saveState();
    if(n===N)setTimeout(function(){if(e.isConnected)resultado();},1100);
    else msg.scrollIntoView({block:"center"});
  };
  ver.onclick=function(){m.viu=1;saveState();resultado();};
  pintar();
}
function resultado(){
  var g=G(),m=g.meio;if(!m)return menu();
  var h=historia(m.t);
  g.n++;g.meio=null;g.vistos=[h.id].concat(g.vistos.filter(function(x){return x!==h.id;}));acenderDia();saveState();
  var e=tela('<h2>'+(m.viu?'Esta é a ordem certa':m.cer===m.i.length?'Tudo certo de primeira! 🎉':'Você pôs tudo em ordem! 🎉')+'</h2><p class="muted" style="margin:6px 0 0">'+(m.cer===m.i.length?'':'Na primeira vez: '+m.cer+' de '+m.i.length+'. ')+'Quer reler? Toque no fato.</p><div class="lt">'+m.i.map(function(x,i){
    var f=h.f[x];
    return '<button class="certo" data-b="'+f.b+'" data-c="'+f.c+'"><span class="n">'+(i+1)+'</span><span style="flex:1">'+esc(f.x)+'<small>📖 '+(h.livros?(f.b+1)+"º livro da Bíblia":esc(B[f.b][0])+" "+f.c+":"+f.v)+'</small></span>'+(f.img?'<img src="./img/'+f.img+'.webp" alt="" onerror="this.remove()">':"")+'</button>';}).join("")+
    '</div><button class="btn" style="margin-top:18px" data-lt="outra">Próxima história</button><button class="btn soft" style="margin-top:12px" data-lt="menu">Escolher o nível</button>');
  e.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){e.remove();S.bibleBook=B[+b.dataset.b][0];S.bibleChapter=+b.dataset.c;S.tab="bible";render();scrollTo(0,0);};});
  e.querySelector("[data-lt=outra]").onclick=function(){nova(proxima(),m.nv);};
  e.querySelector("[data-lt=menu]").onclick=menu;
}

// ---- entrada na tela inicial, junto dos outros jogos
var casa=renderHome;
renderHome=function(){
  casa.apply(this,arguments);
  var m=appEl.querySelector(".luz .luz-mais");if(!m)return;
  var b=document.createElement("button");b.textContent="⏳ Linha do tempo";b.onclick=function(){escolhida=null;menu();};
  m.classList.add("com-jogos");m.insertBefore(b,m.querySelector("[data-luz=sala]"));
};
window.JOGO_LINHA={HISTORIAS:HISTORIAS,NIVEL:NIVEL,sortear:sortear};
})();

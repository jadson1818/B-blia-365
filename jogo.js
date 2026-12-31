(function(){
var LIVROS=[
{id:"genesis",nome:"Gênesis",b:0,caps:50,chave:"jogo",marcos:[0,8],FIM:[1090,210],
PT:[[680,2470],[940,2350],[700,2190],[690,2050],[960,1750],[1120,1610],[890,1520],[600,1485],[370,1410],[620,1290],[760,1190],[360,930],[380,790],[640,710],[890,600],[660,470],[850,320]],
W:[[[800,2420]],[[950,2270],[830,2210]],[[560,2140],[620,2080]],[[750,2040],[900,1950],[1040,1870]],[[1040,1690]],[[1030,1540]],[[740,1505]],[[460,1470]],[[420,1350],[540,1305]],[[720,1260]],[[830,1130],[700,1030],[480,990]],[[280,870],[300,820]],[[430,750],[540,730]],[[760,690],[880,640]],[[960,560],[800,510]],[[640,420],[760,350]],[[900,290]]],
FIG:[["eden","Jardim do Éden",function(g){return g.E.length>=1}],["arca","Arca de Noé",function(g){return g.E.length>=9}],["jose","José no Egito",function(g){return g.fim}]]},
{id:"exodo",nome:"Êxodo",b:1,caps:40,chave:"jogoExodo",marcos:[0,6],FIM:[725,135],
PT:[[770,2450],[500,2290],[890,2110],[590,1880],[650,1725],[751,1507],[740,1350],[746,1017],[600,865],[660,730],[915,650],[690,548],[700,425],[760,312]],
W:[[[690,2430],[600,2410],[530,2360]],[[540,2230],[680,2190],[800,2170]],[[930,2060],[920,1990],[830,1940],[700,1910]],[[545,1820],[570,1770]],[[770,1660],[835,1600],[830,1550]],[[680,1460],[645,1420],[680,1380]],[[790,1310],[780,1270],[725,1220],[745,1170],[735,1090]],[[800,950],[770,900],[690,885]],[[510,840],[500,780],[560,745]],[[800,695]],[[900,610],[830,575],[750,558]],[[580,520],[540,490],[580,455]],[[800,385],[865,360],[830,332]],[[650,275],[635,245],[700,210]]],
FIG:[["sarca","Sarça Ardente",function(g){return g.E.length>=1}],["travessia","Travessia do Mar",function(g){return g.E.length>=7}],["tabernaculo","O Tabernáculo",function(g){return g.fim}]]},
{id:"levitico",nome:"Levítico",b:2,caps:27,chave:"jogoLevitico",marcos:[0,5],FIM:[706,444],
FIG:[["ofertas","As Ofertas",function(g){return g.E.length>=1}],["sacerdote","O Sacerdote",function(g){return g.E.length>=6}],["jubileu","O Jubileu",function(g){return g.fim}]],
PT:[[889,2434],[544,2138],[818,1897],[964,1611],[379,1449],[899,1237],[755,1001],[480,794],[1086,677]],
W:[[[975,2357],[934,2280],[786,2215],[605,2164]],[[451,2099],[406,2048],[451,1996],[618,1938]],[[1005,1842],[1121,1777],[1149,1707],[1082,1642]],[[902,1595],[696,1565],[515,1526]],[[361,1404],[438,1346],[618,1301],[824,1256]],[[1005,1211],[1095,1146],[1075,1082],[953,1034]],[[554,960],[399,914],[332,869],[386,818]],[[541,779],[721,753],[927,724]],[[1136,625],[1082,577],[927,547],[760,526],[676,496]]]},
{id:"numeros",nome:"Números",b:3,caps:36,chave:"jogoNumeros",marcos:[0,4],FIM:[889,386],
FIG:[["acampamento","O Acampamento",function(g){return g.E.length>=1}],["espias","Os Espias",function(g){return g.E.length>=5}],["jordao","Rumo à Terra",function(g){return g.fim}]],
PT:[[889,2434],[675,2184],[548,1963],[1010,1839],[904,1595],[438,1491],[688,1286],[1082,1105],[634,976],[466,798],[939,721],[676,492]],
W:[[[975,2357],[934,2280],[786,2215]],[[605,2164],[451,2099],[406,2048],[451,1996]],[[618,1938],[824,1896]],[[1121,1777],[1149,1707],[1082,1642]],[[696,1565],[515,1526]],[[386,1468],[361,1404],[438,1346],[618,1301]],[[824,1256],[1005,1211],[1095,1146]],[[953,1034],[773,1005]],[[554,960],[399,914],[332,869],[386,818]],[[541,779],[721,753]],[[1088,676],[1136,625],[1082,577],[904,544],[760,526]],[[708,451],[824,419]]]},
{id:"deuteronomio",nome:"Deuteronômio",b:4,caps:34,chave:"jogoDeuteronomio",marcos:[0,3],FIM:[431,238],
FIG:[["moises","Moisés Ensina",function(g){return g.E.length>=1}],["tabuas","As Tábuas da Lei",function(g){return g.E.length>=4}],["nebo","Monte Nebo",function(g){return g.fim}]],
PT:[[889,2434],[634,2172],[630,1936],[1122,1775],[733,1570],[432,1350],[940,1227],[809,1011],[348,855],[848,735],[952,552],[435,479]],
W:[[[975,2357],[934,2280],[786,2215]],[[605,2164],[451,2099],[406,2048],[451,1996]],[[824,1896],[1005,1842]],[[1149,1707],[1082,1642],[902,1595]],[[696,1565],[515,1526],[386,1468],[361,1404]],[[618,1301],[824,1256]],[[1005,1211],[1095,1146],[1075,1082],[953,1034]],[[773,1005],[554,960],[399,914]],[[386,818],[541,779],[721,753]],[[927,724],[1088,676],[1136,625],[1082,577]],[[927,547],[773,531],[631,518]],[[283,444],[209,390],[258,337],[374,290]]]},
{id:"josue",nome:"Josué",b:5,caps:24,chave:"jogoJosue",marcos:[0,3],FIM:[644,487],
FIG:[["josue-1","A Travessia do Jordão",function(g){return g.E.length>=1}],["josue-2","O Sol Parou",function(g){return g.E.length>=4}],["josue-3","Eu e Minha Casa",function(g){return g.fim}]],
PT:[[605,2447],[1016,2044],[786,1728],[352,1469],[979,1294],[580,1089],[742,861],[840,650]],
W:[[[567,2357],[644,2260],[721,2190],[850,2112],[979,2061]],[[1095,2009],[1153,1932],[1153,1855],[1082,1797],[953,1758]],[[580,1700],[412,1662],[309,1597],[296,1520]],[[374,1449],[515,1404],[721,1359],[927,1314]],[[1043,1269],[1075,1211],[1030,1166],[902,1133],[721,1114]],[[541,1082],[399,1030],[367,972],[438,921],[580,882]],[[773,857],[953,824],[1069,779],[1088,734],[1030,689],[902,657]],[[721,638],[554,612],[451,580],[431,547],[489,522]]]},
{id:"juizes-rute",nome:"Juízes e Rute",b:6,caps:25,partes:[[6,21],[7,4]],chave:"jogoJuizesRute",marcos:[0,4],FIM:[857,496],
FIG:[["juizes-rute-1","Otniel, o Primeiro Juiz",function(g){return g.E.length>=1}],["juizes-rute-2","Sansão",function(g){return g.E.length>=5}],["juizes-rute-3","Rute nos Campos",function(g){return g.fim}]],
PT:[[760,2492],[656,2232],[1031,2048],[1059,1754],[528,1628],[649,1370],[1063,1156],[554,980],[735,738]],
W:[[[902,2434],[940,2383],[876,2318],[734,2273]],[[625,2215],[605,2164],[657,2112],[773,2076],[902,2048]],[[1095,2048],[1236,1996],[1249,1919],[1159,1842]],[[876,1707],[644,1662]],[[464,1610],[374,1533],[374,1468],[477,1410]],[[670,1365],[902,1327],[1056,1262],[1088,1185]],[[1030,1121],[876,1063],[670,1018]],[[489,960],[412,895],[438,837],[580,779]],[[773,728],[927,683],[1018,631],[1024,580],[966,535]]]},
{id:"1samuel",nome:"1 Samuel",b:8,caps:31,chave:"jogo1Samuel",marcos:[0,5],FIM:[702,242],
FIG:[["1samuel-1","Samuel Ouve Deus",function(g){return g.E.length>=1}],["1samuel-2","Davi e Golias",function(g){return g.E.length>=6}],["1samuel-3","Davi Poupa Saul",function(g){return g.fim}]],
PT:[[824,2473],[1230,2185],[750,1995],[305,1763],[810,1593],[760,1397],[704,1214],[856,1018],[1065,786],[549,658],[705,467]],
W:[[[1030,2409],[1198,2318],[1243,2215]],[[1198,2112],[1082,2041],[902,2009]],[[696,1990],[515,1945],[386,1893],[296,1816]],[[309,1739],[425,1674],[618,1629]],[[1005,1546],[1030,1494],[966,1443],[799,1404]],[[618,1372],[489,1327],[496,1275],[605,1230]],[[760,1204],[902,1166],[1005,1127],[1030,1082],[902,1030]],[[760,992],[721,953],[773,902],[927,857],[1056,811]],[[1005,734],[824,702],[618,676]],[[451,631],[374,580],[425,535],[580,496]],[[747,457],[831,419],[824,386],[721,361],[605,332],[592,303]]]},
{id:"2samuel",nome:"2 Samuel",b:9,caps:24,chave:"jogo2Samuel",marcos:[0,2],FIM:[683,316],
FIG:[["2samuel-1","Davi é Rei",function(g){return g.E.length>=1}],["2samuel-2","Mefibosete à Mesa",function(g){return g.E.length>=3}],["2samuel-3","O Altar de Davi",function(g){return g.fim}]],
PT:[[618,2479],[950,2162],[477,1875],[961,1591],[511,1297],[992,1033],[612,776],[660,539]],
W:[[[837,2409],[992,2318],[1018,2241]],[[850,2112],[721,2074],[580,2022],[477,1945]],[[580,1803],[773,1739],[927,1674]],[[902,1520],[747,1468],[567,1404],[489,1340]],[[528,1262],[670,1198],[876,1146],[992,1095]],[[902,979],[721,914],[554,857],[554,799]],[[670,753],[824,702],[902,644],[850,586]],[[489,496],[399,451],[451,406],[580,367]]]},
{id:"1reis",nome:"1 Reis",b:10,caps:22,chave:"jogo1Reis",marcos:[0,3],FIM:[702,374],
FIG:[["1reis-1","A Sabedoria de Salomão",function(g){return g.E.length>=1}],["1reis-2","A Rainha de Sabá",function(g){return g.E.length>=4}],["1reis-3","Fogo no Carmelo",function(g){return g.fim}]],
PT:[[773,2473],[953,2095],[601,1781],[965,1473],[824,1193],[760,985],[968,713],[456,533]],
W:[[[953,2409],[1069,2318],[1082,2215],[1018,2125]],[[850,2048],[670,1990],[541,1919],[528,1842]],[[773,1719],[940,1662],[1030,1584],[1024,1507]],[[902,1436],[721,1378],[631,1314],[644,1256],[773,1204]],[[953,1166],[1082,1121],[1018,1063],[889,1024]],[[683,927],[734,876],[902,837],[1043,792],[1050,747]],[[940,702],[747,670],[541,638],[425,586]],[[605,502],[786,477],[876,444],[837,406]]]},
{id:"2reis",nome:"2 Reis",b:11,caps:25,chave:"jogo2Reis",marcos:[0,3],FIM:[618,435],
FIG:[["2reis-1","O Carro de Fogo",function(g){return g.E.length>=1}],["2reis-2","O Menino Rei Joás",function(g){return g.E.length>=4}],["2reis-3","O Livro Encontrado",function(g){return g.fim}]],
PT:[[1030,2473],[567,2167],[1043,1950],[601,1727],[702,1508],[543,1327],[667,1088],[852,874],[831,631]],
W:[[[902,2396],[824,2318],[696,2228]],[[567,2112],[696,2061],[876,2022],[1030,1971]],[[1069,1906],[1018,1842],[850,1790],[644,1739]],[[451,1687],[399,1629],[477,1571],[605,1526]],[[773,1494],[876,1455],[863,1404],[734,1365]],[[386,1269],[361,1211],[438,1153],[592,1114]],[[721,1069],[902,1037],[1005,998],[992,940],[876,889]],[[786,831],[811,779],[953,734],[1018,689],[953,644]],[[773,625],[567,586],[470,528],[502,477]]]},
{id:"mateus",nome:"Mateus",b:39,caps:28,chave:"jogoMateus",marcos:[0,2],FIM:[1045,360],
PT:[[760,2500],[600,2305],[905,2045],[635,1860],[850,1610],[894,1393],[799,1109],[546,944],[797,751],[1247,624]],
W:[[[600,2480],[480,2440],[430,2390],[480,2340]],[[730,2295],[790,2250],[760,2200],[730,2150],[720,2100],[810,2080]],[[980,2010],[990,1965],[930,1915],[760,1890]],[[540,1810],[530,1770],[560,1730],[680,1675],[850,1610]],[[1040,1555],[1100,1500],[1020,1430]],[[850,1380],[730,1320],[740,1270],[860,1200],[880,1145]],[[780,1100],[600,1075],[460,1035],[440,985],[540,945]],[[700,910],[830,860],[875,810],[830,770],[770,745]],[[900,775],[1040,720],[1150,690],[1260,650]],[[1240,610],[1120,575],[1070,530],[995,485],[1060,440],[1070,405],[1010,385]]],
FIG:[["nascimento","O Nascimento",function(g){return g.E.length>=1}],["milagres","Os Milagres",function(g){return g.E.length>=3}],["ressuscitou","Ressuscitou",function(g){return g.fim}]]},
{id:"marcos",nome:"Marcos",b:40,caps:16,chave:"jogoMarcos",marcos:[0,2],FIM:[1166,453],
FIG:[["batismo","O Batismo",function(g){return g.E.length>=1}],["semeador","O Semeador",function(g){return g.E.length>=3}],["vive","Vive!",function(g){return g.fim}]],
PT:[[760,2467],[454,2001],[1048,1645],[476,1347],[896,1029],[636,771]],
W:[[[876,2370],[921,2286],[773,2235],[618,2177],[502,2145],[412,2080],[425,2016]],[[541,1958],[721,1919],[927,1874],[1095,1803],[1146,1726],[1082,1655]],[[902,1604],[670,1578],[464,1533],[367,1462],[380,1385]],[[528,1327],[773,1275],[979,1224],[1092,1146],[1056,1082],[902,1030]],[[670,998],[451,947],[348,889],[386,831],[541,788]],[[696,760],[927,728],[1108,683],[1170,618],[1121,560],[1030,518],[1095,483]]]},
{id:"lucas",nome:"Lucas",b:41,caps:24,chave:"jogoLucas",marcos:[0,3],FIM:[811,393],
FIG:[["pastores","Os Pastores",function(g){return g.E.length>=1}],["samaritano","O Bom Samaritano",function(g){return g.E.length>=4}],["emaus","Emaús",function(g){return g.fim}]],
PT:[[889,2434],[451,2099],[1005,1842],[696,1565],[618,1301],[953,1034],[386,818],[1108,676]],
W:[[[975,2357],[934,2280],[786,2215],[605,2164]],[[406,2048],[451,1996],[618,1938],[824,1896]],[[1121,1777],[1149,1707],[1082,1642],[902,1595]],[[515,1526],[386,1468],[361,1404],[438,1346]],[[824,1256],[1005,1211],[1095,1146],[1075,1082]],[[773,1007],[554,960],[399,914],[332,869]],[[541,779],[721,753],[927,724]],[[1166,618],[1121,567],[992,531],[837,505],[747,470],[773,431]]]},
{id:"1cronicas",nome:"1 Crônicas",b:12,caps:29,chave:"jogo1Cronicas",marcos:[0,4],FIM:[580,419],
FIG:[["1cronicas-1","As Famílias de Israel",function(g){return g.E.length>=1}],["1cronicas-2","A Arca em Jerusalém",function(g){return g.E.length>=5}],["1cronicas-3","Ofertas para o Templo",function(g){return g.fim}]],
PT:[[760,2479],[371,2199],[772,1984],[836,1717],[471,1497],[922,1319],[685,1111],[241,905],[693,828],[870,619]],
W:[[[618,2409],[477,2318],[374,2228]],[[367,2151],[451,2080],[618,2022]],[[799,1977],[940,1913],[998,1835],[960,1765]],[[657,1674],[502,1610],[444,1539]],[[489,1468],[644,1404],[824,1359]],[[966,1301],[1011,1230],[953,1166],[824,1127]],[[657,1108],[515,1063],[412,1005],[316,953]],[[348,860],[515,844],[670,831]],[[837,811],[953,766],[989,708],[940,644]],[[799,592],[631,554],[522,502],[515,451]]]},
{id:"2cronicas",nome:"2 Crônicas",b:13,caps:36,chave:"jogo2Cronicas",marcos:[0,6],FIM:[708,367],
FIG:[["2cronicas-1","O Templo de Salomão",function(g){return g.E.length>=1}],["2cronicas-2","Josafá Louva a Deus",function(g){return g.E.length>=7}],["2cronicas-3","A Páscoa de Josias",function(g){return g.fim}]],
PT:[[760,2479],[1073,2266],[735,2100],[578,1886],[820,1659],[853,1467],[828,1270],[453,1164],[690,981],[741,786],[373,668],[691,547]],
W:[[[902,2421],[1030,2344]],[[1018,2196],[889,2145]],[[580,2048],[502,1984],[541,1906]],[[657,1842],[773,1790],[850,1726]],[[721,1610],[670,1552],[747,1501]],[[889,1455],[992,1397],[985,1333],[889,1282]],[[721,1249],[541,1211]],[[419,1146],[425,1075],[554,1018]],[[721,972],[850,921],[876,863],[786,799]],[[644,760],[489,721]],[[367,605],[502,586],[644,556]],[[786,528],[857,477],[799,431],[702,399]]]},
{id:"esdras-neemias-ester",nome:"Esdras, Neemias e Ester",b:14,caps:33,partes:[[14,10],[15,13],[16,10]],chave:"jogoEsdrasNeemiasEster",marcos:[0,5],FIM:[747,496],
FIG:[["esdras-neemias-ester-1","A Volta para Casa",function(g){return g.E.length>=1}],["esdras-neemias-ester-2","Os Muros Prontos",function(g){return g.E.length>=6}],["esdras-neemias-ester-3","A Rainha Ester",function(g){return g.fim}]],
PT:[[773,2479],[991,2191],[670,2011],[569,1789],[933,1672],[825,1467],[554,1288],[895,1134],[1019,904],[650,811],[397,637]],
W:[[[902,2383],[985,2280]],[[889,2087],[721,2029]],[[554,1971],[477,1893],[515,1810]],[[670,1752],[863,1700]],[[1005,1642],[1024,1565],[927,1494]],[[760,1449],[605,1397],[528,1327]],[[580,1249],[734,1191],[876,1146]],[[992,1069],[1095,1005],[1095,947]],[[992,889],[824,844]],[[618,805],[438,753],[361,683]],[[412,618],[554,573],[683,535]]]},
{id:"jo",nome:"Jó",b:17,caps:42,chave:"jogoJo",marcos:[0,6],FIM:[715,303],
FIG:[["jo-1","Jó, Homem Fiel",function(g){return g.E.length>=1}],["jo-2","Meu Redentor Vive",function(g){return g.E.length>=7}],["jo-3","Deus Abençoa Jó",function(g){return g.fim}]],
PT:[[580,2486],[877,2292],[1027,2059],[700,1933],[367,1820],[613,1659],[948,1542],[826,1354],[484,1260],[581,1082],[925,996],[874,815],[903,589],[717,467]],
W:[[[721,2383]],[[1030,2202],[1079,2112]],[[1005,2035],[850,1971]],[[644,1919],[451,1874]],[[341,1803],[374,1739],[515,1687]],[[670,1642],[824,1591]],[[972,1533],[1030,1468],[966,1397]],[[799,1346],[592,1301]],[[438,1243],[386,1172],[489,1101]],[[670,1063],[850,1018]],[[1005,972],[1046,914],[979,857]],[[850,805],[799,760],[863,702],[947,644]],[[773,554],[650,522],[670,483]],[[786,444],[869,406],[837,361],[747,322]]]},
{id:"proverbios",nome:"Provérbios",b:19,caps:31,chave:"jogoProverbios",marcos:[0,5],FIM:[818,479],
FIG:[["proverbios-1","Confie no Senhor",function(g){return g.E.length>=1}],["proverbios-2","A Torre Forte",function(g){return g.E.length>=6}],["proverbios-3","A Mulher Virtuosa",function(g){return g.fim}]],
PT:[[618,2486],[979,2365],[1176,2139],[847,1963],[567,1765],[881,1565],[1004,1321],[647,1190],[777,987],[928,781],[572,653]],
W:[[[824,2409]],[[1030,2351],[1185,2273],[1217,2190]],[[1133,2087],[966,2003]],[[773,1938],[605,1868],[554,1784]],[[605,1707],[702,1651],[799,1597]],[[914,1552],[1037,1494],[1075,1404]],[[876,1269],[696,1217]],[[580,1153],[567,1082],[670,1024]],[[837,966],[972,902],[1005,837]],[[799,734],[631,689]],[[535,631],[580,580],[708,547],[805,509]]]},
{id:"eclesiastes-cantares",nome:"Eclesiastes e Cantares",b:20,caps:20,partes:[[20,12],[21,8]],chave:"jogoEclesiastesCantares",marcos:[0,3],FIM:[721,296],
FIG:[["eclesiastes-cantares-1","Tempo para Tudo",function(g){return g.E.length>=1}],["eclesiastes-cantares-2","Lembre do Criador",function(g){return g.E.length>=4}],["eclesiastes-cantares-3","A Primavera Chegou",function(g){return g.fim}]],
PT:[[618,2486],[1195,2191],[596,1907],[622,1603],[585,1318],[1036,967],[444,677]],
W:[[[824,2409],[1030,2351],[1179,2267]],[[1095,2087],[927,2022],[721,1958]],[[547,1887],[502,1816],[592,1758],[741,1719],[644,1655],[554,1610]],[[683,1597],[824,1571],[902,1520],[824,1430],[670,1365]],[[554,1301],[547,1236],[670,1159],[850,1108],[1005,1043]],[[953,889],[799,831],[605,773],[464,721]],[[541,599],[696,547],[811,496],[811,438],[734,386],[702,348]]]},
{id:"isaias",nome:"Isaías",b:22,caps:66,chave:"jogoIsaias",marcos:[0,5,10,11,16],FIM:[708,213],
FIG:[["isaias-1","Espadas em Arados",function(g){return g.E.length>=1}],["isaias-2","Aqui Estou Eu",function(g){return g.E.length>=6}],["isaias-3","O Lobo e o Cordeiro",function(g){return g.E.length>=11}],["isaias-4","O Deserto Floresce",function(g){return g.E.length>=12}],["isaias-5","Asas de Águia",function(g){return g.E.length>=17}],["isaias-6","Novo Céu e Nova Terra",function(g){return g.fim}]],
mapas:[{img:"isaias",nome:"O Aviso",ini:0,n:11,FIM:[744,286]},{img:"isaias-mapa2",nome:"O Consolo",ini:11,n:11,FIM:[708,213]}],
PT:[[554,2486],[992,2290],[656,2086],[963,1895],[686,1648],[903,1450],[736,1239],[732,1064],[805,828],[593,612],[355,449],[837,2486],[603,2219],[958,2047],[813,1826],[678,1603],[924,1354],[448,1236],[565,971],[999,783],[559,622],[661,421]],
W:[[[721,2421],[889,2357]],[[1018,2273],[1005,2190],[889,2138],[721,2112]],[[592,2061],[644,2009],[799,1958]],[[1024,1829],[966,1758],[799,1687]],[[631,1629],[580,1571],[683,1520],[863,1468]],[[1018,1397],[1005,1327],[863,1269]],[[670,1224],[515,1166],[567,1108]],[[760,1056],[927,998],[972,940],[914,889]],[[696,788],[592,760],[502,721],[567,670]],[[515,573],[335,541],[251,496],[309,457]],[[515,419],[696,386],[760,341]],[[902,2396],[889,2318],[773,2267]],[[554,2170],[670,2119],[876,2074]],[[1056,2016],[1095,1945],[1005,1880]],[[618,1777],[535,1707],[605,1629]],[[799,1558],[966,1481],[1005,1404]],[[902,1340],[696,1301],[477,1249]],[[335,1185],[309,1114],[374,1066],[496,998]],[[644,940],[824,889],[979,837]],[[914,702],[734,663]],[[399,554],[412,496],[567,444]],[[747,399],[837,348],[773,303],[657,270],[644,242]]]},
{id:"jeremias",nome:"Jeremias",b:23,caps:52,chave:"jogoJeremias",marcos:[0,5],FIM:[902,193],
FIG:[["jeremias-1","Deus Chama Jeremias",function(g){return g.E.length>=1}],["jeremias-2","O Oleiro",function(g){return g.E.length>=6}],["jeremias-3","Salvo da Cisterna",function(g){return g.fim}]],
PT:[[592,2486],[800,2365],[848,2180],[647,2050],[698,1874],[905,1755],[834,1595],[618,1488],[634,1320],[850,1216],[892,1052],[672,957],[562,808],[779,711],[856,574],[629,501],[460,381],[674,271]],
W:[[[760,2396]],[[876,2306],[889,2215]],[[786,2125]],[[592,1971]],[[850,1803]],[[953,1713],[914,1636]],[[760,1558]],[[541,1404]],[[799,1249]],[[940,1159],[940,1082]],[[824,1011]],[[644,947],[528,876]],[[734,728]],[[889,670],[902,599]],[[799,541]],[[605,496],[464,438]],[[528,341],[644,281]],[[773,238]]]},
{id:"lamentacoes-daniel",nome:"Lamentações e Daniel",b:24,caps:17,partes:[[24,5],[26,12]],chave:"jogoLamentacoesDaniel",marcos:[0,2],FIM:[753,412],
FIG:[["lamentacoes-daniel-1","Misericórdias Novas",function(g){return g.E.length>=1}],["lamentacoes-daniel-2","A Fornalha",function(g){return g.E.length>=3}],["lamentacoes-daniel-3","A Cova dos Leões",function(g){return g.fim}]],
PT:[[670,2486],[901,2085],[545,1747],[849,1423],[627,1090],[791,759]],
W:[[[850,2421],[1018,2357],[1095,2280],[1082,2190],[979,2112]],[[799,2048],[580,1990],[425,1926],[386,1842],[477,1771]],[[644,1713],[837,1662],[1005,1597],[1043,1533],[940,1475]],[[734,1397],[567,1346],[438,1275],[399,1211],[464,1140]],[[824,1043],[992,979],[1050,902],[979,824],[824,766]],[[631,721],[477,670],[438,605],[515,547],[644,502],[734,451]]]},
{id:"ezequiel",nome:"Ezequiel",b:25,caps:48,chave:"jogoEzequiel",marcos:[0,5],FIM:[659,265],
FIG:[["ezequiel-1","A Visão de Ezequiel",function(g){return g.E.length>=1}],["ezequiel-2","O Cedro Plantado",function(g){return g.E.length>=6}],["ezequiel-3","Os Ossos Revivem",function(g){return g.fim}]],
PT:[[802,2549],[1094,2404],[985,2171],[673,2081],[400,1923],[605,1730],[911,1619],[910,1413],[599,1316],[500,1140],[816,1058],[784,890],[482,778],[671,614],[962,502],[680,405]],
W:[[[966,2481]],[[1142,2318],[1101,2236],[1033,2190]],[[911,2142],[790,2121]],[[613,2060],[450,1993]],[[381,1897],[435,1802]],[[817,1659]],[[993,1584],[1027,1503],[939,1422]],[[748,1360]],[[545,1300],[422,1231],[464,1150]],[[640,1103]],[[931,987],[898,926],[802,899]],[[707,851],[613,838],[504,797]],[[443,743],[491,675],[640,621]],[[829,580],[958,526]],[[966,471],[844,430]],[[545,362],[531,322],[585,289]]]},
{id:"profetas1",nome:"Oseias, Joel, Amós, Obadias e Jonas",b:27,caps:31,partes:[[27,14],[28,3],[29,9],[30,1],[31,4]],chave:"jogoProfetas1",marcos:[0,5],FIM:[857,367],
FIG:[["profetas1-1","Oseias Perdoa",function(g){return g.E.length>=1}],["profetas1-2","O Espírito Derramado",function(g){return g.E.length>=6}],["profetas1-3","Jonas e o Peixe",function(g){return g.fim}]],
PT:[[824,2486],[578,2258],[667,2034],[1022,1892],[800,1656],[465,1489],[775,1312],[913,1088],[574,917],[867,748],[948,538]],
W:[[[837,2396],[721,2318]],[[554,2248],[477,2164],[515,2087]],[[876,1971]],[[1056,1829],[992,1752],[902,1700]],[[696,1636],[554,1571]],[[489,1410],[618,1346]],[[799,1307],[940,1249],[992,1172]],[[760,1018],[605,960]],[[554,889],[618,824],[799,773]],[[979,708],[1063,631],[1018,567]],[[876,509],[760,470],[734,431],[786,393]]]},
{id:"profetas2",nome:"Miqueias a Malaquias",b:32,caps:36,partes:[[32,7],[33,3],[34,3],[35,3],[36,2],[37,14],[38,4]],chave:"jogoProfetas2",marcos:[0,5],FIM:[914,290],
FIG:[["profetas2-1","Miqueias Anuncia",function(g){return g.E.length>=1}],["profetas2-2","O Templo Reconstruído",function(g){return g.E.length>=6}],["profetas2-3","O Rei no Jumentinho",function(g){return g.fim}]],
PT:[[618,2486],[1002,2345],[760,2133],[586,1938],[897,1681],[566,1524],[769,1315],[1021,1112],[619,1023],[676,826],[856,626],[652,468]],
W:[[[799,2434],[979,2370]],[[1050,2293],[992,2215],[824,2151]],[[618,2093],[502,2022],[528,1958]],[[683,1906],[786,1803],[876,1713]],[[914,1655],[824,1591],[696,1552],[580,1539]],[[502,1455],[567,1365]],[[966,1249],[1069,1172]],[[824,1063]],[[592,1018],[477,953],[515,876]],[[876,760],[940,696],[876,631]],[[696,580],[567,528],[618,477]],[[773,438],[902,399],[902,361],[863,322]]]},
{id:"joao",nome:"João",b:42,caps:21,chave:"jogoJoao",marcos:[0,3],FIM:[683,322],
FIG:[["joao-1","Bodas de Caná",function(g){return g.E.length>=1}],["joao-2","Lázaro Vive",function(g){return g.E.length>=4}],["joao-3","A Pesca Milagrosa",function(g){return g.fim}]],
PT:[[799,2486],[1076,2152],[1062,1804],[461,1516],[1007,1222],[472,924],[778,646]],
W:[[[979,2421],[1159,2357],[1249,2293],[1224,2228],[1146,2183]],[[1018,2125],[889,2074],[786,2035],[760,1971],[837,1919],[992,1855]],[[1082,1790],[1043,1713],[902,1649],[696,1597],[502,1546]],[[412,1481],[477,1404],[644,1352],[837,1301]],[[1018,1172],[902,1121],[696,1069],[515,1030],[438,966]],[[489,902],[670,850],[850,805],[953,747],[914,696]],[[554,586],[438,528],[464,464],[592,412],[696,367]]]},
{id:"atos",nome:"Atos",b:43,caps:28,chave:"jogoAtos",marcos:[0,5],FIM:[747,422],
FIG:[["atos-1","Pentecostes",function(g){return g.E.length>=1}],["atos-2","Paulo e Silas",function(g){return g.E.length>=6}],["atos-3","O Naufrágio",function(g){return g.fim}]],
PT:[[696,2486],[1051,2295],[688,2105],[670,1863],[802,1625],[502,1396],[888,1218],[695,992],[360,803],[749,638]],
W:[[[889,2434],[1030,2357]],[[953,2202],[760,2132]],[[567,2061],[515,1984],[567,1906]],[[721,1842],[876,1765],[902,1687]],[[618,1552],[502,1481]],[[592,1340],[773,1275]],[[927,1198],[960,1121],[876,1050]],[[502,934],[374,876]],[[425,753],[515,708],[618,676],[696,657]],[[824,612],[921,547],[902,489],[786,451]]]},
{id:"romanos",nome:"Romanos",b:44,caps:16,chave:"jogoRomanos",marcos:[0,2],FIM:[799,487],
FIG:[["romanos-1","A Carta a Roma",function(g){return g.E.length>=1}],["romanos-2","Nada nos Separa",function(g){return g.E.length>=3}],["romanos-3","Amigos de Paulo",function(g){return g.fim}]],
PT:[[734,2492],[716,2042],[928,1709],[591,1416],[862,1031],[687,763]],
W:[[[876,2421],[1005,2331],[1018,2228],[953,2138],[773,2061]],[[580,1996],[483,1919],[515,1842],[670,1777],[876,1726]],[[1069,1662],[1108,1584],[1005,1513],[799,1468]],[[496,1340],[541,1262],[696,1211],[876,1159],[960,1095],[889,1037]],[[721,998],[515,947],[412,876],[489,811]],[[876,721],[966,663],[889,605],[747,573],[663,547],[696,509]]]},
{id:"corintios",nome:"1 e 2 Coríntios",b:45,caps:29,partes:[[45,16],[46,13]],chave:"jogoCorintios",marcos:[0,4],FIM:[696,97],
FIG:[["corintios-1","Deus Faz Crescer",function(g){return g.E.length>=1}],["corintios-2","O Amor",function(g){return g.E.length>=5}],["corintios-3","Tesouro no Barro",function(g){return g.fim}]],
PT:[[580,2486],[982,2196],[867,1909],[558,1673],[1036,1470],[541,1299],[717,1041],[826,818],[711,590],[513,344]],
W:[[[592,2383],[721,2280],[953,2209]],[[1108,2138],[1133,2048],[1069,1971],[902,1919]],[[696,1861],[528,1803],[477,1739]],[[747,1616],[953,1558]],[[992,1404],[824,1352],[592,1314]],[[438,1269],[399,1224],[477,1179],[580,1133],[683,1082]],[[618,992],[528,940],[580,889],[760,837]],[[940,786],[1005,721],[953,657],[773,605]],[[567,554],[412,489],[386,412],[477,354]],[[644,309],[799,258],[837,206],[773,142]]]},
{id:"cartas1",nome:"Gálatas, Efésios, Filipenses e Colossenses",b:47,caps:20,partes:[[47,6],[48,6],[49,4],[50,4]],chave:"jogoCartas1",marcos:[0,3],FIM:[837,374],
FIG:[["cartas1-1","Filhos de Deus",function(g){return g.E.length>=1}],["cartas1-2","Armadura de Deus",function(g){return g.E.length>=4}],["cartas1-3","Alegria no Senhor",function(g){return g.fim}]],
PT:[[605,2492],[875,2117],[601,1785],[1018,1444],[530,1168],[1039,874],[478,630]],
W:[[[773,2434],[953,2344],[1018,2241],[953,2151]],[[773,2074],[567,2009],[451,1932],[477,1842]],[[799,1713],[1005,1636],[1095,1546],[1056,1455]],[[889,1404],[644,1346],[489,1275],[477,1198]],[[592,1133],[799,1082],[1005,1030],[1082,953]],[[876,811],[670,760],[489,708],[438,657]],[[515,605],[683,567],[824,528],[857,483],[799,451],[721,431],[747,406]]]},
{id:"cartas2",nome:"Tessalonicenses, Timóteo, Tito e Filemom",b:51,caps:22,partes:[[51,5],[52,3],[53,6],[54,4],[55,3],[56,1]],chave:"jogoCartas2",marcos:[0,3],FIM:[914,348],
FIG:[["cartas2-1","Boas Notícias",function(g){return g.E.length>=1}],["cartas2-2","O Jovem Timóteo",function(g){return g.E.length>=4}],["cartas2-3","Onésimo Volta",function(g){return g.fim}]],
PT:[[734,2499],[449,2122],[480,1839],[896,1605],[542,1349],[937,1077],[597,838],[1043,638]],
W:[[[631,2421],[489,2344],[374,2267],[361,2190]],[[605,2074],[721,2009],[715,1945],[605,1880]],[[451,1829],[412,1765],[515,1700],[721,1649]],[[927,1597],[992,1533],[927,1468],[747,1417]],[[470,1288],[515,1224],[644,1179],[760,1133],[902,1095]],[[1030,1030],[1030,972],[902,908],[696,869]],[[554,824],[541,773],[657,721],[876,683]],[[1069,631],[1133,567],[1082,515],[927,477],[811,425],[824,380]]]},
{id:"cartas3",nome:"Hebreus, Tiago, Pedro, João e Judas",b:57,caps:34,partes:[[57,13],[58,5],[59,5],[60,3],[61,5],[62,1],[63,1],[64,1]],chave:"jogoCartas3",marcos:[0,5],FIM:[702,374],
FIG:[["cartas3-1","Coroado de Glória",function(g){return g.E.length>=1}],["cartas3-2","A Oração de Elias",function(g){return g.E.length>=6}],["cartas3-3","Deus é Amor",function(g){return g.fim}]],
PT:[[567,2499],[532,2248],[651,2038],[646,1840],[959,1671],[547,1550],[855,1377],[793,1171],[604,982],[1004,837],[627,708],[804,556]],
W:[[[438,2447],[386,2370],[425,2293]],[[580,2228],[734,2177],[773,2112],[683,2048]],[[515,1996],[464,1945],[515,1880]],[[683,1829],[889,1790],[992,1726]],[[799,1610],[592,1571]],[[509,1533],[541,1481],[618,1455],[734,1410]],[[876,1372],[979,1314],[1005,1256],[902,1198]],[[696,1146],[541,1095],[515,1030]],[[773,940],[953,889]],[[953,773],[773,728]],[[580,702],[515,657],[605,612],[773,567]],[[902,522],[902,477],[786,444],[683,419],[676,393]]]},
{id:"apocalipse",nome:"Apocalipse",b:65,caps:22,chave:"jogoApocalipse",marcos:[0,2],FIM:[760,309],
FIG:[["apocalipse-1","João em Patmos",function(g){return g.E.length>=1}],["apocalipse-2","A Grande Multidão",function(g){return g.E.length>=3}],["apocalipse-3","A Nova Jerusalém",function(g){return g.fim}]],
PT:[[631,2492],[876,2119],[782,1884],[678,1598],[715,1322],[765,1064],[733,822],[683,595]],
W:[[[721,2409],[876,2318],[940,2215]],[[760,2061],[644,2003],[586,1964],[644,1932],[760,1893]],[[889,1842],[953,1765],[889,1700],[811,1655],[734,1616]],[[618,1578],[515,1520],[477,1443],[541,1378]],[[914,1256],[966,1185],[902,1108]],[[721,1050],[554,985],[515,921],[580,876],[683,837]],[[786,805],[902,760],[947,702],[876,650]],[[541,547],[528,489],[592,438],[721,399],[773,354]]]},
{id:"salmos",nome:"Salmos",b:18,caps:150,chave:"jogoSalmos",marcos:[0,8,16,17,25,33,34,41],FIM:[480,660],FIG:[["sl-pastor","O Bom Pastor",function(g){return g.E.length>=1}],["sl-arvore","A Árvore Plantada",function(g){return g.E.length>=9}],["sl-ceus","Os Céus Declaram",function(g){return g.E.length>=17}],["sl-sede","Sede de Deus",function(g){return g.E.length>=18}],["sl-refugio","Meu Refúgio",function(g){return g.E.length>=26}],["sl-coracao","Coração Puro",function(g){return g.E.length>=34}],["sl-lampada","Lâmpada para os Pés",function(g){return g.E.length>=35}],["sl-subida","A Subida",function(g){return g.E.length>=42}],["sl-aleluia","Aleluia",function(g){return g.fim}]],
mapas:[{"img":"salmos1","nome":"O Pastor","ini":0,"n":17,"FIM":[720,260]},{"img":"salmos2","nome":"O Deserto","ini":17,"n":17,"FIM":[720,250]},{"img":"salmos3","nome":"A Subida","ini":34,"n":16,"FIM":[480,660]}],
PT:[[640,2500],[969,2353],[707,2181],[357,2069],[519,1873],[877,1783],[1099,1589],[743,1537],[388,1443],[674,1302],[922,1126],[743,1003],[379,947],[538,764],[887,641],[766,510],[812,383],[660,2500],[938,2309],[603,2191],[295,2025],[586,1852],[924,1732],[998,1560],[642,1528],[412,1386],[749,1278],[977,1096],[673,997],[328,914],[588,735],[925,617],[720,503],[830,379],[660,2500],[926,2360],[802,2216],[505,2153],[311,1981],[583,1853],[871,1756],[1109,1615],[823,1540],[523,1494],[484,1363],[762,1260],[940,1117],[785,1014],[483,983],[396,846]],
W:[[[720,2440],[830,2420],[960,2370]],[[990,2310],[940,2250],[800,2200]],[[600,2160],[450,2120]],[[340,2060],[290,2000],[320,1950],[420,1900]],[[530,1870],[700,1840]],[[950,1760],[1060,1720],[1130,1660],[1120,1600]],[[1030,1555],[870,1520],[780,1540]],[[640,1530],[500,1490]],[[380,1440],[370,1400],[450,1360],[600,1320]],[[720,1290],[750,1260],[720,1230],[740,1190],[850,1150]],[[970,1110],[1000,1070],[950,1040],[820,1010]],[[600,990],[430,970]],[[320,920],[310,870],[380,820],[520,770]],[[680,720],[850,660]],[[990,590],[980,555],[860,525]],[[700,500],[620,470],[640,440],[760,400]],[[850,370],[870,345],[780,320],[660,300],[660,280]],[[800,2420],[930,2360],[940,2310]],[[860,2260],[700,2220]],[[500,2160],[350,2090]],[[290,2020],[330,1960],[450,1900]],[[620,1840],[780,1780]],[[960,1720],[1090,1660],[1110,1610],[1000,1560]],[[850,1540],[650,1530]],[[500,1500],[390,1450],[370,1410]],[[440,1370],[600,1330],[720,1300]],[[760,1270],[730,1230],[740,1200],[850,1160],[970,1110]],[[990,1070],[940,1040],[800,1010]],[[600,990],[420,960]],[[320,910],[320,860],[400,800],[540,750]],[[700,700],[860,650]],[[980,590],[980,560],[870,525]],[[700,500],[610,470],[640,440],[760,400]],[[860,370],[860,340],[760,320],[660,300],[660,270]],[[760,2430],[900,2380]],[[990,2310],[960,2260],[830,2220]],[[680,2200],[520,2160]],[[390,2100],[300,2050],[300,1990]],[[360,1940],[480,1890]],[[620,1840],[780,1790]],[[940,1730],[1060,1690],[1120,1630]],[[1090,1590],[980,1560]],[[820,1540],[660,1520]],[[500,1490],[380,1450],[380,1410],[460,1370]],[[600,1330],[740,1290]],[[770,1250],[730,1220],[760,1180],[850,1140]],[[970,1110],[1000,1070],[920,1040],[800,1015]],[[640,1000]],[[460,980],[350,950],[310,900],[360,860]],[[460,820],[470,790],[420,750],[400,710],[430,690]]]}
];
var L=LIVROS[0],N,R,PT,W,FIG,NIV,MAX;
function usar(k){L=LIVROS[k];var p=window.PERGUNTAS[L.id];N=p.N;R=p.R;PT=L.PT;W=L.W;FIG=L.FIG;NIV=N.length;MAX=NIV*3;}
var tela,andando=false;
function estado(chave){P.j=P.j||{lidos:{},start:{},red:{},grupo:[],nome:""};return P.j[chave]=P.j[chave]||{E:[],ganhas:0,fim:false};}
function G(){return estado(L.chave);}
function soma(g){return g.E.reduce(function(a,b){return a+b},0);}
function total(){var g=G(),m=meio(g);return soma(g)+g.ganhas+(m?m.ok:0);}
function estrelas(n){return "★".repeat(n)+"☆".repeat(3-n);}
function desafio(g){return R.slice(0,Math.min(5,MAX-soma(g)));}
// cada pergunta vale uma vez só: a resposta fica guardada na hora em g.m={i:nível,k:respondidas,ok:certas}; no desafio final, i é NIV
function meio(g){
  var m=g.m,n=g.E.length;
  return m&&!g.fim&&m.i===n&&Number.isInteger(m.k)&&Number.isInteger(m.ok)&&m.k>0&&m.ok>=0&&m.ok<=m.k&&m.k<=(n<NIV?3:desafio(g).length)?m:null;
}
function umaVez(g,i,onde){
  var m=meio(g),antes=m?m.ok:0;
  return {k:m?m.k:0,ok:antes,onde:onde,salvar:function(k,ok){
    var m=meio(g),certo=ok-antes;antes=ok;
    // se outra janela já respondeu esta pergunta, fica valendo a primeira resposta
    if(g.E.length===i&&!g.fim&&(m?m.k:0)===k-1)g.m={i:i,k:k,ok:(m?m.ok:0)+certo};
    saveState();
  },sair:function(){
    var m=meio(g);if(!m)return;
    mapa();
    aviso("<h3>Suas respostas ficaram guardadas</h3>"+(m.ok?"<h2>"+"★".repeat(m.ok)+"</h2>":"")+"<p>"+(m.ok?"Você já garantiu "+m.ok+(m.ok===1?" estrela. ":" estrelas. "):"")+"Quando voltar, continua da pergunta "+(m.k+1)+".</p>","Voltar ao mapa");
  }};
}
// jogo com livros juntos: partes=[[livro,capitulos],...]; o capitulo c conta de um livro para o outro
function partes(l){return l.partes||[[l.b,l.caps]];}
function onde(c){var p=partes(L),k=0;while(c>p[k][1]&&k<p.length-1)c-=p[k++][1];return [p[k][0],c];}
function lido(c){return !!(P.j&&P.j.lidos[onde(c).join("-")]);}
function nomeCap(c){var o=onde(c);return [B[o[0]][0],o[1]];}
function caps(i){return [1,2,3].map(function(x){return i*3+x}).filter(function(c){return c<=L.caps});}
function q(s){return tela.querySelector(s);}
var andou=0;
var st=document.createElement("style");
st.textContent='#jogo{position:fixed;inset:0;z-index:50;overflow:auto;background:#173527;color:#fff}#jogo header{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#1F4D36;border-bottom:3px solid #E9A52F}#jogo header button{min-height:44px;border:2px solid #fff;border-radius:10px;background:none;color:#fff;padding:0 10px}#jmapa{position:relative;max-width:520px;margin:0 auto}#jmapa img{display:block;width:100%}#jmapa svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}#jmapa .n,#jmapa .tr{position:absolute;z-index:2;transform:translate(-50%,-50%);border:3px solid #fff;border-radius:50%;background:#8a5a2b;color:#fff;width:38px;height:38px;font-weight:700;padding:0}#jmapa .ok{background:#E9A52F;color:#173527}#jmapa .at{background:#fff;color:#1F4D36;box-shadow:0 0 0 7px #ffffff80}#jmapa .tr{width:52px;height:52px;font-size:28px}#jmapa .e{position:absolute;left:50%;top:-18px;transform:translateX(-50%);white-space:nowrap;font-size:14px;text-shadow:0 1px 3px #000;color:#ffd54a}#jd{width:min(92vw,380px);border:4px solid #E9A52F;border-radius:20px;background:#FFFDF8;color:#173527;padding:18px;text-align:center}#jd::backdrop{background:#0a1912bb}#jd button{display:block;width:100%;min-height:48px;margin-top:10px;border:2px solid #1F4D36;border-radius:12px;background:#fff;color:#173527;font-size:16px}#jd button.c{background:#1F7A45;color:#fff}#jd button.x{background:#A83A2E;color:#fff}#jd img{max-width:100%;max-height:55vh}#jd p.s{color:#fff;border-radius:10px;padding:10px;background:#A83A2E}#jd p.s.sim{background:#1F7A45}';
st.textContent+='#jogo header .esc{display:flex;gap:6px}#jogo header .esc button{display:flex;flex-direction:column;align-items:center;min-width:62px;padding:3px 6px;font-size:11px;background:transparent;border:2px solid rgba(255,255,255,.3);opacity:.6}#jogo header .esc button.on{opacity:1;border-color:#E9A52F;background:#fff;color:#1F4D36}#jogo header .esc img{height:40px}';
st.textContent+="#jd .q{display:flex;gap:8px;margin-top:6px}#jd .q button{min-height:44px;font-size:15px;border-color:#b9c7bd}#jd .r p{margin:12px 0 0}";
document.head.appendChild(st);
function caixa(){var d=document.getElementById("jd");if(!d){d=document.createElement("dialog");d.id="jd";document.body.appendChild(d);}return d;}
function aviso(h,bt,f){var d=caixa();d.innerHTML=h+"<button>"+bt+"</button>";if(!d.open)d.showModal();d.onclose=function(){d.onclose=null;if(f)f();};d.querySelector("button").onclick=function(){d.close();};}
function figura(k,f){if(!FIG[k]){if(f)f();return;}aviso('<h3>'+(f?'Nova figurinha!':'Sua figurinha')+'</h3><img src="img/'+FIG[k][0]+'.webp" alt="'+FIG[k][1]+'">',f?"Guardar":"Fechar",f);}
// op: k/ok retomam de onde parou, salvar guarda cada resposta, onde diz os capítulos para reler
function quiz(lista,titulo,acabou,op){
  op=op||{};
  var k=op.k||0,ok=op.ok||0,d=caixa(),vez=null;
  var calar=function(){if(window.calarTexto)calarTexto();};
  d.onclose=function(){d.onclose=null;clearTimeout(vez);calar();if(k>=lista.length)return acabou(ok);if(op.sair)op.sair();};
  if(k>=lista.length)return acabou(ok);
  (function prox(){
    var p=lista[k],c=p[1],o=p.slice(1).sort(function(){return Math.random()-.5});
    d.innerHTML="<small>"+titulo+", pergunta "+(k+1)+" de "+lista.length+"</small><h3>"+p[0]+"</h3>"+o.map(function(x){return '<button class="o">'+x+"</button>"}).join("")+'<div class="r" role="status"></div><div class="q">'+(window.falarTexto?'<button data-f="ouvir">🔊 Ouvir</button>':"")+'<button data-f="sair">Sair</button></div>';
    if(!d.open)d.showModal();
    d.scrollTop=0;
    var bs=[].slice.call(d.querySelectorAll(".o")),seguir=function(){calar();k<lista.length?prox():acabou(ok);};
    if(window.falarTexto)d.querySelector("[data-f=ouvir]").onclick=function(){falarTexto([p[0]].concat(o.map(function(x,i){return ["Primeira","Segunda","Terceira","Quarta"][i]+" resposta: "+x+"."})));};
    d.querySelector("[data-f=sair]").onclick=function(){d.close();};
    bs.forEach(function(b){b.onclick=function(){
      calar();
      bs.forEach(function(z){z.onclick=null;if(z.textContent===c)z.classList.add("c")});
      var certo=b.textContent===c,r=d.querySelector(".r");
      if(certo)ok++;else b.classList.add("x");
      k++;if(op.salvar)op.salvar(k,ok);
      if(certo){r.innerHTML="<p><b>Isso! ✨</b></p>";vez=setTimeout(seguir,1100);return;}
      r.innerHTML="<p><b>Quase!</b> A resposta certa está em verde."+(op.onde?" Está em "+op.onde+".":"")+"</p><button>Continuar</button>";
      r.querySelector("button").onclick=seguir;r.querySelector("button").scrollIntoView({block:"nearest"});
    };});
  })();
}
function mapaDe(i){var M=L.mapas;if(!M)return 0;for(var k=M.length-1;k>0;k--)if(i>=M[k].ini)return k;return 0;}
function topo(k){return L.mapas?L.mapas[k].FIM:L.FIM;}
var trecho=function(i){return [PT[i]].concat(W[i],[i<NIV-1&&mapaDe(i+1)===mapaDe(i)?PT[i+1]:topo(mapaDe(i))]);};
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
// roupa do boneco em cada livro da Bíblia: tamanho do desenho do menino e da menina, em pontos; sem tamanho, fica o boneco de sempre
var ROUPA={genesis:[[163,422],[162,403]],moises:[[267,423],[189,406]],levitico:[[256,423],[189,406]],josue:[[248,423],[317,406]],juizes:[[277,418],[279,413]],rute:[0,[336,458]],rei:[[225,435],[223,439]],cartas:[[234,423],[266,406]],profeta:[[269,423],[190,405]],salmos:[[222,423],[281,406]],daniel:[[376,423],[355,404]],jonas:[[395,423],[389,404]],pescador:[[243,423],[189,406]],apocalipse:[[206,423],[262,406]]};
var VESTE=("genesis moises levitico moises moises josue juizes rute "+"rei ".repeat(6)+"cartas cartas rei profeta salmos rei rei rei "+"profeta ".repeat(4)+"daniel "+"profeta ".repeat(4)+"jonas "+"profeta ".repeat(7)+"pescador ".repeat(4)+"cartas ".repeat(22)+"apocalipse").split(" ");
// nos jogos com livros juntos, a roupa é a do livro do nível em que a pessoa está
function roupa(menina){
  var nome=VESTE[onde(Math.min(Math.min(andou,NIV-1)*3+2,L.caps))[0]],t=ROUPA[nome][menina?1:0],quem=menina?"menina":"menino";
  return t?{img:"img/boneco-"+quem+"-"+nome+".webp",w:t[0]/1.6,h:t[1]/1.6}:{img:"img/boneco-"+quem+".webp",w:menina?147:122,h:265};
}
function boneco(x,y,fase){
  var r=roupa(estado("jogo").menina),passo=Math.sin(fase||0),pulo=Math.abs(passo)*16;
  return '<g transform="translate('+x+' '+y+')"><ellipse rx="'+(Math.max(60,r.w*.42)-pulo)+'" ry="15" fill="#000" opacity=".28"/><g transform="translate(0 '+(-pulo)+') rotate('+passo*6+')"><image href="'+r.img+'" x="'+(-r.w/2)+'" y="'+(7-r.h)+'" width="'+r.w+'" height="'+r.h+'"/></g></g>';
}
// parado ao lado do nível: os desenhos largos (leão, baleia, Noemi) vão mais para a esquerda, para não tapar o número; no alto do mapa ele desce um pouco, para a cabeça não ficar cortada
function parado(p){var r=roupa(estado("jogo").menina);return boneco(Math.max(r.w/2+8,p[0]-54-Math.max(r.w,148)/2),Math.max(r.h,p[1]+32));}
function trilha(){var h="";for(var i=0;i<andou;i++)if(mapaDe(i)===mapaDe(andou))h+=pontos(trecho(i),1e9).h;return h;}
function mapa(){
  var g=G(),n=g.E.length,m=q("#jmapa");
  var pos=function(p){return "left:"+p[0]/14.49+"%;top:"+p[1]/25.76+"%"};
  var p=andou<NIV?PT[andou]:L.FIM;
  var k=mapaDe(andou),img=L.mapas?L.mapas[k].img:L.id,ultimo=!L.mapas||k===L.mapas.length-1;
  m.innerHTML='<img src="img/'+img+'.webp" alt="Mapa de '+L.nome+'">'+PT.map(function(pt,i){
    if(mapaDe(i)!==k)return "";
    return '<button class="n '+(i<n?"ok":i===n?"at":"")+'" data-n="'+i+'" style="'+pos(pt)+'">'+(i===n&&!caps(i).every(lido)?"🔒":i+1)+(i<n||i===n&&meio(g)?'<span class="e">'+estrelas(i<n?g.E[i]:meio(g).ok)+'</span>':"")+'</button>';
  }).join("")+(ultimo?'<button class="tr" data-t="1" style="'+pos(L.FIM)+'" aria-label="Desafio final">🏆</button>':"")+'<svg viewBox="0 0 1449 2576">'+trilha()+parado(p)+'</svg>';
  [].forEach.call(tela.querySelectorAll("[data-b]"),function(b){b.querySelector("img").src=roupa(b.dataset.b==="1").img;});
  q("#jtot").textContent="★ "+total()+"/"+MAX;
  [].forEach.call(m.querySelectorAll("[data-n]"),function(b){b.onclick=function(){nivel(+b.dataset.n)}});
  if(ultimo)q("[data-t]").onclick=function(){if(n===NIV&&!g.fim)final();else if(g.fim)figura(FIG.length-1);};
}
function rolar(y){if(!tela)return;var m=q("#jmapa");tela.scrollTo({top:m.offsetTop+y*m.offsetWidth/1449-tela.clientHeight*.65,behavior:"smooth"});}
function andar(depois){
  var pts=trecho(andou),len=pontos(pts,0).total,s=q("#jmapa svg"),antes=trilha(),t0;
  andando=true;rolar(pts[0][1]);
  requestAnimationFrame(function passo(t){
    if(!tela){andando=false;return;}
    t0=t0||t;var f=Math.min(1,(t-t0)/1800),r=pontos(pts,len*f);
    s.innerHTML=antes+r.h+boneco(r.fim[0],r.fim[1],f<1?f*25:0);
    if(f<1)return requestAnimationFrame(passo);
    andou++;
    if(L.mapas&&andou<NIV&&mapaDe(andou)!==mapaDe(andou-1))return subir(depois);
    andando=false;mapa();if(depois)depois();
  });
}
function subir(depois){
  var m=q("#jmapa"),k=mapaDe(andou),op={duration:900,easing:"ease-in-out",fill:"forwards"};
  var sai=m.animate([{transform:"translateY(0)",opacity:1},{transform:"translateY(60%)",opacity:0}],op);
  sai.onfinish=function(){
    if(!tela){andando=false;return;}
    mapa();
    var pronto=function(){
      rolar(PT[andou][1]);sai.cancel();
      m.animate([{transform:"translateY(-60%)",opacity:0},{transform:"translateY(0)",opacity:1}],op).onfinish=function(){
        andando=false;aviso("<h3>Você subiu!</h3><p>Parte "+(k+1)+" de "+L.mapas.length+": "+L.mapas[k].nome+"</p>","Continuar",depois);
      };
    };
    var im=q("#jmapa img");if(im.complete)pronto();else im.onload=im.onerror=pronto;
  };
}
function nivel(i){
  var g=G();
  if(andando||i>g.E.length)return;
  if(i<g.E.length)return rever(i);
  if(!caps(i).every(lido))return aviso("<h3>🔒 Nível "+(i+1)+"</h3>"+caps(i).map(function(c){return '<p class="s'+(lido(c)?" sim":"")+'">'+(lido(c)?"✓ "+nomeCap(c).join(" ")+" marcado como lido":"Leia o capítulo "+nomeCap(c)[1]+" de "+nomeCap(c)[0])+"</p>"}).join(""),"Voltar ao mapa");
  quiz(N[i],"Nível "+(i+1),function(ok){
    var m=meio(g);if(m)ok=m.ok;
    // o mesmo nível pode ter sido vencido em outra janela enquanto este estava aberto
    if(g.E.length>i)ok=g.E[i];else{delete g.m;g.E.push(ok);P.xp+=ok*5;}
    saveState();mapa();
    aviso("<h3>Nível "+(i+1)+" concluído</h3><h2>"+estrelas(ok)+"</h2>","Continuar",function(){andar(L.marcos.indexOf(i)>=0?function(){figura(L.marcos.indexOf(i),function(){})}:i===NIV-1?final:null);});
  },umaVez(g,i,trechoLido(i)));
}
function trechoLido(i){return caps(i).map(function(c){return nomeCap(c).join(" ")}).join(", ").replace(/, ([^,]*)$/," ou $1");}
// nível já vencido não se repete: quem errou recupera estrelas no desafio final
function rever(i){
  var g=G();
  aviso("<h3>Nível "+(i+1)+" concluído</h3><h2>"+estrelas(g.E[i])+"</h2><p>"+(g.E[i]===3?"Você acertou as 3 perguntas!":"Cada pergunta vale uma vez só."+(g.fim?"":" No desafio final 🏆, no fim do mapa, você pode recuperar estrelas."))+"</p>","Voltar ao mapa");
}
function final(){
  var g=G(),lista=desafio(g),n=lista.length,m=meio(g);
  var fecha=function(ok){var v=meio(g);if(v)ok=v.ok;if(!g.fim){delete g.m;g.ganhas=ok;g.fim=true;}saveState();mapa();aviso("<h3>"+L.nome+" concluído</h3><p>Você terminou com "+total()+" de "+MAX+" estrelas.</p>",FIG.length?"Ver figurinha":"Continuar",function(){figura(FIG.length-1,function(){})});};
  if(!n||m&&m.k===n)return fecha(0);
  aviso("<h3>Desafio final</h3><p>"+(m?"Você já respondeu "+m.k+" de "+n+". Continue de onde parou.":"Responda "+n+(n===1?" pergunta para recuperar 1 estrela.":" perguntas para recuperar estrelas.")+" Cada pergunta vale uma vez só.")+"</p>",m?"Continuar":"Começar",function(){quiz(lista,"Recuperação",fecha,umaVez(g,NIV));});
}
function abrirJogo(k){
  usar(k);
  if(typeof sync==="function")sync();
  tela=document.createElement("div");tela.id="jogo";
  tela.innerHTML='<header><button data-v="1">‹ Voltar</button><span class="esc"><button data-b="0"><img src="img/boneco-menino.webp" alt="">Menino</button><button data-b="1"><img src="img/boneco-menina.webp" alt="">Menina</button></span><b id="jtot"></b></header><div id="jmapa"></div>';
  document.body.appendChild(tela);andou=G().E.length;
  var bs=[].slice.call(tela.querySelectorAll("[data-b]")),rot=function(){bs.forEach(function(x){var on=+x.dataset.b===(estado("jogo").menina?1:0);x.className=on?"on":"";x.setAttribute("aria-pressed",on);});};
  bs.forEach(function(x){x.onclick=function(){if(andando)return;estado("jogo").menina=x.dataset.b==="1";saveState();rot();mapa();};});
  q("[data-v]").onclick=function(){tela.remove();tela=null;andando=false;render();};
  rot();mapa();q("#jmapa img").onload=function(){rolar((andou<NIV?PT[andou]:L.FIM)[1]);};
}
var aberta={};
document.addEventListener("toggle",function(e){var k=e.target.dataset&&e.target.dataset.pasta;if(k)aberta[k]=e.target.open;},true);
function pasta(k,titulo,corpo){return '<details class="card" data-pasta="'+k+'"'+(aberta[k]?" open":"")+'><summary>'+titulo+'</summary>'+corpo+'</details>';}
function liberados(){
  var l={},plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id);
  for(var d=0;d<=Math.min(pr.dia,plan.days-1);d++)chaptersForDay(plan,d).forEach(function(c){l[c[0]]=1;});
  Object.keys((P.j&&P.j.lidos)||{}).forEach(function(k){l[k.split("-")[0]]=1;});
  return l;
}
function doLivro(n){return LIVROS.findIndex(function(x){return partes(x).some(function(p){return p[0]===n})});}
function botao(l){
  usar(l);var g=G();
  return '<button class="btn gold" style="margin-top:8px" data-jogo="'+l+'" data-mapa="'+(L.id==="salmos"?"salmos1":L.id)+'">🗺️ '+L.nome+' · '+(g.fim?"Concluído":"Nível "+Math.min(g.E.length+1,NIV)+" de "+NIV)+(L.mapas?' · parte '+(mapaDe(Math.min(g.E.length,NIV-1))+1)+' de '+L.mapas.length:'')+' · ★ '+total()+'</button>';
}
// na tela inicial entram no máximo 2: os que têm nível para jogar agora; se não houver, o do livro da leitura
window.jogoTopo=function(){
  var lib=liberados(),foi={},prontos=[],atual=-1;
  var plan=getPlan(P.activePlan),pr=getPlanProgress(plan.id),hoje=pr.dia<plan.days?chaptersForDay(plan,pr.dia)[pr.chIndex]:null;
  var deHoje=hoje?doLivro(hoje[0]):-1;
  B.forEach(function(b,n){
    if(!lib[n])return;
    var l=doLivro(n);if(l<0||foi[l])return;foi[l]=1;
    usar(l);var g=G();if(g.fim)return;
    var ehHoje=l===deHoje;if(ehHoje)atual=l;
    if(g.E.length>=NIV||caps(g.E.length).every(lido))ehHoje?prontos.unshift(l):prontos.push(l);
  });
  if(!prontos.length&&atual>=0)prontos=[atual];
  if(!prontos.length)return "";
  return '<div class="card"><h3>🎮 Jogar agora</h3>'+prontos.slice(0,2).map(botao).join("")+'</div>';
};window.jogoCard=function(){
  var tem=0,quantas=0,jogos={},figs="",lib=liberados();
  LIVROS.forEach(function(livro,l){
    usar(l);var g=G();
    var ps=partes(livro).map(function(p){return p[0]}).filter(function(n){return lib[n]});
    ps.forEach(function(n,i){jogos[n]=i?" ":botao(l)});
    usar(l);g=G();
    FIG.forEach(function(f,k){
      quantas++;if(f[2](g))tem++;
      figs+=f[2](g)?'<img data-fig="'+l+'-'+k+'" src="img/'+f[0]+'.webp" alt="'+f[1]+'" style="width:100%;border-radius:10px">':'<div style="border:2px dashed var(--line);border-radius:12px;padding:24px 4px">🔒<br>'+f[1]+'</div>';
    });
  });
  var lista=[["Antigo Testamento",0,39],["Novo Testamento",39,66]].map(function(t){
    var prontos="",breve="";
    B.slice(t[1],t[2]).forEach(function(b,i){
      var n=t[1]+i;
      if(jogos[n])prontos+=jogos[n];else breve+='<div style="border:1px dashed var(--line);border-radius:10px;padding:8px 2px">'+(lib[n]?"⏳":"🔒")+'<br>'+b[0]+'</div>';
    });
    return '<p style="font-weight:800;margin-top:14px">'+t[0]+'</p>'+prontos+'<div class="muted" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;text-align:center;font-size:11px">'+breve+'</div>';
  }).join("");
  return pasta("jogos","📚 Todos os jogos",lista)+pasta("figs","🖼️ Figurinhas ("+tem+" de "+quantas+")",'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;text-align:center;font-size:12px">'+figs+'</div>');
};
document.addEventListener("click",function(e){
  if(!e.target.closest)return;
  var j=e.target.closest("[data-jogo]");if(j)abrirJogo(+j.dataset.jogo);
  var f=e.target.closest("[data-fig]");if(f){var p=f.dataset.fig.split("-");usar(+p[0]);figura(+p[1]);}
});
document.addEventListener("progresso-mudou",function(){
  var d=document.getElementById("jd");
  if(tela&&!andando&&!(d&&d.open)){andou=G().E.length;mapa();}
});
window.JOGO={livros:LIVROS,quiz:quiz,aviso:aviso};
})();

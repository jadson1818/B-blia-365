const CACHE_NAME = "luz-diaria-pwa-v59";
const ASSETS = [
  "./",
  "./index.html",
  "./jornada.js",
  "./imagens-versiculo.js",
  "./compartilhar.js",
  "./audio.js",
  "./visual.js",
  "./progresso.js",
  "./instalar.js",
  "./contador.js",
  "./correcao-letras.js",
  "./visual-ajustes.js",
  "./correcao-titulo.js",
  "./correcao-reserva.js",
  "./correcao-recomecar.js",
  "./correcao-guardar.js",
  "./func-procurar.js",
  "./func-ouvir-tudo.js",
  "./func-letra-grande.js",
  "./func-apagar.js",
  "./func-palavra.js",
  "./jogo-versiculo.js",
  "./jogo-caca-palavras.js",
  "./jogo-linha-do-tempo.js",
  "./visual-inicio.js",
  "./telas-grandes.js",
  "./diario.js",
  "./img/logo-topo.webp",
  "./fonte-baloo2.woff2",
  "./fonte-nunito.woff2",
  "./fonte-literata.woff2",
  "./fonte-outfit.woff2",
  './jogo.js',
  './img/genesis.webp',
  './img/eden.webp',
  './img/arca.webp',
  './img/jose.webp',
  './img/exodo.webp',
  './img/sarca.webp',
  './img/travessia.webp',
  './img/tabernaculo.webp',
  './perguntas/genesis.js',
  './perguntas/exodo.js',
  './perguntas/mateus.js',
  './img/mateus.webp',
  './perguntas/marcos.js',
  './img/marcos.webp',
  './img/batismo.webp',
  './img/semeador.webp',
  './img/vive.webp',
  './perguntas/lucas.js',
  './img/lucas.webp',
  './img/pastores.webp',
  './img/samaritano.webp',
  './img/emaus.webp',
  './perguntas/levitico.js',
  './img/levitico.webp',
  './img/ofertas.webp',
  './img/sacerdote.webp',
  './img/jubileu.webp',
  './perguntas/numeros.js',
  './img/numeros.webp',
  './img/acampamento.webp',
  './img/espias.webp',
  './img/jordao.webp',
  './perguntas/deuteronomio.js',
  './img/deuteronomio.webp',
  './img/moises.webp',
  './img/tabuas.webp',
  './img/nebo.webp',
  './img/boneco-menino.webp',
  './img/boneco-menina.webp',
  './img/boneco-menina-apocalipse.webp',
  './img/boneco-menina-cartas.webp',
  './img/boneco-menina-daniel.webp',
  './img/boneco-menina-genesis.webp',
  './img/boneco-menina-jonas.webp',
  './img/boneco-menina-josue.webp',
  './img/boneco-menina-juizes.webp',
  './img/boneco-menina-levitico.webp',
  './img/boneco-menina-moises.webp',
  './img/boneco-menina-pescador.webp',
  './img/boneco-menina-profeta.webp',
  './img/boneco-menina-rei.webp',
  './img/boneco-menina-rute.webp',
  './img/boneco-menina-salmos.webp',
  './img/boneco-menino-apocalipse.webp',
  './img/boneco-menino-cartas.webp',
  './img/boneco-menino-daniel.webp',
  './img/boneco-menino-genesis.webp',
  './img/boneco-menino-jonas.webp',
  './img/boneco-menino-josue.webp',
  './img/boneco-menino-juizes.webp',
  './img/boneco-menino-levitico.webp',
  './img/boneco-menino-moises.webp',
  './img/boneco-menino-pescador.webp',
  './img/boneco-menino-profeta.webp',
  './img/boneco-menino-rei.webp',
  './img/boneco-menino-salmos.webp',
  './img/salmos1.webp',
  './img/salmos2.webp',
  './img/salmos3.webp',
  './img/sl-pastor.webp',
  './img/sl-arvore.webp',
  './img/sl-ceus.webp',
  './img/sl-sede.webp',
  './img/sl-refugio.webp',
  './img/sl-coracao.webp',
  './img/sl-lampada.webp',
  './img/sl-subida.webp',
  './img/sl-aleluia.webp',
  './perguntas/salmos.js',
  './perguntas/josue.js',
  './img/josue.webp',
  './img/josue-1.webp',
  './img/josue-2.webp',
  './img/josue-3.webp',
  './perguntas/juizes-rute.js',
  './img/juizes-rute.webp',
  './img/juizes-rute-1.webp',
  './img/juizes-rute-2.webp',
  './img/juizes-rute-3.webp',
  './perguntas/1samuel.js',
  './img/1samuel.webp',
  './img/1samuel-1.webp',
  './img/1samuel-2.webp',
  './img/1samuel-3.webp',
  './perguntas/2samuel.js',
  './img/2samuel.webp',
  './img/2samuel-1.webp',
  './img/2samuel-2.webp',
  './img/2samuel-3.webp',
  './perguntas/1reis.js',
  './img/1reis.webp',
  './img/1reis-1.webp',
  './img/1reis-2.webp',
  './img/1reis-3.webp',
  './perguntas/2reis.js',
  './img/2reis.webp',
  './img/2reis-1.webp',
  './img/2reis-2.webp',
  './img/2reis-3.webp',
  './perguntas/1cronicas.js',
  './img/1cronicas.webp',
  './img/1cronicas-1.webp',
  './img/1cronicas-2.webp',
  './img/1cronicas-3.webp',
  './perguntas/2cronicas.js',
  './img/2cronicas.webp',
  './img/2cronicas-1.webp',
  './img/2cronicas-2.webp',
  './img/2cronicas-3.webp',
  './perguntas/esdras-neemias-ester.js',
  './img/esdras-neemias-ester.webp',
  './img/esdras-neemias-ester-1.webp',
  './img/esdras-neemias-ester-2.webp',
  './img/esdras-neemias-ester-3.webp',
  './perguntas/jo.js',
  './img/jo.webp',
  './img/jo-1.webp',
  './img/jo-2.webp',
  './img/jo-3.webp',
  './perguntas/proverbios.js',
  './img/proverbios.webp',
  './img/proverbios-1.webp',
  './img/proverbios-2.webp',
  './img/proverbios-3.webp',
  './perguntas/eclesiastes-cantares.js',
  './img/eclesiastes-cantares.webp',
  './img/eclesiastes-cantares-1.webp',
  './img/eclesiastes-cantares-2.webp',
  './img/eclesiastes-cantares-3.webp',
  './perguntas/jeremias.js',
  './img/jeremias.webp',
  './img/jeremias-1.webp',
  './img/jeremias-2.webp',
  './img/jeremias-3.webp',
  './perguntas/isaias.js',
  './img/isaias.webp',
  './img/isaias-mapa2.webp',
  './img/isaias-1.webp',
  './img/isaias-2.webp',
  './img/isaias-3.webp',
  './img/isaias-4.webp',
  './img/isaias-5.webp',
  './img/isaias-6.webp',
  './perguntas/lamentacoes-daniel.js',
  './img/lamentacoes-daniel.webp',
  './img/lamentacoes-daniel-1.webp',
  './img/lamentacoes-daniel-2.webp',
  './img/lamentacoes-daniel-3.webp',
  './perguntas/ezequiel.js',
  './img/ezequiel.webp',
  './img/ezequiel-1.webp',
  './img/ezequiel-2.webp',
  './img/ezequiel-3.webp',
  './perguntas/profetas1.js',
  './img/profetas1.webp',
  './img/profetas1-1.webp',
  './img/profetas1-2.webp',
  './img/profetas1-3.webp',
  './perguntas/profetas2.js',
  './img/profetas2.webp',
  './img/profetas2-1.webp',
  './img/profetas2-2.webp',
  './img/profetas2-3.webp',
  './perguntas/joao.js',
  './img/joao.webp',
  './img/joao-1.webp',
  './img/joao-2.webp',
  './img/joao-3.webp',
  './perguntas/atos.js',
  './img/atos.webp',
  './img/atos-1.webp',
  './img/atos-2.webp',
  './img/atos-3.webp',
  './perguntas/romanos.js',
  './img/romanos.webp',
  './img/romanos-1.webp',
  './img/romanos-2.webp',
  './img/romanos-3.webp',
  './perguntas/corintios.js',
  './img/corintios.webp',
  './img/corintios-1.webp',
  './img/corintios-2.webp',
  './img/corintios-3.webp',
  './perguntas/cartas1.js',
  './img/cartas1.webp',
  './img/cartas1-1.webp',
  './img/cartas1-2.webp',
  './img/cartas1-3.webp',
  './perguntas/cartas2.js',
  './img/cartas2.webp',
  './img/cartas2-1.webp',
  './img/cartas2-2.webp',
  './img/cartas2-3.webp',
  './perguntas/cartas3.js',
  './img/cartas3.webp',
  './img/cartas3-1.webp',
  './img/cartas3-2.webp',
  './img/cartas3-3.webp',
  './perguntas/apocalipse.js',
  './img/apocalipse.webp',
  './img/apocalipse-1.webp',
  './img/apocalipse-2.webp',
  './img/apocalipse-3.webp',
  './img/quem-noe.webp',
  './img/quem-rebeca.webp',
  './img/quem-josue.webp',
  './img/quem-mefibosete.webp',
  './img/quem-jeremias.webp',
  './img/quem-joao-batista.webp',
  './img/quem-marta.webp',
  './img/quem-lazaro.webp',
  './img/quem-paulo.webp',
  './img/quem-abraao.webp',
  './img/quem-amos.webp',
  './img/quem-ana.webp',
  './img/quem-apolo.webp',
  './img/quem-arao.webp',
  './img/quem-balaao.webp',
  './img/quem-bartimeu.webp',
  './img/quem-baruque.webp',
  './img/quem-calebe.webp',
  './img/quem-debora.webp',
  './img/quem-ebede-meleque.webp',
  './img/quem-eliseu.webp',
  './img/quem-epafrodito.webp',
  './img/quem-esdras.webp',
  './img/quem-estevao.webp',
  './img/quem-ezequias.webp',
  './img/quem-gideao.webp',
  './img/quem-habacuque.webp',
  './img/quem-isabel.webp',
  './img/quem-jonatas.webp',
  './img/quem-jose-nazare.webp',
  './img/quem-lidia.webp',
  './img/quem-maria-madalena.webp',
  './img/quem-maria.webp',
  './img/quem-mateus.webp',
  './img/quem-miria.webp',
  './img/quem-naama.webp',
  './img/quem-nabucodonosor.webp',
  './img/quem-nata.webp',
  './img/quem-nicodemos.webp',
  './img/quem-pedro.webp',
  './img/quem-priscila.webp',
  './img/quem-raabe.webp',
  './img/quem-tito.webp',
  './img/quem-tome.webp',
  './img/quem-zaqueu.webp',
  './img/nascimento.webp',
  './img/milagres.webp',
  './img/ressuscitou.webp',
  "./manifest.json",
  "./logo-e-192.png",
  "./logo-e-512.png",
  "./logo-e-maskable-192.png",
  "./logo-e-maskable-512.png",
  "./data/arc.json",
  "./data/nvi.json"
];

// Baixa em pequenos grupos e só baixa de novo o que mudou no servidor.
// Se algo falhar, a versão nova não entra e a cópia antiga continua valendo; na próxima abertura ele continua de onde parou.
async function instalar() {
  const cache = await caches.open(CACHE_NAME);
  const fila = ASSETS.slice();
  let falhou = false;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (fila.length) {
      const u = fila.shift();
      try {
        if (await cache.match(u)) continue;
        const res = await fetch(new Request(u, { cache: "no-cache" }));
        if (!res.ok) throw 0;
        await cache.put(u, res);
      } catch (e) { falhou = true; }
    }
  }));
  if (falhou) throw new Error("instalação incompleta");
}
self.addEventListener("install", (e) => {
  e.waitUntil(instalar());
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Página e código: busca primeiro na internet; sem internet, usa a cópia salva.
// Imagens e textos: usa a cópia salva.
let lentaAte = 0; // a internet acabou de demorar: os proximos arquivos saem direto da copia, sem esperar de novo
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const codigo = url.origin === location.origin &&
    (req.mode === "navigate" || /\.(js|html)$/.test(url.pathname));
  if (!codigo) {
    e.respondWith(caches.match(req).then((c) => c || fetch(req)));
    return;
  }
  // sem internet, ou se ela demorar mais de 3 segundos, usa a copia salva
  const chave = url.origin + url.pathname; // sem o "?...": links do Facebook chegam com ?fbclid= e nao achavam a copia
  let copia, veio = false;
  const rede = fetch(req.url, { cache: "no-cache" }).then((res) => {
    veio = true;
    if (res.ok) copia = res.clone();
    return res;
  });
  e.waitUntil(rede.then(() => copia && caches.open(CACHE_NAME).then((c) => c.put(chave, copia))).catch(() => {}));
  e.respondWith((async () => {
    const salvo = await caches.match(chave).catch(() => undefined);
    if (!salvo) return rede;
    if (Date.now() < lentaAte) return salvo;
    return Promise.race([
      rede.then((r) => r.ok ? r : salvo).catch(() => salvo), // servidor com erro: melhor a copia do que a pagina de erro
      new Promise((pronto) => setTimeout(() => { if (!veio) lentaAte = Date.now() + 15000; pronto(salvo); }, 3000))
    ]);
  })());
});

self.addEventListener("push", (e) => {
  e.waitUntil(self.registration.showNotification("Luz Diária", {
    body: "É hora da sua leitura bíblica 📖",
    icon: "./logo-e-192.png",
    tag: "leitura"
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then((l) => l[0] ? l[0].focus() : clients.openWindow("./")));
});

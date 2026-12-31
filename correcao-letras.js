// Conserto: o index.html espera as letras do Google antes de mostrar a tela. Com internet ruim, o app abre em branco.
// Nenhuma tela usa essas letras; só a imagem de compartilhar versículo. Aqui elas passam a vir dos arquivos do próprio app.
// No app de verdade, junto com isto: apagar as 3 linhas <link> de fonts.googleapis.com e fonts.gstatic.com do index.html
// (na prévia, quem tira essas linhas é o carregar.js, porque elas são lidas antes deste arquivo).
(function(){
var st=document.createElement("style");
st.textContent='@font-face{font-family:Lora;src:url(./fonte-literata.woff2) format("woff2");font-weight:400 700}@font-face{font-family:"Plus Jakarta Sans";src:url(./fonte-nunito.woff2) format("woff2");font-weight:500 800}';
document.head.appendChild(st);
})();

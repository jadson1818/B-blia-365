// Conserto: quando faltava um capítulo, o app procurava em bible-api.com, que tirou a tradução "almeida" (responde erro 404).
// A reserva passa a ser o próprio arquivo do app: pega o capítulo em data/arc.json ou data/nvi.json.
(function(){
var arquivos={};
fetchOnlineChapter=function(livro,cap,ver){
  if(ver!=="ARC"&&ver!=="NVI")return Promise.reject(new Error("sem arquivo"));
  arquivos[ver]=arquivos[ver]||fetch("./data/"+ver.toLowerCase()+".json").then(function(r){if(!r.ok)throw new Error("http");return r.json();});
  return arquivos[ver].then(function(d){
    var v=d.books&&d.books[livro]&&d.books[livro][cap];if(!v)throw new Error("vazio");
    return {key:makeChapterKey(ver,livro,cap),version:ver,book:livro,chapter:cap,verses:v,source:"Arquivo do app"};
  }).catch(function(e){delete arquivos[ver];throw e;});
};
})();

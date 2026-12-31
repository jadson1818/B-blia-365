// Conserto: no plano Misto o título dizia "Gênesis 16 – Salmos 8", como se fosse para ler tudo entre os dois.
// Quando os capítulos não são seguidos, escreve cada trecho: "Gênesis 16, Mateus 8 e Salmos 8".
(function(){
var antigo=groupTitle;
function seguidos(a,b){return a[0]===b[0]?b[1]===a[1]+1:b[0]===a[0]+1&&b[1]===1&&a[1]===B[a[0]][1];}
groupTitle=function(lista){
  if(lista.every(function(c,i){return !i||seguidos(lista[i-1],c);}))return antigo(lista);
  var t=[];
  lista.forEach(function(c){var u=t[t.length-1];if(u&&u[0]===c[0]&&u[2]+1===c[1])u[2]=c[1];else t.push([c[0],c[1],c[1]]);});
  return t.map(function(x){return B[x[0]][0]+" "+x[1]+(x[2]>x[1]?"–"+x[2]:"");}).join(", ").replace(/, ([^,]*)$/," e $1");
};
})();

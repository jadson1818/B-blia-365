// Pede ao navegador para não apagar o progresso quando o celular ficar sem espaço.
// Hoje o app só pede isso para quem faz a cópia de segurança. Aqui o pedido vem no fim da leitura do dia, uma vez por abertura do app.
(function(){
var pediu=false,ler=renderPlay;
renderPlay=function(){
  var r=ler.apply(this,arguments);
  if(!pediu&&S.L.length&&S.i>=S.L.length&&navigator.storage&&navigator.storage.persist){
    pediu=true;navigator.storage.persist().catch(function(){});
  }
  return r;
};
})();

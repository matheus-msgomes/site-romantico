const botao = document.getElementById("botaoCarta");
const envelope = document.getElementById("envelope");

botao.onclick = function(){
    envelope.classList.toggle("aberto");
}
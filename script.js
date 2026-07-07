function abrirLivro(){

document.getElementById("livro").classList.add("aberto");

setTimeout(function(){

document.querySelector(".apresentacao").style.display="block";
document.querySelector(".poesias").style.display="block";
document.querySelector(".frase").style.display="block";

},1200);

}

const frases=[

"O amor continua existindo, mesmo quando poucos escolhem demonstrá-lo.",

"Quem ama permanece.",

"O amor verdadeiro não grita, ele acolhe.",

"Amar também é escolher ficar.",

"O coração lembra daquilo que foi verdadeiro."

];

function trocarFrase(){

let numero=Math.floor(Math.random()*frases.length);

document.getElementById("frase-poetica").innerHTML=frases[numero];

}
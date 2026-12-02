const titulo = document.getElementById("titulo");
const botaoTitulo = document.getElementById("botaoTitulo");
const botaoCorFundo = document.getElementById("botaoCorFundo");
const novoTitulo = document.getElementById("novoTitulo");

function alteraTitulo() {
    titulo.textContent = novoTitulo.value.trim() || "Meu titulo";
}

function alteraCorFundo() {
    const vermelho = Math.floor(Math.random() * 256);
    const verde = Math.floor(Math.random() * 256);
    const azul = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = `rgb(${vermelho}, ${verde}, ${azul})`;
}

botaoTitulo.addEventListener("click", alteraTitulo);
botaoCorFundo.addEventListener("click", alteraCorFundo);
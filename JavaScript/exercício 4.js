const formPalavra = document.getElementById("formPalavra");
const campoPalavra = document.getElementById("palavra");
const listaPalavras = document.getElementById("listaPalavras");

formPalavra.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const palavra = campoPalavra.value.trim();
    if (!palavra) {
        return;
    }

    const item = document.createElement("li");
    const texto = document.createElement("span");
    const botaoRemover = document.createElement("button");

    texto.textContent = palavra;
    botaoRemover.type = "button";
    botaoRemover.textContent = "X";
    botaoRemover.setAttribute("aria-label", `Remover ${palavra}`);
    botaoRemover.addEventListener("click", () => item.remove());

    item.append(texto, " ", botaoRemover);
    listaPalavras.append(item);
    campoPalavra.value = "";
    campoPalavra.focus();
});

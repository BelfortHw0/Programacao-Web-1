function somarNumeros() {
  // Guarda os números informados pelo usuário.
  const valores = [];
  let entrada;

  // Continua solicitando valores até o usuário digitar "s".
  while (true) {
    entrada = window.prompt("Digite um número ou 's' para parar: ");

    // O cancelamento da janela também encerra a entrada de valores.
    if (entrada === null || entrada.trim().toLowerCase() === "s") {
      break;
    }

    // Converte a entrada para número e rejeita valores inválidos.
    const numero = Number(entrada);
    if (!Number.isFinite(numero)) {
      window.alert("Digite um número válido ou 's' para parar.");
      continue;
    }

    // Armazena o número para somá-lo ao final.
    valores.push(numero);
  }

  // Soma todos os valores do array, começando por zero.
  const resultado = valores.reduce((soma, numero) => soma + numero, 0);
  window.alert("O resultado da soma é " + resultado);
}

// Inicia o exercício.
somarNumeros();
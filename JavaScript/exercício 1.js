function somarNumeros() {
  const numero1 = parseInt(window.prompt("Digite o primeiro número: "), 10);
  const numero2 = parseInt(window.prompt("Digite o segundo número: "), 10);

  const resultado = numero1 + numero2;

  window.alert("O resultado da soma é " + resultado);
}

somarNumeros();
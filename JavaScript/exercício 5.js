const formLogin = document.getElementById("formLogin");
const mensagemLogin = document.getElementById("mensagemLogin");
const camposObrigatorios = [
    {
        campo: document.getElementById("email"),
        mensagem: document.getElementById("mensagemEmail"),
        nome: "e-mail",
    },
    {
        campo: document.getElementById("senha"),
        mensagem: document.getElementById("mensagemSenha"),
        nome: "senha",
    },
];

formLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let camposPreenchidos = true;
    mensagemLogin.textContent = "";

    for (const { campo, mensagem, nome } of camposObrigatorios) {
        const vazio = campo.value.trim() === "";
        if (vazio) {
            camposPreenchidos = false;
        }

        campo.style.borderColor = vazio ? "red" : "";
        mensagem.textContent = vazio ? `O campo ${nome} deve ser preenchido.` : "";
        mensagem.style.color = vazio ? "red" : "";
    }

    if (camposPreenchidos) {
        mensagemLogin.textContent = "Login feito com sucesso!";
    }
});

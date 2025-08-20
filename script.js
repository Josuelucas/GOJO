let placarjogador = 0;
let placarcomputador = 0;

function play(EscolhaJogador) {
    const choices = ["Pedra", "Papel", "Tesoura"];
    const EscolhaComputador = choices[Math.floor(Math.random() * choices.length)];

    document.getElementById("Computador-placar").innerText = "Computador: " + EscolhaComputador;

    let resultado = "";

    if (EscolhaJogador === EscolhaComputador) {
        resultado = "Empate!";
    } else if (
        (EscolhaJogador === "Pedra" && EscolhaComputador === "Tesoura") ||
        (EscolhaJogador === "Papel" && EscolhaComputador === "Pedra") ||
        (EscolhaJogador === "Tesoura" && EscolhaComputador === "Papel")
    ) {
        resultado = "Você ganhou!";
        placarjogador++;
    } else {
        resultado = "Você perdeu!";
        placarcomputador++;
    }

    document.getElementById("resultado").innerText = resultado;
    document.getElementById("Jogador-placar").innerText = placarjogador;
    document.getElementById("Computador-placar").innerText = placarcomputador;
}
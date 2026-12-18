
// Animação do texto
const textoAnimado = document.querySelector("#texto-animado");

const palavras = [
    "Desenvolvedor web",
    "Estudante de Ciência da Computação",
    "Futuro desenvolvedor Front-end"
];

let indicePalavra = 0;
let indiceLetra = 0;
let apagando = false;

function animarTexto() {
    const palavraAtual = palavras[indicePalavra];

    if (apagando) {
        indiceLetra--;
    } else {
        indiceLetra++;
    }

    textoAnimado.textContent = palavraAtual.substring(0, indiceLetra);

    let velocidade = apagando ? 45 : 90;

    if (!apagando && indiceLetra === palavraAtual.length) {
        velocidade = 1500;
        apagando = true;
    } else if (apagando && indiceLetra === 0) {
        apagando = false;
        indicePalavra = (indicePalavra + 1) % palavras.length;
        velocidade = 400;
    }

    setTimeout(animarTexto, velocidade);
}

animarTexto();

// Barra de progresso da página

const barraProgresso = document.querySelector(".progresso");

function atualizarProgresso() {
    const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight;

    const rolagem = window.scrollY;

    if (rolagem <= 20 || alturaTotal <= 0) {
        barraProgresso.style.transform = "scaleX(0)";
        barraProgresso.classList.remove("ativo");
        return;
    }

    const progresso = rolagem / alturaTotal;

    barraProgresso.style.transform = `scaleX(${progresso})`;
    barraProgresso.classList.add("ativo");
}
window.addEventListener("scroll", atualizarProgresso);

atualizarProgresso();

console.log(
    "%cDesenvolvido por Carlos Santos",
    "color: #a855f7; font-size: 18px; font-weight: bold;"
);

console.log("GitHub: https://github.com/Carlos0Santos/portfolio");
console.log("Linkedin: https://www.linkedin.com/in/carlos-santos-5b6924436/")
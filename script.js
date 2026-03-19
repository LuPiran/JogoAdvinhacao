const MAX_TENTATIVAS = 10;

let numeroSecreto = null;
let tentativasRestantes = MAX_TENTATIVAS;
let jogoFinalizado = false;

const mensagemEl = document.getElementById("mensagem");
const tentativasEl = document.getElementById("tentativasRestantes");
const tentativasMaxEl = document.getElementById("tentativasMax");
const palpiteInput = document.getElementById("palpite");
const form = document.getElementById("jogoForm");
const reiniciarBtn = document.getElementById("reiniciar");

const gerarNumeroSecreto = () => Math.floor(Math.random() * 100) + 1;

const setMensagem = (texto, tipo) => {
  mensagemEl.textContent = texto;
  mensagemEl.classList.toggle("success", tipo === "success");
  mensagemEl.classList.toggle("error", tipo === "error");
};

const atualizarTentativas = () => {
  tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;
};

const finalizarJogo = (texto, tipo) => {
  setMensagem(texto, tipo);
  palpiteInput.disabled = true;
  reiniciarBtn.disabled = false;
  jogoFinalizado = true;
};

const reiniciarJogo = () => {
  numeroSecreto = gerarNumeroSecreto();
  tentativasRestantes = MAX_TENTATIVAS;
  jogoFinalizado = false;

  palpiteInput.disabled = false;
  palpiteInput.value = "";
  palpiteInput.focus();

  setMensagem("Faça um palpite para começar!", "");
  atualizarTentativas();
  reiniciarBtn.disabled = true;
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (jogoFinalizado) return;

  const palpite = parseInt(palpiteInput.value, 10);

  if (Number.isNaN(palpite) || palpite < 1 || palpite > 100) {
    setMensagem("Digite um número entre 1 e 100.", "error");
    palpiteInput.focus();
    return;
  }

  tentativasRestantes -= 1;

  if (palpite === numeroSecreto) {
    finalizarJogo("Você acertou! 🎉", "success");
    return;
  }

  if (tentativasRestantes <= 0) {
    finalizarJogo(
      `Você perdeu! O número secreto era ${numeroSecreto}.`,
      "error",
    );
    return;
  }

  const dica = palpite < numeroSecreto ? "maior" : "menor";
  setMensagem(`O número secreto é ${dica}. Tente novamente.`, "error");
  atualizarTentativas();
  palpiteInput.select();
});

reiniciarBtn.addEventListener("click", () => reiniciarJogo());

// Inicialização
tentativasMaxEl.textContent = MAX_TENTATIVAS;
reiniciarBtn.disabled = true;
reiniciarJogo();

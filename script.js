const iniciar_cronometro = document.getElementById("iniciar_cronometro");
const pausar_cronometro = document.getElementById("pausar_cronometro");
const zerar_cronometro = document.getElementById("zerar_cronometro");
const segundos = document.getElementById("segundos");
const minutos = document.getElementById("minutos");
const horas = document.getElementById("horas");
let intervalId;

function contar() {
  let valorAtualSegundos = parseInt(segundos.textContent);
  let valorAtualMinutos = parseInt(minutos.textContent);
  let valorAtualHoras = parseInt(horas.textContent);

  if (segundos.textContent < 60) {
    segundos.textContent = parseInt(valorAtualSegundos + 1);
  } else if (minutos.textContent < 60) {
    segundos.textContent = 0;
    valorAtualSegundos = 0;
    minutos.textContent = parseInt(valorAtualMinutos + 1);
  } else {
    valorAtualSegundos = 0;
    valorAtualMinutos = 0;
    horas.textContent = parseInt(valorAtualHoras + 1);
  }
}

function comecar_contar() {
  if (!intervalId) {
    intervalId = setInterval(contar, 1000);
  }
}

function parar() {
  clearInterval(intervalId);
  intervalId = null;
}

function zerar() {
  clearInterval(intervalId);
  intervalId = null;
  segundos.textContent = '00';
  minutos.textContent = '00';
  horas.textContent = '00';
}

iniciar_cronometro.addEventListener("click", comecar_contar);
pausar_cronometro.addEventListener("click", parar);
zerar_cronometro.addEventListener("click", zerar);

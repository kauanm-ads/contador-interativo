let contador = 0;

const numero = document.getElementById("numero");
const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const zerar = document.getElementById("zerar");

function atualizarTela() {
  numero.textContent = contador;

  if (contador > 0) {
    numero.style.color = "green";
  } else if (contador < 0) {
    numero.style.color = "red";
  } else {
    numero.style.color = "black";
  }
}

inc.addEventListener("click", () => {
  contador++;
  atualizarTela();
});

dec.addEventListener("click", () => {
  contador--;
  atualizarTela();
});

zerar.addEventListener("click", () => {
  contador = 0;
  atualizarTela();
});
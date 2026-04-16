const entrada = document.getElementById("entrada");
const saida = document.getElementById("saida");

const btnConverter = document.getElementById("btnConverter");
const btnLimpar = document.getElementById("btnLimpar");
const btnCopiar = document.getElementById("btnCopiar");

const countEntrada = document.getElementById("countEntrada");
const countSaida = document.getElementById("countSaida");

function atualizarContadores() {

countEntrada.textContent = entrada.value.length;
countSaida.textContent = saida.value.length;

}

entrada.addEventListener("input", atualizarContadores);

btnConverter.addEventListener("click", () => {

let texto = entrada.value;

let convertido = texto.replace(/\s+/g, '');

saida.value = convertido;

atualizarContadores();

});

btnLimpar.addEventListener("click", () => {

entrada.value = "";
saida.value = "";

atualizarContadores();

});

btnCopiar.addEventListener("click", () => {

saida.select();
document.execCommand("copy");

btnCopiar.innerText = "Copiado!";

setTimeout(() => {
btnCopiar.innerText = "Copiar resultado";
}, 2000);

});
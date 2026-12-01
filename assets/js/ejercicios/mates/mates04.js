import { multiplicar, potencia, PI, raizCuadrada, restar, sumar, dividir } from "../comun/calculos.js";
function calcularAreaCircunferencia() {
    let radio = Number(document.querySelector("#radioCircunferencia").value);
    let message = "El resultado es ";
    let resultado = 0;

    resultado = multiplicar(2, multiplicar(PI, radio));

    message += resultado;

    document.querySelector("#mates-04").textContent = message;
}

function pedirRadioCircunferencia() {
    let formulario = document.querySelector("#formCircunferencia");

    formulario.addEventListener("submit", (evento) => {
        // evita que el formulario recargue la página
        evento.preventDefault();
        calcularAreaCircunferencia();
    });
    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-04").textContent = "";
    });
}
export function iniciar() {
    pedirRadioCircunferencia();
}

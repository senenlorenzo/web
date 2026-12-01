import { multiplicar, potencia, PI, raizCuadrada, restar, sumar, dividir } from "../comun/calculos.js";

function calcularEcuacionDeSegundoGrado() {
    let a = Number(document.querySelector("#ecuacionA").value);
    let b = Number(document.querySelector("#ecuacionB").value);
    let c = Number(document.querySelector("#ecuacionC").value);
    let message = "El resultado es ";
    let denominador = multiplicar(2, a);
    let resultado = 0;
    let bb = potencia(b, 2);
    let cuatroAC = multiplicar(4, multiplicar(a, c));
    let resta = restar(bb, cuatroAC);
    let raiz = raizCuadrada(resta);
    let d1 = multiplicar(-1, b);
    let numerador = sumar(d1, raiz);

    resultado = dividir(numerador, denominador);
    message += resultado;

    document.querySelector("#mates-03").textContent = message;
}

function pedirEcuacionSegundoGrado() {
    let formulario = document.querySelector("#formEcuacionSegundoGrado");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularEcuacionDeSegundoGrado();
    });

    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-03").textContent = "";
    });
}
export function iniciar() {
    pedirEcuacionSegundoGrado();
}

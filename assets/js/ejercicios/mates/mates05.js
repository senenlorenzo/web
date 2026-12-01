import { multiplicar, potencia, PI, raizCuadrada, restar, sumar, dividir } from "../comun/calculos.js";

function calcularInteresCompuesto() {
    let p = Number(document.querySelector("#capitalInicial").value);
    let r = Number(document.querySelector("#tipoInteres").value);
    let t = Number(document.querySelector("#tiempo").value);
    let message = "El resultado es ";
    let resultado = 0;
    let suma = sumar(1, r);
    let elevado = potencia(suma, t);
    resultado = multiplicar(p, elevado);
    message += resultado.toFixed(2);

    document.querySelector("#mates-05").textContent = message;
}

function pedirDatosInteresCompuesto() {
    let formulario = document.querySelector("#formInteresCompuesto");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularInteresCompuesto();
    });

    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-05").textContent = "";
    });
}
export function iniciar() {
    pedirDatosInteresCompuesto();
}

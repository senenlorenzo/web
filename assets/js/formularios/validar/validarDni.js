import { leer, estaVacio, longitudCorrecta, calcularMinimo, calcularMaximo, crearMensajeLongitud, separarDni, calcularLetraDni } from "./utils.js";
/**
 * Valida un DNI (12345678Z) o un NIE (X1234567L).
 *
 * Comprueba, en este orden:
 * 1. si está vacío: error si el campo es obligatorio; correcto si es opcional;
 * 2. que tenga 9 caracteres (minlength y maxlength del HTML);
 * 3. que tenga la forma de un DNI (8 números y una letra) o de un NIE
 *    (X, Y o Z, 7 números y una letra);
 * 4. que la letra sea la que corresponde al número (módulo 23).
 *
 * Las minúsculas se aceptan: "12345678z" se comprueba como "12345678Z".
 *
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {string} El mensaje del primer error, o "" si el campo es correcto.
 * @example
 * // campo.value = "12345678Z"
 * validarDni(campo); // ""
 * // campo.value = "X1234567L"
 * validarDni(campo); // ""
 * // campo.value = "12345678A"
 * validarDni(campo); // "la letra no corresponde a ese número: revisa el número y la letra"
 */

export function validarDni(campo) {
    const texto = leer(campo);
    const minimo = calcularMinimo(campo);
    const maximo = calcularMaximo(campo);
    let partes;

    if (campo.required && estaVacio(texto)) {
        return "campo obligatorio";
    }

    if (estaVacio(texto)) {
        return ""; // opcional y vacío: no hay nada más que comprobar
    }

    if (!longitudCorrecta(texto, minimo, maximo)) {
        return crearMensajeLongitud(minimo, maximo);
    }

    partes = separarDni(texto);
    if (partes === null) {
        return "debe ser un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra)";
    }
    if (partes.letra !== calcularLetraDni(partes.numero)) {
        return "la letra no corresponde a ese número: revisa el número y la letra";
    }

    return "";
}

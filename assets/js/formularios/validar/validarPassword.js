/**
 * @file validarPassword.js
 * Regla de validación de una contraseña.
 *
 * Este archivo solo dice QUÉ es un valor correcto: tiene una sola función,
 * que devuelve el mensaje de error o "" si el valor es correcto.
 * No sabe nada del id ni de la clase del campo: qué campos se validan con
 * esta función lo decide la tabla VALIDACIONES de inscripcion.js.
 *
 * Es un módulo (se carga con type="module" o con import): funciona siempre
 * en modo estricto, así que no hace falta escribir "use strict".
 */

import { leer, estaVacio, longitudCorrecta, calcularMinimo, calcularMaximo, crearMensajeLongitud, PATRON_ESPECIAL, PATRON_MAYUSCULA, PATRON_MINUSCULA, PATRON_NUMERO } from "./utils.js";

/**
 * Valida una contraseña.
 *
 * Comprueba, en este orden:
 * 1. si está vacía: error si el campo es obligatorio; correcto si es opcional;
 * 2. que la longitud esté entre minlength y maxlength del campo (los límites
 *    por defecto los decide calcularMinimo/calcularMaximo de utils.js);
 * 3. que tenga al menos una letra mayúscula;
 * 4. que tenga al menos una letra minúscula;
 * 5. que tenga al menos un número;
 * 6. que tenga al menos un carácter especial.
 *
 * Se detiene en el primer error encontrado, de modo que solo devuelve un
 * mensaje cada vez, aunque la contraseña incumpla varias reglas.
 *
 * Comprueba la composición de la contraseña, no su fortaleza real (no
 * detecta contraseñas comunes como "Abc12345!").
 *
 * @param {HTMLInputElement} campo - Campo del formulario que contiene la contraseña.
 * @returns {string} El mensaje del primer error, o "" si el campo es correcto.
 * @example
 * // campo.required = true, campo.value = ""
 * validarPassword(campo); // "campo obligatorio"
 *
 * // campo.value = "abc123!"
 * validarPassword(campo); // "debe tener almenos una mayuscula"
 *
 * // campo.value = "Abcdef1!"
 * validarPassword(campo); // ""
 */
export function validarPassword(campo) {
    const texto = leer(campo);
    const minimo = calcularMinimo(campo);
    const maximo = calcularMaximo(campo);

    if (campo.required && estaVacio(texto)) {
        return "campo obligatorio";
    }

    if (estaVacio(texto)) {
        return ""; // opcional y vacío: no hay nada más que comprobar
    }

    if (!longitudCorrecta(texto, minimo, maximo)) {
        return crearMensajeLongitud(minimo, maximo);
    }

    if (!PATRON_MAYUSCULA.test(texto)) {
        return "debe tener almenos una mayuscula";
    }
    if (!PATRON_MINUSCULA.test(texto)) {
        return "debe tener almenos una minuscula";
    }
    if (!PATRON_NUMERO.test(texto)) {
        return "debe tener almenos un numero";
    }
    if (!PATRON_ESPECIAL.test(texto)) {
        return "debe tener almenos un caracter especial";
    }

    return "";
}

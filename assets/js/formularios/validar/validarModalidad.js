import { estaVacio } from "./utils.js";
export const NIVEL_AVANZADO = "2";
export const MODALIDAD_TELEFORMACION = "3";
export function leerNivel(formulario) {
    console.log(formulario);
    const marcado = formulario.querySelector(`input[name="nivel"]:checked`);
    console.log(marcado);
    if (marcado === null) {
        return "";
    }
    return marcado.value;
}
export function validarModalidad(campo) {
    console.log(campo);
    const nivel = leerNivel(campo.form);
    console.log(nivel);
    const modalidad = campo.value;
    console.log(modalidad);
    if (estaVacio(nivel)) {
        return "Elige antes tu nivel de conocimientos";
    }
    if (campo.required && estaVacio(modalidad)) {
        return "Campo obligatorio";
    }
    if (nivel === NIVEL_AVANZADO && modalidad === MODALIDAD_TELEFORMACION) {
        return "con nivel avanzado no se puede elegir teleformacion";
    }
    return "";
}

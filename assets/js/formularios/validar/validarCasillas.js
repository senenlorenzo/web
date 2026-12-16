export function validarCasillas(campo) {
    const esObligatorio = "required" in campo.dataset;
    const marcadas = campo.querySelectorAll('input[type="checkbox"]:checked').length;

    if (esObligatorio && marcadas === 0) {
        return "marca al menos una opción";
    }

    return "";
}

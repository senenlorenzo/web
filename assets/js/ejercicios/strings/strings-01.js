function generarUsuario({ nombre, apellido }) {
    // elimina los espacios antes y despued de nombre
    const nombreLimpio = nombre.trim();
    const apellidoLimpio = apellido.trim();
    // Captura la primera letra del array nombreLimpio
    const inicialNombre = nombreLimpio.charAt(0);
    const incialApellido = apellidoLimpio.charAt(0);

    const iniciales = `${inicialNombre}.${incialApellido}.`.toUpperCase();
    const apellidoJunto = apellidoLimpio.replaceAll(" ", "");
    const usuario = `${inicialNombre}${apellidoJunto}`.toLowerCase();

    const longitudNombre = usuario.length;
    return { iniciales, usuario, longitudNombre };
}

// Paso 2 Iniciar y buscar el formulario
export function iniciar() {
    const formUsuario = document.querySelector("#formUsuario");
    const salidaUsuario = formUsuario.querySelector("output");
    let message = "";
    // Paso 3 a la escucha de enviar formulario
    formUsuario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const datos = new FormData(formUsuario);
        // Paso 4 Leer los introducido
        const nombre = datos.get("usuarioNombre");
        const apellido = datos.get("usuarioApellido");

        const resultado = generarUsuario({ nombre, apellido });
        message = `Iniciales: ${resultado.iniciales}`;
        message += `|`;
        message += `Usuario: ${resultado.usuario}`;
        message += `|`;
        message += `Longitud: ${resultado.longitudNombre}`;

        salidaUsuario.value = message;
    });
}

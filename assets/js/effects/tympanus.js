// Véase: https://github.com/robin-dela/hover-effect

const imageA1 = "../../assets/img/kuala-lumpur-900px.webp";
const imageA2 = "../../assets/img/chicago-900px.webp";
const displacementImageA = "../../assets/img/chicago-900px.webp";

const imageB1 = "../../assets/img/dome-900px.webp";
const imageB2 = "../../assets/img/blue-sky-900px.webp";
const displacementImageB = "../../assets/img/chicago-900px.webp";

// Proporción de la foto (alto / ancho).
// Sin ella, hover-effect la trata como cuadrada y la deforma

const calcularProporcion = async (ruta) => {
    const foto = new Image();
    foto.src = ruta;
    await foto.decode();
    return foto.naturalHeight / foto.naturalWidth;
};

const crearEfecto = async (selector, image1, image2, displacementImage) => {
    const parent = document.querySelector(selector);
    const imagesRatio = await calcularProporcion(image1);

    // La figura toma la forma de la foto (CSS usa ancho / alto).
    // Antes de crear el efecto, que mide la figura
    parent.style.setProperty("--proporcion", 1 / imagesRatio);

    new hoverEffect({
        parent,
        intensity: 0.3,
        imagesRatio,
        image1,
        image2,
        displacementImage,
    });
};

crearEfecto(".distorsion-1", imageA1, imageA2, displacementImageA);
crearEfecto(".distorsion-2", imageB1, imageB2, displacementImageB);

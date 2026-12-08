    // =====================================================
    // PRODUCTO.JS
    // Página dinámica de productos
    // Usa un solo productos2.html para todos los productos
    // =====================================================

    const PRODUCTOS = {

        gigantografia: {
            id: 1,
            nombre: "Gigantografía",
            categoria: "IMPRESIÓN DE GRAN FORMATO",
            precio: 49.90,
            imagen: "img/productos/gigantografia.jpg",
            tituloQueEs: "GIGANTOGRAFIA",

            descripcion:
                "Impresión de gran formato ideal para publicidad, eventos, negocios, promociones y decoración.",

            queEs:
                "La gigantografía es una impresión de gran formato utilizada para comunicar mensajes de manera visual y llamativa. Es una excelente opción para publicidad, promociones, eventos, negocios, campañas y decoración.",

            queEs2:
                "Podemos adaptar la impresión a las medidas que necesitas y ofrecer diferentes alternativas de materiales y acabados según el uso que tendrá tu proyecto.",

            beneficios: [
                ["📐", "Medidas personalizadas", "Elige el tamaño que necesitas"],
                ["🎨", "Diferentes acabados", "Opciones según tu proyecto"],
                ["🖨️", "Impresión de calidad", "Colores definidos y duraderos"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["📐", "MEDIDAS", "Tamaños personalizados según las necesidades de tu proyecto."],
                ["🎨", "ACABADOS", "Diferentes opciones de acabado para obtener el resultado que buscas."],
                ["🖨️", "IMPRESIÓN", "Impresión de gran formato con excelente definición y color."],
                ["📦", "PRODUCCIÓN", "Elaboramos tu pedido según las especificaciones acordadas."]
            ],

            trabajos: [
                ["img/trabajos/trabajo1.jpg", "Gigantografía"],
                ["img/trabajos/trabajo2.jpg", "Impresión gran formato"],
                ["img/trabajos/trabajo3.jpg", "Publicidad"]
            ],

            video: "videos/gigantografia.mp4"
        },


        sticker: {
            id: 2,
            nombre: "Stickers Personalizados",
            categoria: "PERSONALIZADOS",
            precio: 69.90,
            imagen: "img/productos/sticker.jpg",
            tituloQueEs: "STICKERS",

            descripcion:
                "Stickers personalizados ideales para marcas, productos, empaques, promociones y decoración.",

            queEs:
                "Los stickers personalizados permiten presentar tu marca o diseño de manera atractiva. Son una excelente alternativa para productos, empaques, promociones, eventos y decoración.",

            queEs2:
                "Puedes elegir diferentes tamaños y acabados para adaptar los stickers a las necesidades de tu negocio o proyecto.",

            beneficios: [
                ["📐", "Tamaños personalizados", "Elige la medida que necesitas"],
                ["🎨", "Diseños personalizados", "Utiliza tu propio diseño"],
                ["✨", "Excelente acabado", "Presentación atractiva y profesional"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["📐", "MEDIDAS", "Diferentes tamaños según las necesidades de tu producto."],
                ["🎨", "DISEÑO", "Personaliza tus stickers con tu propio diseño."],
                ["✨", "ACABADOS", "Opciones de acabado según el uso del sticker."],
                ["📦", "PRODUCCIÓN", "Fabricación según las especificaciones acordadas."]
            ],

            trabajos: [
                ["img/trabajos/sticker1.jpg", "Stickers personalizados"],
                ["img/trabajos/sticker2.jpg", "Stickers para productos"],
                ["img/trabajos/sticker3.jpg", "Stickers publicitarios"]
            ],

            video: "videos/sticker.mp4"
        },


        banner: {
            id: 3,
            nombre: "Banner Publicitario",
            categoria: "PUBLICIDAD",
            precio: 89.90,
            imagen: "img/productos/banner.jpg",
            tituloQueEs: "BANNER",

            descripcion:
                "Banner publicitario personalizado para negocios, eventos, promociones y campañas.",

            queEs:
                "El banner publicitario es una solución práctica para comunicar promociones, información comercial, eventos y campañas de manera visible.",

            queEs2:
                "Podemos adaptar el banner a diferentes medidas y necesidades, ofreciendo una solución adecuada para interiores y exteriores.",

            beneficios: [
                ["📐", "Medidas personalizadas", "Elige el tamaño de tu banner"],
                ["🎨", "Diseño personalizado", "Trabajamos con tu diseño"],
                ["🖨️", "Alta definición", "Impresión con colores definidos"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["📐", "MEDIDAS", "Diferentes medidas según el espacio disponible."],
                ["🎨", "DISEÑO", "Personalización con tu imagen o diseño."],
                ["🖨️", "IMPRESIÓN", "Impresión de alta calidad y buena definición."],
                ["📦", "PRODUCCIÓN", "Elaboración según las especificaciones del pedido."]
            ],

            trabajos: [
                ["img/trabajos/banner1.jpg", "Banner publicitario"],
                ["img/trabajos/banner2.jpg", "Banner para negocio"],
                ["img/trabajos/banner3.jpg", "Publicidad"]
            ],

            video: "videos/banner.mp4"
        },


        vinil: {
            id: 4,
            nombre: "Vinil Personalizado",
            categoria: "ADHESIVOS",
            precio: 49.90,
            imagen: "img/productos/vinil.jpg",
            tituloQueEs: "VINIL",

            descripcion:
                "Vinil personalizado para publicidad, decoración, señalización, negocios y proyectos creativos.",

            queEs:
                "El vinil personalizado es un material adhesivo utilizado para decorar superficies, colocar logotipos, mensajes publicitarios y elementos gráficos.",

            queEs2:
                "Puedes personalizar el tamaño y diseño de acuerdo con la superficie donde será instalado.",

            beneficios: [
                ["📐", "Medidas personalizadas", "Adapta el vinil a tu superficie"],
                ["🎨", "Diseño personalizado", "Utiliza tus propios diseños"],
                ["✨", "Acabados disponibles", "Elige la presentación que necesitas"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["📐", "MEDIDAS", "Adaptamos el vinil al tamaño que necesitas."],
                ["🎨", "DISEÑO", "Personalización con logotipos, imágenes o textos."],
                ["✨", "ACABADOS", "Diferentes alternativas según el proyecto."],
                ["📦", "PRODUCCIÓN", "Elaboración según las especificaciones acordadas."]
            ],

            trabajos: [
                ["img/trabajos/vinil1.jpg", "Vinil personalizado"],
                ["img/trabajos/vinil2.jpg", "Vinil decorativo"],
                ["img/trabajos/vinil3.jpg", "Vinil publicitario"]
            ],

            video: "videos/vinil.mp4"
        },


        uv: {
            id: 5,
            nombre: "Impresión UV",
            categoria: "IMPRESIÓN",
            precio: 69.90,
            imagen: "img/productos/uv.jpg",
            tituloQueEs: "UV",

            descripcion:
                "Impresión UV de alta calidad para productos personalizados, publicidad, señalización y proyectos especiales.",

            queEs:
                "La impresión UV permite imprimir directamente sobre diferentes superficies y materiales, logrando diseños definidos y una presentación profesional.",

            queEs2:
                "Es una alternativa versátil para proyectos personalizados que requieren buena definición y acabados atractivos.",

            beneficios: [
                ["📐", "Medidas personalizadas", "Adapta el tamaño a tu proyecto"],
                ["🎨", "Personalización", "Imprime tus propios diseños"],
                ["🖨️", "Alta definición", "Excelente detalle y color"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["📐", "MEDIDAS", "Diferentes tamaños según el proyecto."],
                ["🎨", "DISEÑO", "Personalización con imágenes, logotipos y textos."],
                ["🖨️", "IMPRESIÓN UV", "Excelente definición y reproducción de color."],
                ["📦", "PRODUCCIÓN", "Elaboración según las especificaciones acordadas."]
            ],

            trabajos: [
                ["img/trabajos/uv1.jpg", "Impresión UV"],
                ["img/trabajos/uv2.jpg", "Producto personalizado"],
                ["img/trabajos/uv3.jpg", "Impresión especializada"]
            ],

            video: "videos/uv.mp4"
        },


        sublimacion: {
            id: 6,
            nombre: "Sublimación",
            categoria: "PERSONALIZADOS",
            precio: 89.90,
            imagen: "img/productos/sublimacion.jpg",
            tituloQueEs: "SUBLIMACION",

            descripcion:
                "Sublimación personalizada para productos, regalos, promociones, eventos y emprendimientos.",

            queEs:
                "La sublimación es una técnica de personalización que permite transferir diseños e imágenes a diferentes productos preparados para este proceso.",

            queEs2:
                "Es una excelente opción para crear productos personalizados para regalos, eventos, negocios y campañas promocionales.",

            beneficios: [
                ["🎨", "Diseños personalizados", "Personaliza tus productos"],
                ["🖼️", "Imágenes de calidad", "Colores definidos y atractivos"],
                ["🎁", "Ideal para regalos", "Perfecto para ocasiones especiales"],
                ["🚚", "Entrega o recojo", "Coordina la modalidad de entrega"]
            ],

            caracteristicas: [
                ["🎨", "DISEÑO", "Personalización con imágenes y diseños propios."],
                ["🖼️", "CALIDAD", "Colores definidos y buena reproducción."],
                ["🎁", "PERSONALIZACIÓN", "Ideal para regalos y productos promocionales."],
                ["📦", "PRODUCCIÓN", "Elaboración según las especificaciones acordadas."]
            ],

            trabajos: [
                ["img/trabajos/sublimacion1.jpg", "Sublimación"],
                ["img/trabajos/sublimacion2.jpg", "Producto personalizado"],
                ["img/trabajos/sublimacion3.jpg", "Regalos personalizados"]
            ],

            video: "videos/sublimacion.mp4"
        }
    };


    // =====================================================
    // OBTENER PRODUCTO DESDE LA URL
    // =====================================================

    function obtenerProducto() {

        const parametros = new URLSearchParams(window.location.search);

        const nombreProducto = parametros.get("producto");

        if (nombreProducto && PRODUCTOS[nombreProducto]) {
            return PRODUCTOS[nombreProducto];
        }

        // Producto predeterminado
        return PRODUCTOS.gigantografia;
    }


    // =====================================================
    // CARGAR INFORMACIÓN DEL PRODUCTO
    // =====================================================

    function cargarProducto() {

        const producto = obtenerProducto();

        // -----------------------------------------
        // TÍTULO / NOMBRE
        // -----------------------------------------

        const nombre = document.getElementById("nombreProducto");

        if (nombre) {
            nombre.textContent = producto.nombre;
        }


        // -----------------------------------------
        // CATEGORÍA
        // -----------------------------------------

        const categoria = document.querySelector(".etiqueta-producto");

        if (categoria) {
            categoria.textContent = producto.categoria;
        }


        // -----------------------------------------
        // DESCRIPCIÓN CORTA
        // -----------------------------------------

        const descripcion = document.getElementById("descripcionProducto");

        if (descripcion) {
            descripcion.textContent = producto.descripcion;
        }


        // -----------------------------------------
        // PRECIO
        // -----------------------------------------

        const precio = document.getElementById("precioProducto");

        if (precio) {
            precio.textContent = `S/ ${producto.precio.toFixed(2)}`;
        }


        // -----------------------------------------
        // MIGAS DE PAN
        // -----------------------------------------

        const breadcrumb = document.getElementById("breadcrumbProducto");

        if (breadcrumb) {
            breadcrumb.textContent = producto.nombre;
        }


        // -----------------------------------------
        // IMAGEN PRINCIPAL
        // -----------------------------------------

        const imagenPrincipal = document.getElementById("imagenPrincipal");

        if (imagenPrincipal) {

            imagenPrincipal.src = producto.imagen;
            imagenPrincipal.alt = producto.nombre;
        }


        // -----------------------------------------
        // VIDEO
        // -----------------------------------------

        const video = document.getElementById("videoProducto");

        if (video) {

            const source = video.querySelector("source");

            if (source) {
                source.src = producto.video;
                video.load();
            }

            video.poster = producto.imagen;
        }


        // -----------------------------------------
        // SECCIÓN ¿QUÉ ES?
        // -----------------------------------------

        const descripcionAmplia =
            document.querySelector(".descripcion-amplia");

        if (descripcionAmplia) {

            const parrafos =
                descripcionAmplia.querySelectorAll("p");

            if (parrafos[0]) {
                parrafos[0].textContent = producto.queEs;
            }

            if (parrafos[1]) {
                parrafos[1].textContent = producto.queEs2;
            }
        }
        const tituloQueEs =
        document.getElementById("tituloQueEs");

        if (tituloQueEs) {
            tituloQueEs.textContent = producto.tituloQueEs;
        }

        // -----------------------------------------
        // BENEFICIOS
        // -----------------------------------------

        const beneficios =
            document.querySelectorAll(".beneficio");

        beneficios.forEach((elemento, index) => {

            const beneficio = producto.beneficios[index];

            if (!beneficio) return;

            const icono =
                elemento.querySelector(".beneficio-icono");

            const strong =
                elemento.querySelector("strong");

            const small =
                elemento.querySelector("small");

            if (icono) icono.textContent = beneficio[0];

            if (strong) strong.textContent = beneficio[1];

            if (small) small.textContent = beneficio[2];
        });


        // -----------------------------------------
        // CARACTERÍSTICAS
        // -----------------------------------------

        const caracteristicas =
            document.querySelectorAll(".caracteristica-card");

        caracteristicas.forEach((elemento, index) => {

            const caracteristica =
                producto.caracteristicas[index];

            if (!caracteristica) return;

            const icono =
                elemento.querySelector(".caracteristica-icono");

            const titulo =
                elemento.querySelector("h3");

            const descripcion =
                elemento.querySelector("p");

            if (icono) icono.textContent = caracteristica[0];

            if (titulo) titulo.textContent = caracteristica[1];

            if (descripcion) {
                descripcion.textContent = caracteristica[2];
            }
        });


        // -----------------------------------------
        // GALERÍA DE TRABAJOS
        // -----------------------------------------

        const trabajos =
            document.querySelectorAll(".trabajo-card");

        trabajos.forEach((elemento, index) => {

            const trabajo = producto.trabajos[index];

            if (!trabajo) return;

            const imagen =
                elemento.querySelector("img");

            const texto =
                elemento.querySelector(".trabajo-overlay span");

            if (imagen) {

                imagen.src = trabajo[0];
                imagen.alt = trabajo[1];
            }

            if (texto) {
                texto.textContent = trabajo[1];
            }
        });


        // -----------------------------------------
        // MINIATURAS
        // -----------------------------------------

        const miniaturas =
            document.querySelectorAll(".miniatura");

        if (miniaturas.length > 0) {

            miniaturas[0].dataset.imagen =
                producto.imagen;

            const primeraImagen =
                miniaturas[0].querySelector("img");

            if (primeraImagen) {
                primeraImagen.src = producto.imagen;
                primeraImagen.alt = producto.nombre;
            }
        }


        // -----------------------------------------
        // BOTÓN WHATSAPP
        // -----------------------------------------

        const btnWhatsapp =
            document.getElementById("btnWhatsapp");

        if (btnWhatsapp) {

            const mensaje =
                `Hola, buenas. 👋 Estoy interesado en ${producto.nombre} y quisiera recibir más información sobre precios, disponibilidad y formas de pago. Gracias.`;

            btnWhatsapp.href =
                `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
        }


        // -----------------------------------------
        // BOTÓN COTIZACIÓN
        // -----------------------------------------

        const btnCotizar =
            document.getElementById("btnAgregarCarrito");

        if (btnCotizar) {

            btnCotizar.onclick = function () {

                if (typeof abrirModalCotizacion === "function") {

                    abrirModalCotizacion({
                        id: producto.id,
                        nombre: producto.nombre,
                        precio: producto.precio,
                        imagen: producto.imagen
                    });

                } else {

                    console.error(
                        "No se encontró abrirModalCotizacion(). Revisa cotizacion.js"
                    );

                }
            };
        }


        // -----------------------------------------
        // TÍTULO DEL NAVEGADOR
        // -----------------------------------------

        document.title =
            `${producto.nombre} | Mi Tienda`;
    }


    // =====================================================
    // MINIATURAS
    // =====================================================

    function activarMiniaturas() {

        const miniaturas =
            document.querySelectorAll(".miniatura");

        const imagenPrincipal =
            document.getElementById("imagenPrincipal");

        miniaturas.forEach(miniatura => {

            miniatura.addEventListener("click", function () {

                const imagen =
                    this.dataset.imagen;

                if (imagenPrincipal && imagen) {

                    imagenPrincipal.src = imagen;
                }

                miniaturas.forEach(m =>
                    m.classList.remove("activa")
                );

                this.classList.add("activa");
            });
        });
    }


    // =====================================================
    // CARGAR CUANDO EL HTML ESTÉ LISTO
    // =====================================================

    document.addEventListener("DOMContentLoaded", function () {

        cargarProducto();

        activarMiniaturas();

    });
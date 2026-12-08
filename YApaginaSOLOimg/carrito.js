// ========================================
// CARRITO DE COMPRAS
// ========================================

const WHATSAPP_NUMERO = "51966895840"; // mismo número que usas en index.html


// ========================================
// OBTENER CARRITO
// ========================================

let carrito = JSON.parse(
    sessionStorage.getItem("carrito")
) || [];


// ========================================
// GUARDAR CARRITO
// ========================================

function guardarCarrito() {

    sessionStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

}


// ========================================
// AGREGAR PRODUCTO
// ========================================

function agregarAlCarrito(producto) {

    const productoExistente = carrito.find(
        item => item.id === producto.id
    );

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({

            id: producto.id,

            nombre: producto.nombre,

            precio: producto.precio,

            imagen: producto.imagen,

            cantidad: 1

        });

    }

    guardarCarrito();

    actualizarContador();

}


// ========================================
// ELIMINAR PRODUCTO
// ========================================

function eliminarProducto(id) {

    carrito = carrito.filter(
        item => item.id !== id
    );

    guardarCarrito();

    mostrarCarrito();

    actualizarContador();

}


// ========================================
// CAMBIAR CANTIDAD
// ========================================

function cambiarCantidad(id, cantidad) {

    const producto = carrito.find(
        item => item.id === id
    );

    if (!producto) {
        return;
    }

    producto.cantidad += cantidad;

    if (producto.cantidad <= 0) {

        eliminarProducto(id);

        return;

    }

    guardarCarrito();

    mostrarCarrito();

    actualizarContador();

}


// ========================================
// CALCULAR TOTAL
// (precio * cantidad + extra fijo de cotización, si existe)
// ========================================

function calcularTotal() {

    return carrito.reduce(
        (total, producto) => {

            const extra = producto.extra || 0;

            return total +
                producto.precio * producto.cantidad + extra;

        },
        0
    );

}


// ========================================
// ACTUALIZAR CONTADOR
// ========================================

function actualizarContador() {

    const contador =
        document.getElementById("cart-count");

    if (!contador) {
        return;
    }

    const cantidad = carrito.reduce(
        (total, producto) => {

            return total + producto.cantidad;

        },
        0
    );

    contador.textContent = cantidad;

}


// ========================================
// GENERAR MENSAJE / ENLACE DE WHATSAPP
// ========================================

function generarEnlaceWhatsapp() {

    if (carrito.length === 0) {
        return `https://wa.me/${WHATSAPP_NUMERO}`;
    }

    const lineas = [];

    lineas.push("Hola, quiero cotizar los siguientes productos:");
    lineas.push("");

    carrito.forEach((producto, idx) => {

        const extra = producto.extra || 0;
        const subtotal = producto.precio * producto.cantidad + extra;

        lineas.push(`Producto ${idx + 1}: ${producto.nombre}`);
        lineas.push(`- Cantidad: ${producto.cantidad}`);

        if (producto.detalle) {
            lineas.push(`- Detalle: ${producto.detalle}`);
        }

        if (producto.cliente) {
            lineas.push(`- Cliente: ${producto.cliente}`);
        }

        lineas.push(`- Subtotal: S/ ${subtotal.toFixed(2)}`);
        lineas.push("");

    });

    lineas.push(`TOTAL ESTIMADO: S/ ${calcularTotal().toFixed(2)}`);

    const texto = encodeURIComponent(lineas.join("\n"));

    return `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`;

}


// ========================================
// ACTUALIZAR BOTÓN DE WHATSAPP (si existe en la página)
// ========================================

function actualizarBotonWhatsapp() {

    const boton =
        document.getElementById("whatsapp-cotizar");

    if (!boton) {
        return;
    }

    boton.setAttribute("href", generarEnlaceWhatsapp());

}


// ========================================
// MOSTRAR CARRITO
// ========================================

function mostrarCarrito() {

    const contenedor =
        document.getElementById("cart-items");

    const totalElemento =
        document.getElementById("cart-total");

    const totalFinal =
        document.getElementById("cart-total-final");


    if (!contenedor) {
        return;
    }


    // Limpiar carrito visualmente

    contenedor.innerHTML = "";


    // ========================================
    // CARRITO VACÍO
    // ========================================

    if (carrito.length === 0) {

        contenedor.innerHTML = `
            <div class="empty-cart">

                <h2>
                    Tu carrito está vacío
                </h2>

                <p>
                    Agrega productos para comenzar tu compra.
                </p>

                <a href="index.html">
                    Ver productos
                </a>

            </div>
        `;


        // Subtotal

        if (totalElemento) {

            totalElemento.textContent =
                "S/ 0.00";

        }


        // Total final

        if (totalFinal) {

            totalFinal.textContent =
                "S/ 0.00";

        }

        actualizarBotonWhatsapp();

        return;
    }


    // ========================================
    // MOSTRAR PRODUCTOS
    // ========================================

    carrito.forEach(producto => {

        const extra = producto.extra || 0;

        const subtotal =
            producto.precio * producto.cantidad + extra;


        const elemento =
            document.createElement("div");


        elemento.className =
            "cart-item";


        elemento.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
            >


            <div class="cart-item-info">

                <h3>
                    ${producto.nombre}
                </h3>

                <p>
                    S/ ${producto.precio.toFixed(2)}
                </p>

                ${producto.detalle
                    ? `<p class="cart-item-detail">${producto.detalle}</p>`
                    : ""
                }


                <div class="quantity">

                    <button
                        type="button"
                        onclick="cambiarCantidad(${producto.id}, -1)"
                    >
                        −
                    </button>


                    <span>
                        ${producto.cantidad}
                    </span>


                    <button
                        type="button"
                        onclick="cambiarCantidad(${producto.id}, 1)"
                    >
                        +
                    </button>

                </div>

            </div>


            <div class="cart-item-right">

                <strong>
                    S/ ${subtotal.toFixed(2)}
                </strong>


                <button
                    type="button"
                    class="remove-product"
                    onclick="eliminarProducto(${producto.id})"
                >
                    Eliminar
                </button>

            </div>
        `;


        contenedor.appendChild(elemento);

    });


    // ========================================
    // ACTUALIZAR TOTALES
    // ========================================

    const total =
        calcularTotal();


    if (totalElemento) {

        totalElemento.textContent =
            `S/ ${total.toFixed(2)}`;

    }


    if (totalFinal) {

        totalFinal.textContent =
            `S/ ${total.toFixed(2)}`;

    }

    actualizarBotonWhatsapp();

}


// ========================================
// INICIALIZAR
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        mostrarCarrito();

        actualizarContador();

    }
);

// ========================================
// PRODUCTOS
// ========================================

// CAMBIO: ":not(.cotizar-btn)" evita que este script también
// reaccione al botón de cotización, que ahora abre el modal
// (cotizacion.js) en vez de agregar directo al carrito.
const addButtons = document.querySelectorAll(".add-cart:not(.cotizar-btn)");


// ========================================
// AGREGAR AL CARRITO
// ========================================

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const producto = {
            id: Number(button.dataset.id),
            nombre: button.dataset.name,
            precio: Number(button.dataset.price),
            imagen: button.dataset.image
        };

        // CAMBIO: sessionStorage
        let carrito =
            JSON.parse(sessionStorage.getItem("carrito")) || [];

        const existente =
            carrito.find(item => item.id === producto.id);

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }

        // CAMBIO: sessionStorage
        sessionStorage.setItem(
            "carrito",
            JSON.stringify(carrito)
        );

        actualizarContador();

        alert(producto.nombre + " fue agregado al carrito.");

    });

});


// ========================================
// ACTUALIZAR CONTADOR
// ========================================

function actualizarContador() {

    const contador =
        document.getElementById("cart-count");

    if (!contador) return;

    // CAMBIO: sessionStorage
    const carrito =
        JSON.parse(sessionStorage.getItem("carrito")) || [];

    const cantidad =
        carrito.reduce(
            (total, producto) => total + producto.cantidad,
            0
        );

    contador.textContent = cantidad;

}


// ========================================
// INICIAR
// ========================================

actualizarContador();

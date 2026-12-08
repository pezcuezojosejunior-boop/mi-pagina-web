// ========================================
// COTIZACIÓN — FORMULARIO + INTEGRACIÓN
// CON EL CARRITO REAL
// ========================================


// ========================================
// CONFIGURACIÓN DE CADA PRODUCTO
// ========================================

const CONFIGURACION_PRODUCTOS = {

    // ========================================
    // 1. STIKERS
    // ========================================
    "STIKERS": {

        medidas: [
            { label: "A6 (10.5 x 14.8 cm)", factor: 0.6 },
            { label: "A5 (14.8 x 21 cm)", factor: 0.8 },
            { label: "A4 (21 x 29.7 cm)", factor: 1 },
            { label: "A3 (29.7 x 42 cm)", factor: 1.4 }
        ],

        acabados: [
            { id: "mate", label: "Laminado mate", precio: 8 },
            { id: "brillante", label: "Laminado brillante", precio: 8 },
            { id: "diseno", label: "Diseño personalizado", precio: 15 }
        ]

    },


    // ========================================
    // 2. BANNER
    // ========================================
    "BANNER": {

        medidas: [
            { label: "60 x 90 cm", factor: 1 },
            { label: "80 x 120 cm", factor: 1.3 },
            { label: "100 x 150 cm", factor: 1.7 },
            { label: "100 x 200 cm", factor: 2.2 }
        ],

        acabados: [
            { id: "ojales", label: "Ojales metálicos", precio: 8 },
            { id: "dobladillo", label: "Dobladillo", precio: 10 },
            { id: "refuerzo", label: "Refuerzo perimetral", precio: 12 },
            { id: "diseno", label: "Diseño personalizado", precio: 15 }
        ]

    },


    // ========================================
    // 3. VINIL
    // ========================================
    "VINIL": {

        medidas: [
            { label: "30 x 40 cm", factor: 1 },
            { label: "50 x 70 cm", factor: 1.5 },
            { label: "100 x 100 cm", factor: 2.2 },
            { label: "100 x 200 cm", factor: 3.5 }
        ],

        acabados: [
            { id: "mate", label: "Laminado mate", precio: 10 },
            { id: "brillante", label: "Laminado brillante", precio: 10 },
            { id: "corte", label: "Corte personalizado", precio: 15 },
            { id: "diseno", label: "Diseño personalizado", precio: 15 }
        ]

    },


    // ========================================
    // 4. IMPRESIÓN UV
    // ========================================
    "IMPRESIÓN UV": {

        medidas: [
            { label: "A5 (14.8 x 21 cm)", factor: 0.8 },
            { label: "A4 (21 x 29.7 cm)", factor: 1 },
            { label: "A3 (29.7 x 42 cm)", factor: 1.5 },
            { label: "30 x 40 cm", factor: 1.8 }
        ],

        acabados: [
            { id: "mate", label: "Acabado mate", precio: 10 },
            { id: "brillante", label: "Acabado brillante", precio: 10 },
            { id: "relieve", label: "Efecto relieve", precio: 20 },
            { id: "diseno", label: "Diseño personalizado", precio: 15 }
        ]

    },


    // ========================================
    // 5. LAMINADO
    // ========================================
    "LAMINADO": {

        medidas: [
            { label: "A5 (14.8 x 21 cm)", factor: 0.7 },
            { label: "A4 (21 x 29.7 cm)", factor: 1 },
            { label: "A3 (29.7 x 42 cm)", factor: 1.5 },
            { label: "A2 (42 x 59.4 cm)", factor: 2.2 }
        ],

        acabados: [
            { id: "mate", label: "Laminado mate", precio: 8 },
            { id: "brillante", label: "Laminado brillante", precio: 8 },
            { id: "grueso", label: "Laminado reforzado", precio: 15 }
        ]

    },


    // ========================================
    // 6. CUADROS
    // ========================================
    "CUADROS": {

        medidas: [
            { label: "20 x 30 cm", factor: 1 },
            { label: "30 x 40 cm", factor: 1.4 },
            { label: "40 x 60 cm", factor: 1.8 },
            { label: "50 x 70 cm", factor: 2.4 }
        ],

        acabados: [
            { id: "mate", label: "Laminado mate", precio: 10 },
            { id: "brillante", label: "Laminado brillante", precio: 10 },
            { id: "marco", label: "Marco de madera", precio: 25 },
            { id: "diseno", label: "Diseño personalizado", precio: 15 }
        ]

    }

};


// ========================================
// ENTREGAS
// ========================================

const ENTREGAS = [

    {
        id: "recojo",
        label: "Recojo en tienda",
        precio: 0
    },

    {
        id: "lima",
        label: "Delivery Lima",
        precio: 15
    },

    {
        id: "provincia",
        label: "Envío a provincia",
        precio: 25
    }

];


let productoActual = null;


// ========================================
// OBTENER CONFIGURACIÓN DEL PRODUCTO
// ========================================

function obtenerConfiguracionProducto(nombreProducto) {

    return CONFIGURACION_PRODUCTOS[nombreProducto] || {

        medidas: [
            { label: "Medida estándar", factor: 1 }
        ],

        acabados: []

    };

}


// ========================================
// CREAR MODAL EN EL DOM
// ========================================

function crearModalCotizacion() {

    const overlay = document.createElement("div");

    overlay.id = "cotizacion-overlay";

    overlay.className = "cotizacion-overlay";

    overlay.innerHTML = `

        <div class="cotizacion-modal">

            <button
                type="button"
                id="cot-cerrar"
                class="cotizacion-cerrar">
                ✕
            </button>

            <div class="cotizacion-layout">

                <div class="cotizacion-form">

                    <h2>Solicita tu cotización</h2>

                    <p class="cotizacion-sub">
                        Completa los datos y calcula un precio estimado
                        según medida, cantidad y acabados.
                    </p>

                    <label>Nombre</label>

                    <input
                        type="text"
                        id="cot-nombre"
                        placeholder="Tu nombre"
                    >

                    <label>Celular</label>

                    <input
                        type="text"
                        id="cot-celular"
                        placeholder="999 999 999"
                    >

                    <label>Producto</label>

                    <input
                        type="text"
                        id="cot-producto"
                        disabled
                    >

                    <label>Medida</label>

                    <select id="cot-medida"></select>

                    <label>Cantidad</label>

                    <input
                        type="number"
                        id="cot-cantidad"
                        min="1"
                        value="1"
                    >

                    <label>Archivo de diseño (opcional)</label>

                    <input
                        type="file"
                        id="cot-archivo"
                        accept="image/*"
                    >

                    <p class="cotizacion-label">
                        Acabados
                    </p>

                    <div id="cot-acabados"></div>

                    <label>Tipo de entrega</label>

                    <select id="cot-entrega"></select>

                    <label>Observaciones</label>

                    <textarea
                        id="cot-observaciones"
                        placeholder="Ej. a color">
                    </textarea>

                </div>


                <div class="cotizacion-resultado">

                    <h2>Resultado</h2>

                    <div class="cotizacion-row">

                        <span>Producto</span>

                        <strong id="res-producto"></strong>

                    </div>


                    <div class="cotizacion-row">

                        <span>Medida</span>

                        <strong id="res-medida"></strong>

                    </div>


                    <div class="cotizacion-row">

                        <span>Cantidad</span>

                        <strong id="res-cantidad"></strong>

                    </div>


                    <div class="cotizacion-row">

                        <span>Subtotal base</span>

                        <strong id="res-subtotal"></strong>

                    </div>


                    <div class="cotizacion-row">

                        <span>Acabados</span>

                        <strong id="res-acabados"></strong>

                    </div>


                    <div class="cotizacion-row">

                        <span>Envío</span>

                        <strong id="res-envio"></strong>

                    </div>


                    <div class="cotizacion-total">

                        <span>TOTAL ESTIMADO</span>

                        <strong id="res-total">
                            S/ 0.00
                        </strong>

                    </div>


                    <button
                        type="button"
                        id="cot-agregar"
                        class="cotizacion-btn-agregar">

                        Agregar al pedido

                    </button>


                    <p
                        id="cot-agregado-msg"
                        class="cotizacion-agregado-msg">

                        ✔ Agregado a tu carrito

                    </p>


                    <a
                        href="carrito.html"
                        class="cotizacion-btn-ver">

                        Ver mi carrito

                    </a>

                </div>

            </div>

        </div>

    `;

    document.body.appendChild(overlay);


    // ========================================
    // EVENTOS GENERALES
    // ========================================

    document.getElementById("cot-cerrar")
        .addEventListener(
            "click",
            cerrarModalCotizacion
        );


    overlay.addEventListener("click", function (e) {

        if (e.target === overlay) {

            cerrarModalCotizacion();

        }

    });


    [
        "cot-medida",
        "cot-cantidad",
        "cot-entrega"
    ].forEach(id => {

        document.getElementById(id)
            .addEventListener(
                "input",
                calcularCotizacion
            );

    });


    document
        .getElementById("cot-acabados")
        .addEventListener(
            "change",
            calcularCotizacion
        );


    document.getElementById("cot-agregar")
        .addEventListener(
            "click",
            agregarCotizacionAlCarrito
        );

}


// ========================================
// CARGAR OPCIONES DEL PRODUCTO
// ========================================

function cargarOpcionesProducto(producto) {

    const configuracion =
        obtenerConfiguracionProducto(producto.nombre);


    // ========================================
    // MEDIDAS
    // ========================================

    const selectMedida =
        document.getElementById("cot-medida");

    selectMedida.innerHTML = "";


    configuracion.medidas.forEach((m, idx) => {

        const opt =
            document.createElement("option");

        opt.value = idx;

        opt.textContent = m.label;

        selectMedida.appendChild(opt);

    });


    // ========================================
    // ACABADOS
    // ========================================

    const contenedorAcabados =
        document.getElementById("cot-acabados");

    contenedorAcabados.innerHTML = "";


    configuracion.acabados.forEach(f => {

        const label =
            document.createElement("label");

        label.className =
            "cotizacion-acabado";


        label.innerHTML = `

            <span>

                <input
                    type="checkbox"
                    data-id="${f.id}"
                >

                ${f.label}

            </span>

            <span class="cotizacion-precio-extra">

                +S/ ${f.precio.toFixed(2)}

            </span>

        `;


        contenedorAcabados.appendChild(label);

    });


    // ========================================
    // ENTREGAS
    // ========================================

    const selectEntrega =
        document.getElementById("cot-entrega");

    selectEntrega.innerHTML = "";


    ENTREGAS.forEach(d => {

        const opt =
            document.createElement("option");

        opt.value = d.id;

        opt.textContent =
            d.precio > 0
                ? `${d.label} (+S/ ${d.precio.toFixed(2)})`
                : d.label;

        selectEntrega.appendChild(opt);

    });

}


// ========================================
// ABRIR MODAL
// ========================================

function abrirModalCotizacion(producto) {

    productoActual = producto;


    if (!document.getElementById("cotizacion-overlay")) {

        crearModalCotizacion();

    }


    // Cargar las opciones correspondientes
    // al producto seleccionado

    cargarOpcionesProducto(producto);


    document.getElementById("cot-nombre").value = "";

    document.getElementById("cot-celular").value = "";

    document.getElementById("cot-producto").value =
        producto.nombre;

    document.getElementById("cot-medida").value = "0";

    document.getElementById("cot-cantidad").value = 1;

    document.getElementById("cot-entrega").value =
        "recojo";

    document.getElementById("cot-observaciones").value = "";

    document.getElementById("cot-archivo").value = "";


    document
        .querySelectorAll(
            "#cot-acabados input[type=checkbox]"
        )
        .forEach(cb => {

            cb.checked = false;

        });


    document.getElementById(
        "cot-agregado-msg"
    ).style.display = "none";


    calcularCotizacion();


    document
        .getElementById("cotizacion-overlay")
        .classList.add("activo");


    document.body.style.overflow = "hidden";

}


// ========================================
// CERRAR MODAL
// ========================================

function cerrarModalCotizacion() {

    const overlay =
        document.getElementById(
            "cotizacion-overlay"
        );


    if (overlay) {

        overlay.classList.remove("activo");

    }


    document.body.style.overflow = "";

}


// ========================================
// CALCULAR COTIZACIÓN
// ========================================

function calcularCotizacion() {

    if (!productoActual) return null;


    const configuracion =
        obtenerConfiguracionProducto(
            productoActual.nombre
        );


    const medidaIdx =
        Number(
            document.getElementById(
                "cot-medida"
            ).value
        );


    const medida =
        configuracion.medidas[medidaIdx];


    if (!medida) return null;


    const cantidad = Math.max(

        1,

        Number(
            document.getElementById(
                "cot-cantidad"
            ).value
        ) || 1

    );


    const entregaId =
        document.getElementById(
            "cot-entrega"
        ).value;


    const entrega =
        ENTREGAS.find(
            d => d.id === entregaId
        );


    if (!entrega) return null;


    const acabadosSeleccionados = [];


    document
        .querySelectorAll(
            "#cot-acabados input[type=checkbox]"
        )
        .forEach(cb => {

            if (cb.checked) {

                const acabado =
                    configuracion.acabados.find(
                        a => a.id === cb.dataset.id
                    );


                if (acabado) {

                    acabadosSeleccionados.push(
                        acabado
                    );

                }

            }

        });


    const precioUnitario =
        productoActual.precio *
        medida.factor;


    const subtotalBase =
        precioUnitario *
        cantidad;


    const acabadosTotal =
        acabadosSeleccionados.reduce(
            (s, a) => s + a.precio,
            0
        );


    const total =
        subtotalBase +
        acabadosTotal +
        entrega.precio;


    // ========================================
    // MOSTRAR RESULTADO
    // ========================================

    document.getElementById(
        "res-producto"
    ).textContent =
        productoActual.nombre;


    document.getElementById(
        "res-medida"
    ).textContent =
        medida.label;


    document.getElementById(
        "res-cantidad"
    ).textContent =
        cantidad;


    document.getElementById(
        "res-subtotal"
    ).textContent =
        `S/ ${subtotalBase.toFixed(2)}`;


    document.getElementById(
        "res-acabados"
    ).textContent =
        `S/ ${acabadosTotal.toFixed(2)}`;


    document.getElementById(
        "res-envio"
    ).textContent =

        entrega.precio > 0

            ? `${entrega.label} · S/ ${entrega.precio.toFixed(2)}`

            : entrega.label;


    document.getElementById(
        "res-total"
    ).textContent =
        `S/ ${total.toFixed(2)}`;


    return {

        medida,

        cantidad,

        entrega,

        acabadosSeleccionados,

        precioUnitario,

        subtotalBase,

        acabadosTotal,

        total

    };

}


// ========================================
// AGREGAR AL CARRITO
// ========================================

function agregarCotizacionAlCarrito() {

    const calculo =
        calcularCotizacion();


    if (!calculo) return;


    const nombreCliente =
        document
            .getElementById("cot-nombre")
            .value
            .trim();


    const celularCliente =
        document
            .getElementById("cot-celular")
            .value
            .trim();


    if (!nombreCliente || !celularCliente) {

        alert(
            "Completa tu nombre y celular antes de agregar el pedido."
        );

        return;

    }


    const observaciones =
        document
            .getElementById(
                "cot-observaciones"
            )
            .value
            .trim();


    const archivo =
        document
            .getElementById(
                "cot-archivo"
            )
            .files[0];


    const detallePartes = [];


    if (
        calculo.acabadosSeleccionados.length > 0
    ) {

        detallePartes.push(

            "Acabados: " +

            calculo.acabadosSeleccionados
                .map(a => a.label)
                .join(", ")

        );

    }


    detallePartes.push(
        "Entrega: " +
        calculo.entrega.label
    );


    if (archivo) {

        detallePartes.push(
            "Archivo: " +
            archivo.name
        );

    }


    if (observaciones) {

        detallePartes.push(
            "Obs: " +
            observaciones
        );

    }


    // ========================================
    // GUARDAR EN EL CARRITO
    // ========================================

    let carrito =
        JSON.parse(
            sessionStorage.getItem("carrito")
        ) || [];


    carrito.push({

        id: Date.now(),

        nombre:
            `${productoActual.nombre} · ${calculo.medida.label}`,

        precio:
            calculo.precioUnitario,

        imagen:
            productoActual.imagen,

        cantidad:
            calculo.cantidad,

        extra:
            calculo.acabadosTotal +
            calculo.entrega.precio,

        detalle:
            detallePartes.join(" · "),

        cliente:
            `${nombreCliente} · ${celularCliente}`

    });


    sessionStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    if (
        typeof actualizarContador ===
        "function"
    ) {

        actualizarContador();

    }


    document.getElementById(
        "cot-agregado-msg"
    ).style.display = "block";

}


// ========================================
// ENLAZAR BOTONES DE COTIZACIÓN
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        document
            .querySelectorAll(".cotizar-btn")
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        abrirModalCotizacion({

                            id:
                                Number(
                                    button.dataset.id
                                ),

                            nombre:
                                button.dataset.name,

                            precio:
                                Number(
                                    button.dataset.price
                                ),

                            imagen:
                                button.dataset.image

                        });

                    }
                );

            });

    }
);
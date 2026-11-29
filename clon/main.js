const buscador = document.querySelector("#buscador");
const tarjetas = document.querySelectorAll(".product-card");
const filtros = document.querySelectorAll(".filtro");
const sinResultados = document.querySelector("#sin-resultados");

let categoriaActual = "todos";

function filtrarProductos() {
    const texto = buscador.value.toLowerCase().trim();
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
        const nombre = tarjeta.textContent.toLowerCase();
        const categoria = tarjeta.dataset.categoria;

        const coincideTexto = nombre.includes(texto);
        const coincideCategoria =
            categoriaActual === "todos" || categoria === categoriaActual;

        const mostrar = coincideTexto && coincideCategoria;

        tarjeta.hidden = !mostrar;

        if (mostrar) visibles++;
    });

    sinResultados.hidden = visibles > 0;
}

buscador.addEventListener("input", filtrarProductos);

document.querySelector("#boton-buscar").addEventListener("click", filtrarProductos);

filtros.forEach((boton) => {
    boton.addEventListener("click", () => {
        categoriaActual = boton.dataset.categoria;

        filtros.forEach((filtro) => filtro.classList.remove("activo"));
        boton.classList.add("activo");

        filtrarProductos();
    });
});

filtrarProductos();
const botonesDetalle = document.querySelectorAll(".ver-detalle");
const detalleProducto = document.querySelector("#detalle-producto");
const detalleNombre = document.querySelector("#detalle-nombre");
const detalleDescripcion = document.querySelector("#detalle-descripcion");
const volverCatalogo = document.querySelector("#volver-catalogo");
const catalogo = document.querySelector(".catalogo");

botonesDetalle.forEach((boton) => {
    boton.addEventListener("click", () => {
        const tarjeta = boton.closest(".product-card");

        detalleNombre.textContent = tarjeta.querySelector("h3").textContent;
        detalleDescripcion.textContent =
            tarjeta.querySelector("p").textContent;

        catalogo.hidden = true;
        detalleProducto.hidden = false;
    });
});

volverCatalogo.addEventListener("click", () => {
    detalleProducto.hidden = true;
    catalogo.hidden = false;
});
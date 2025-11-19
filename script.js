// ================= SLIDER =================
document.querySelectorAll(".slider-wrapper").forEach(wrapper => {

    const scrollBox = wrapper.querySelector(".productos-scroll");

    const btnLeft = wrapper.querySelector(".left");
    const btnRight = wrapper.querySelector(".right");

    const scrollAmount = 400;

    btnRight.addEventListener("click", () => {
        scrollBox.scrollLeft += scrollAmount;
    });

    btnLeft.addEventListener("click", () => {
        scrollBox.scrollLeft -= scrollAmount;
    });

});


// ================= PRECIOS =================
const precios = {
    "Pepperoni": 30,
    "4 Quesos": 35,
    "Bacon": 40,
    "BBQ": 28,
    "Calzone": 26,
    "Caprese": 32,
    "Hawaiana": 26,
    "Con Champiñones": 27,
    "Oreo": 15,
    "Chocolate": 20,
    "S'Mores": 22,
    "Vegetariana": 21,
    "Bolognesa": 45,
    "De Pollo": 36,
    "Tradicional": 40,
    "Napolitana": 32
};


// ================= AGREGAR BOTÓN "AGREGAR AL CARRITO" =================
document.querySelectorAll(".pizzas").forEach(card => {

    let nombre = card.querySelector("button").dataset.producto;

    let btnCarrito = document.createElement("button");
    btnCarrito.classList.add("btn-add");
    btnCarrito.textContent = "Agregar al carrito";
    btnCarrito.dataset.producto = nombre;

    card.appendChild(btnCarrito);
});


// ================= CONSULTAR PRECIO =================
document.querySelectorAll(".btn-3").forEach(boton => {

    boton.addEventListener("click", function () {

        let producto = this.dataset.producto;
        let precio = precios[producto] ? precios[producto] : "No disponible";

        alert("Precio: S/ " + precio);
    });

});


// ================= CARRITO =================
let carrito = [];
let total = 0;

function abrirCarrito() {
    document.getElementById("carrito").classList.add("mostrar");
}

function cerrarCarrito() {
    document.getElementById("carrito").classList.remove("mostrar");
}

document.querySelector(".btnCar-popup").addEventListener("click", abrirCarrito);


// ================= AGREGAR AL CARRITO =================
document.addEventListener("click", e => {

    if (e.target.classList.contains("btn-add")) {

        let nombre = e.target.dataset.producto;
        let precio = precios[nombre];

        carrito.push({ nombre, precio });
        total += precio;

        actualizarCarrito();
    }
});


// ================= ACTUALIZAR CARRITO =================
function actualizarCarrito() {

    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((item, index) => {

        let li = document.createElement("li");
        li.innerHTML = `
            ${item.nombre} - S/ ${item.precio}
            <button class="quitar" data-index="${index}">X</button>
        `;

        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}


// ================= QUITAR PRODUCTO =================
document.addEventListener("click", e => {

    if (e.target.classList.contains("quitar")) {
        let index = e.target.dataset.index;

        total -= carrito[index].precio;
        carrito.splice(index, 1);

        actualizarCarrito();
    }
});


// ================= VACIAR CARRITO =================
document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito = [];
    total = 0;
    actualizarCarrito();
});

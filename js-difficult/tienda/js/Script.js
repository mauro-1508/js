class Producto {
    constructor(nombre, precio, cantidad) {
        this.nombre = nombre;
        this.precio = parseFloat(precio);
        this.cantidad = parseInt(cantidad);
    }

    obtenerValor() {
        return this.precio * this.cantidad;
    }
}

class Inventario {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
    }

    calcularTotal() {
        let total = 0;
        this.productos.forEach(producto => {
            total += producto.obtenerValor();
        });
        return total;
    }

    mostrarProductos() {
        const listaProductos = document.getElementById("lista-productos");
        listaProductos.innerHTML = ""; 
        this.productos.forEach(producto => {
            const li = document.createElement("li");
            li.classList.add("list-group-item");
            li.textContent = `${producto.nombre} - $${producto.precio.toFixed(2)} x ${producto.cantidad} unidades`;
            listaProductos.appendChild(li);
        });
    }
}

let inventario = new Inventario();

document.getElementById("form-producto").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const precio = document.getElementById("precio").value;
    const cantidad = document.getElementById("cantidad").value;

    if (nombre && precio > 0 && cantidad >= 0) {
        const nuevoProducto = new Producto(nombre, precio, cantidad);
        inventario.agregarProducto(nuevoProducto);

        inventario.mostrarProductos();
        document.getElementById("total-inventario").textContent = inventario.calcularTotal().toFixed(2);

        document.getElementById("form-producto").reset();
    } else {
        alert("Por favor, ingresa datos válidos.");
    }
});
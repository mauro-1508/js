class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = parseFloat(precio);
    }
}

class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
    }

    eliminarProducto(nombre) {
        this.productos = this.productos.filter(producto => producto.nombre !== nombre);
    }

    calcularTotal() {
        let total = 0;
        this.productos.forEach(producto => {
            total += producto.precio;
        });
        return total;
    }

    mostrarCarrito() {
        const tablaCarrito = document.getElementById("tabla-carrito");
        tablaCarrito.innerHTML = ""; 

        this.productos.forEach(producto => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${producto.nombre}</td>
                <td>$${producto.precio.toFixed(2)}</td>
                <td><button class="btn btn-danger btn-sm" onclick="eliminarProducto('${producto.nombre}')">Eliminar</button></td>
            `;
            tablaCarrito.appendChild(tr);
        });
    }
}

let carrito = new Carrito();

document.getElementById("form-producto").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const precio = document.getElementById("precio").value;

    if (nombre && precio > 0) {
        const nuevoProducto = new Producto(nombre, precio);
        carrito.agregarProducto(nuevoProducto);

        carrito.mostrarCarrito();
        document.getElementById("total-compra").textContent = carrito.calcularTotal().toFixed(2);

        document.getElementById("form-producto").reset();
    } else {
        alert("Por favor, ingresa un nombre válido y un precio mayor a 0.");
    }
});

function eliminarProducto(nombre) {
    carrito.eliminarProducto(nombre);

    carrito.mostrarCarrito();
    document.getElementById("total-compra").textContent = carrito.calcularTotal().toFixed(2);
}
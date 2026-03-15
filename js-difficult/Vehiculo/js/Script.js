// Clase para representar un vehículo
class Vehiculo {
    constructor(nombre) {
        this.nombre = nombre;
        this.velocidad = 0; // Inicialmente, la velocidad es 0
    }

    // Método para aumentar la velocidad
    aumentarVelocidad(valor) {
        this.velocidad += valor;
    }

    // Método para disminuir la velocidad
    disminuirVelocidad(valor) {
        this.velocidad = Math.max(0, this.velocidad - valor); // Velocidad no puede ser negativa
    }
}

// Clase para controlar varios vehículos
class ControlVehiculos {
    constructor() {
        this.vehiculos = [];
    }

    // Método para agregar un vehículo al control
    agregarVehiculo(vehiculo) {
        this.vehiculos.push(vehiculo);
    }

    // Método para mostrar todos los vehículos y sus velocidades
    mostrarVehiculos() {
        const tablaVehiculos = document.getElementById("tabla-vehiculos");
        tablaVehiculos.innerHTML = ""; // Limpiar tabla antes de mostrar los vehículos

        this.vehiculos.forEach(vehiculo => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${vehiculo.nombre}</td>
                <td>${vehiculo.velocidad} km/h</td>
                <td>
                    <button class="btn btn-success btn-sm" onclick="aumentarVelocidad('${vehiculo.nombre}')">Aumentar</button>
                    <button class="btn btn-danger btn-sm" onclick="disminuirVelocidad('${vehiculo.nombre}')">Disminuir</button>
                </td>
            `;
            tablaVehiculos.appendChild(tr);
        });
    }
}

// Crear una instancia de ControlVehiculos
let controlVehiculos = new ControlVehiculos();

// Manejo del formulario para agregar vehículos
document.getElementById("form-vehiculo").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    if (nombre) {
        // Crear un nuevo vehículo y agregarlo al control
        const nuevoVehiculo = new Vehiculo(nombre);
        controlVehiculos.agregarVehiculo(nuevoVehiculo);

        // Mostrar los vehículos y sus velocidades
        controlVehiculos.mostrarVehiculos();

        // Limpiar el formulario
        document.getElementById("form-vehiculo").reset();
    } else {
        alert("Por favor, ingresa un nombre válido para el vehículo.");
    }
});

// Función para aumentar la velocidad de un vehículo
function aumentarVelocidad(nombre) {
    const vehiculo = controlVehiculos.vehiculos.find(v => v.nombre === nombre);
    if (vehiculo) {
        vehiculo.aumentarVelocidad(10); // Aumentar la velocidad en 10 km/h
        controlVehiculos.mostrarVehiculos();
    }
}

// Función para disminuir la velocidad de un vehículo
function disminuirVelocidad(nombre) {
    const vehiculo = controlVehiculos.vehiculos.find(v => v.nombre === nombre);
    if (vehiculo) {
        vehiculo.disminuirVelocidad(10); // Disminuir la velocidad en 10 km/h
        controlVehiculos.mostrarVehiculos();
    }
}
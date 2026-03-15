class Estudiante {
    constructor(nombre, nota) {
        this.nombre = nombre;
        this.nota = parseFloat(nota);
    }

    aprobacion() {
        return this.nota >= 60 ? "Aprobado" : "Reprobado";
    }
}

class Registro {
    constructor() {
        this.estudiantes = [];
    }

    agregarEstudiante(estudiante) {
        this.estudiantes.push(estudiante);
    }

    mostrarEstudiantes() {
        const tablaEstudiantes = document.getElementById("tabla-estudiantes");
        tablaEstudiantes.innerHTML = ""; 
        this.estudiantes.forEach(estudiante => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${estudiante.nombre}</td>
                <td>${estudiante.nota}</td>
                <td>${estudiante.aprobacion()}</td>
            `;
            tablaEstudiantes.appendChild(tr);
        });
    }
}

let registroEstudiantes = new Registro();

document.getElementById("form-estudiante").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const nota = document.getElementById("nota").value;

    if (nombre && nota >= 0 && nota <= 100) {
        const nuevoEstudiante = new Estudiante(nombre, nota);
        registroEstudiantes.agregarEstudiante(nuevoEstudiante);

        registroEstudiantes.mostrarEstudiantes();

        document.getElementById("form-estudiante").reset();
    } else {
        alert("Por favor, ingresa un nombre válido y una nota entre 0 y 100.");
    }
});
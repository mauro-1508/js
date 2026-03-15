class Libro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.estado = "Disponible"; 
    }

    prestar() {
        if (this.estado === "Disponible") {
            this.estado = "No Disponible";
        }
    }

    devolver() {
        if (this.estado === "No Disponible") {
            this.estado = "Disponible";
        }
    }
}

class Biblioteca {
    constructor() {
        this.libros = [];
    }

    agregarLibro(libro) {
        this.libros.push(libro);
    }

    mostrarLibros() {
        const tablaLibros = document.getElementById("tabla-libros");
        tablaLibros.innerHTML = ""; 

        this.libros.forEach(libro => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>${libro.estado}</td>
                <td>
                    <button class="btn btn-success btn-sm" onclick="prestarLibro('${libro.titulo}')">Prestar</button>
                    <button class="btn btn-warning btn-sm" onclick="devolverLibro('${libro.titulo}')">Devolver</button>
                </td>
            `;
            tablaLibros.appendChild(tr);
        });
    }
}

let biblioteca = new Biblioteca();

document.getElementById("form-libro").addEventListener("submit", function (event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();

    if (titulo && autor) {
        const nuevoLibro = new Libro(titulo, autor);
        biblioteca.agregarLibro(nuevoLibro);

        biblioteca.mostrarLibros();

        document.getElementById("form-libro").reset();
    } else {
        alert("Por favor, ingresa un título y autor válidos.");
    }
});

function prestarLibro(titulo) {
    const libro = biblioteca.libros.find(l => l.titulo === titulo);
    if (libro) {
        libro.prestar();
        biblioteca.mostrarLibros();
    }
}

function devolverLibro(titulo) {
    const libro = biblioteca.libros.find(l => l.titulo === titulo);
    if (libro) {
        libro.devolver();
        biblioteca.mostrarLibros();
    }
}
class Persona {
    #nombre;

    constructor(nombre) {
        this.#nombre = nombre;
    }

    getNombre() {
        return this.#nombre;
    }
}

class Cuenta extends Persona {
    #saldo;

    constructor(nombre, saldo) {
        super(nombre);
        this.#saldo = saldo;
    }

    añadir() {
        let elDeposito = parseFloat(document.getElementById("añade").value);
        if (elDeposito > 0) {
            console.log("Depósito exitoso");
            this.#saldo += elDeposito;
            this.actualizarSaldo();
        } else {
            console.log("No se puede depositar esa cantidad");
        }
    }

    retirar() {
        let elRetiro = parseFloat(document.getElementById("retira").value);
    if (elRetiro <= this.#saldo) {
        this.#saldo -= elRetiro;
        this.actualizarSaldo();
    } else if (elRetiro > this.#saldo) {
        alert("No tienes suficiente saldo para realizar este retiro.");
    }
    }

    consulta() {
        console.log(`Saldo de la cuenta: ${this.#saldo}`);
        return this.#saldo;
    }

    actualizarSaldo() {
        document.getElementById("saldo-actual").textContent = this.#saldo.toFixed(2);
    }
}

let cuentaCliente = null;

document.getElementById("form-crear-cuenta").addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const saldoInicial = parseFloat(document.getElementById("saldo").value);

    if (nombre && saldoInicial >= 0) {
        cuentaCliente = new Cuenta(nombre, saldoInicial);
        console.log(`Cuenta de ${nombre} creada con saldo inicial de ${saldoInicial}`);
        alert(`Cuenta de ${nombre} creada exitosamente con saldo de $${saldoInicial}`);
        document.getElementById("form-crear-cuenta").reset();
    } else {
        alert("Por favor, ingresa un nombre y saldo válido.");
    }
});

document.getElementById("form-operaciones").addEventListener("submit", function (event) {
    event.preventDefault();

    if (cuentaCliente) {
        const deposito = parseFloat(document.getElementById("añade").value);
        const retiro = parseFloat(document.getElementById("retira").value);

        if (deposito > 0) {
            cuentaCliente.añadir();
        }
        
        if (retiro > 0) {
            cuentaCliente.retirar();
        }

        document.getElementById("añade").value = "";
        document.getElementById("retira").value = "";
    } else {
        alert("Primero debes crear una cuenta.");
    }
});
let segundos = 0;  
let temporizador;  

function iniciar() {
    if (!temporizador) {  
        temporizador = setInterval(function() {
            segundos++;  
            document.getElementById("temporizador").textContent = segundos;  
        }, 1000);  
    }
}

function detener() {
    clearInterval(temporizador); //detiene el temporizador
    temporizador = null; 
}

function reiniciar() {
    clearInterval(temporizador);  // detiene el temporizador
    temporizador = null;  
    segundos = 0;  
    document.getElementById("temporizador").textContent = segundos;  
}
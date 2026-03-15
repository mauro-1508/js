document.getElementById("myForm").onsubmit = function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let edad = document.getElementById("edad").value;

    if (nombre.trim() === "" || email.trim() === "" || edad.trim() === "") {
        document.getElementById("error-message").style.display = "block";
        return;
    } else {
        
        document.getElementById("error-message").style.display = "none";
        alert("Formulario enviado correctamente");
    }
}
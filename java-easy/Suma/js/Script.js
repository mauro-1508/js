
function sumar() {
    var num = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var resultado = num + num2;
    document.getElementById("resultado").innerHTML = resultado;
}
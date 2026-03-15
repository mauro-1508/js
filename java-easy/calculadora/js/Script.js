document.getElementById("sumarBtn").onclick = function() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultado = num1 + num2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

document.getElementById("restarBtn").onclick = function() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultado = num1 - num2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

document.getElementById("multiplicarBtn").onclick = function() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultado = num1 * num2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}       

document.getElementById("dividirBtn").onclick = function() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);       
    let resultado = num1 / num2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
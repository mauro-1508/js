
document.getElementById("agrega").onclick = function() {
    const elemt = document.getElementById("tarea");
    const item = document.createElement("li");
    item.innerText = tarea;
   document.getElementById("lista").appendChild(item);
   alert("Tarea agregada: " + tarea);
}
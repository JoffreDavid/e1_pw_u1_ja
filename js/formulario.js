function agregar() {
    let nombre = document.getElementById("id_nombre").value;
    let apellido = document.getElementById("id_apellido").value;

    if (nombre.trim() === "" || apellido.trim() === "") {
        alert("Ingresa nombre y apellido");
        return;
    }

    let tabla = document.getElementById("tabla");
    let fila = tabla.insertRow();

    let celdaNombre = fila.insertCell(0);
    let celdaApellido = fila.insertCell(1);

    celdaNombre.textContent = nombre;
    celdaApellido.textContent = apellido;


    document.getElementById("id_nombre").value = "";
    document.getElementById("id_apellido").value = "";
}

// Paso 2
function generarAleatorio() {
    let numero;

    numero = Math.floor(Math.random() * 100) + 1;

    return numero;
}

// Paso 3
function generarAleatorios() {

    // a. Declarar arreglo
    let aleatorios = [];

    // b. Recuperar cantidad
    let cantidad;
    cantidad = recuperarInt("txtCantidad");

    // Validar entre 5 y 20
    if (cantidad < 5 || cantidad > 20) {
        alert("Debe ingresar un número entre 5 y 20.");
        return;
    }

    // c y e
    for (let i = 0; i < cantidad; i++) {

        console.log(i);

        let numero;
        numero = generarAleatorio();

        aleatorios.push(numero);
    }

    // Paso 5
    mostrarResultados(aleatorios);
}

// Paso 4
function mostrarResultados(arregloNumeros) {

    let contenido = "";

    contenido += "<table border='1'>";
    contenido += "<tr>";
    contenido += "<th>Índice</th>";
    contenido += "<th>Número</th>";
    contenido += "</tr>";

    for (let i = 0; i < arregloNumeros.length; i++) {

        contenido += "<tr>";
        contenido += "<td>" + i + "</td>";
        contenido += "<td>" + arregloNumeros[i] + "</td>";
        contenido += "</tr>";

    }

    contenido += "</table>";

    document.getElementById("divResultados").innerHTML = contenido;

}
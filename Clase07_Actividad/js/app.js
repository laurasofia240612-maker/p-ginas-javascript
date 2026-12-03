const formulario = document.getElementById("registro");
const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const modalidad = document.getElementById("modalidad");
const correo = document.getElementById("correo");

const vistaNombre = document.getElementById("vistaNombre");
const estadoEdad = document.getElementById("estadoEdad");
const infoModalidad = document.getElementById("infoModalidad");
const tipoCorreo = document.getElementById("tipoCorreo");
const resultado = document.getElementById("resultado");


const estudiante = document.getElementById("estudiante"); /*Reto de ampliación*/
const infoEstudiante = document.getElementById("infoEstudiante"); /*Reto de ampliación*/

nombre.addEventListener("input", function () {
    if (nombre.value === "") {
        vistaNombre-textContent = "";
    } else {
        vistaNombre.textContent =
        "Participante: " + nombre.value;
    });


edad.addEventListener("input", function () {

    let valorEdad = Number(edad.value);
    if (valorEdad < 18 || valorEdad > 100){
        estadoEdad.textContent =
        "Edad fuera del rango permitido.";
    } else {
        estadoEdad.textContent =
        "Edad válida.";
    });

edad.addEventListener("blur", function () {
    if (edad.value === "") {
        estadoEdad.textContent = "La edad es obligatoria.";
    } else if (edad.value < 18) {
        estadoEdad.textContent = "Es menor de edad.";
    } else {
        estadoEdad.textContent = "Es mayor de edad.";
    }
});


modalidad. addEventListener ("change", function () {
    if (modalidad. value === "presencial") {
        infoModalidad.textContent = "Debe asistir a la sede asignada.";
} else if (modalidad. value === "virtual") {
        infoModalidad.textContent = "Recibirá un enlace de conexión.";
} else {
        infoModalidad.textContent = "";
}
});


correo.addEventListener("input", function () {
    tipoCorreo.textContent =  "Ingrese un correo electrónico válido.";
});    
    
correo.addEventListener("blur", function (){
    if (correo.value === ""){
        tipoCorreo.textContent = "El correo es obligatorio.";
    } else {
        tipoCorreo-textContent = "Correo registrado.";
    }
});

estudiante.addEventListener("change", function () {
    if (estudiante.value === "principiante") {
        infoEstudiante.textContent = "Nivel basico de estudios.";
    } else if (estudiante.value === "intermedio") {
        infoEstudiante.textContent = "Nivel medio de estudios.";
    } else if (estudiante.value === "avanzado") {
        infoEstudiante.textContent = "Nivel alto en estudios.";
    } else {
        infoEstudiante.textContent = "";
    }
});

/* Reto adicional */
nombre.addEventListener("input", function () {
    if (nombre.value === "") {
        vistaNombre.textContent = "";
    } else {
        vistaNombre.textContent = "Participante: " + nombre.value + " || " + nombre.value.length + " caracteres";
    }
});

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let valorEdad = Number(edad.value);

    let nombreValido = nombre.value !== "";
    let edadValida = valorEdad >= 14 && valorEdad <= 99;
    let modalidadValida = modalidad.value !== "";
    let correoValido = correo.value !== "";
    let estudianteValido = estudiante.value !== "";

    if (nombreValido && edadValida && modalidadValida && correoValido && estudianteValido) {
        resultado.textContent = "Registro confirmado: " + nombre.value + ", " + edad.value + " años, nivel " + estudiante.value + ".";
    } else {
        resultado.textContent = "Revise los campos: hay datos vacíos o inválidos.";
    }
});

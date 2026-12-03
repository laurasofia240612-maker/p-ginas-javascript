const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operacion = document.getElementById("operacion");
const resultado = document.getElementById("resultado");
const mensaje = document.getElementById("mensaje");

function calcular() {
    mensaje.textContent = "";
    resultado.value = "";

    if (num1.value === "" || num2.value === "") {
        mensaje.textContent = "Ingresa los dos números.";
        return;
    }

    const a = Number(num1.value);
    const b = Number(num2.value);
    let r;

    switch (operacion.value) {
        case "suma":
            r = a + b;
            break;
        case "resta":
            r = a - b;
            break;
        case "multiplicacion":
            r = a * b;
            break;
        case "division":
            if (b === 0) {
                mensaje.textContent = "No se puede dividir entre cero.";
                return;
            }
            r = a / b;
            break;
    }

    resultado.value = Math.round(r * 100000) / 100000;
}

num1.addEventListener("input", calcular);
num2.addEventListener("input", calcular);
operacion.addEventListener("change", calcular);
function saludar() {
    let titulo = document.getElementById("titulo-principal");
    alert("Hola, Bienvenido a mi portfolio.");
}

function enviarFormulario() {
    let nombre = document.getElementById("nombre-input").value;
    let form = document.getElementById("mensaje-form");

    if (nombre === "") {
        form.innerText = "Error: El campo de nombre está vacío.";
        form.style.color = "red"; 
    } else {
        form.innerText = "¡Formulario enviado! Gracias por contactarme, " + nombre + ".";
        form.style.color = "blue";
    }
}
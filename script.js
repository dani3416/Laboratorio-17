// --- JavaScript para validar el formulario ---
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name && email && message){
        document.getElementById("response").innerText = "¡Formulario enviado correctamente!";
    } else {
        document.getElementById("response").innerText = "Por favor, completa todos los campos.";
    }
});

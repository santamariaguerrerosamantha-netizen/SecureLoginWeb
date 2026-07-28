document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const usuario =
        document.getElementById("usuario").value;

    const password =
        document.getElementById("password").value;

 if (!validarPassword(password)) {

    alert(
        "La contraseña no cumple las políticas de seguridad.\n\n" +
        "Debe contener:\n" +
        "• Mínimo 8 caracteres\n" +
        "• Una letra mayúscula\n" +
        "• Una letra minúscula\n" +
        "• Un número\n" +
        "• Un carácter especial"
    );

    return;
}

if (usuario === "admin" && password === "Admin123*") {

    window.location.href = "otp.html";

} else {

    alert("Usuario o contraseña incorrectos.");

}
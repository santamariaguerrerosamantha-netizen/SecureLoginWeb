let intentos = 0;

document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const usuario =
        document.getElementById("usuario").value;

    const password =
        document.getElementById("password").value;

    if(usuario==="admin" && password==="Admin123*"){

        intentos = 0;

        window.location.href="otp.html";

    }else{

        intentos++;

        if(intentos>=3){

            alert("Cuenta bloqueada temporalmente por demasiados intentos.");

            return;

        }

        alert(
            "Usuario o contraseña incorrectos.\n\n" +
            "Intento " + intentos + " de 3."
        );

    }

});
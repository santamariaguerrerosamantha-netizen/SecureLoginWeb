let intentosFallidos = 0;
const MAX_INTENTOS = 3;

const USUARIO_CORRECTO = "admin";
const PASSWORD_CORRECTO = "Admin123*";

const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;

    // Validar campos vacíos
    if (usuario === "" || password === "") {
        alert("Debe ingresar el usuario y la contraseña.");
        return;
    }

    // Validar que la contraseña tenga formato robusto
    if (!validarPassword(password)) {
        alert(
            "La contraseña no cumple con las políticas de seguridad.\n\n" +
            "Debe contener:\n" +
            "• Mínimo 8 caracteres\n" +
            "• Una letra mayúscula\n" +
            "• Una letra minúscula\n" +
            "• Un número\n" +
            "• Un carácter especial"
        );
        return;
    }

    // Verificar credenciales
    if (
        usuario === USUARIO_CORRECTO &&
        password === PASSWORD_CORRECTO
    ) {
        intentosFallidos = 0;

        // Generar código OTP de seis dígitos
        const codigoOTP = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Guardar el código durante la simulación
        sessionStorage.setItem("codigoOTP", codigoOTP);
        sessionStorage.setItem("usuarioAutenticado", usuario);
        sessionStorage.setItem(
            "expiracionOTP",
            (Date.now() + 5 * 60 * 1000).toString()
        );

        // Simulación del SMS
        alert(
            "Credenciales correctas.\n\n" +
            "Se ha enviado un código de seguridad al teléfono móvil registrado.\n\n" +
            "Código OTP de prueba: " + codigoOTP +
            "\n\nEl código vence en 5 minutos."
        );

        window.location.href = "otp.html";
        return;
    }

    // Credenciales incorrectas
    intentosFallidos++;

    const intentosRestantes = MAX_INTENTOS - intentosFallidos;

    if (intentosFallidos >= MAX_INTENTOS) {
        formulario.querySelector("button").disabled = true;

        alert(
            "Cuenta bloqueada temporalmente por superar " +
            MAX_INTENTOS +
            " intentos fallidos."
        );

        setTimeout(function () {
            intentosFallidos = 0;
            formulario.querySelector("button").disabled = false;

            alert(
                "El bloqueo temporal terminó. Puede intentar nuevamente."
            );
        }, 10000);

        return;
    }

    alert(
        "Usuario o contraseña incorrectos.\n\n" +
        "Intentos restantes: " +
        intentosRestantes
    );
});
const formularioOTP = document.getElementById("otpForm");
const mensajeOTP = document.getElementById("mensajeOTP");

formularioOTP.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const codigoIngresado =
        document.getElementById("codigo").value.trim();

    const codigoGuardado =
        sessionStorage.getItem("codigoOTP");

    const expiracion =
        Number(sessionStorage.getItem("expiracionOTP"));

    if (!codigoGuardado || !expiracion) {
        alert(
            "No existe un código activo. Inicie sesión nuevamente."
        );

        window.location.href = "login.html";
        return;
    }

    if (Date.now() > expiracion) {
        sessionStorage.removeItem("codigoOTP");
        sessionStorage.removeItem("expiracionOTP");

        alert(
            "El código OTP ha vencido. Inicie sesión nuevamente."
        );

        window.location.href = "login.html";
        return;
    }

    if (!/^\d{6}$/.test(codigoIngresado)) {
        mensajeOTP.textContent =
            "El código debe contener exactamente seis números.";

        return;
    }

    if (codigoIngresado === codigoGuardado) {
        sessionStorage.removeItem("codigoOTP");
        sessionStorage.removeItem("expiracionOTP");

        alert("Código correcto. Acceso autorizado.");

        window.location.href = "dashboard.html";
    } else {
        mensajeOTP.textContent =
            "Código incorrecto. Verifique el mensaje enviado al teléfono.";
    }
});
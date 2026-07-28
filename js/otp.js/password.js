function validarPassword(password) {

    // Mínimo 8 caracteres
    if (password.length < 8) {
        return false;
    }

    // Al menos una mayúscula
    if (!/[A-Z]/.test(password)) {
        return false;
    }

    // Al menos una minúscula
    if (!/[a-z]/.test(password)) {
        return false;
    }

    // Al menos un número
    if (!/[0-9]/.test(password)) {
        return false;
    }

    // Al menos un carácter especial
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return false;
    }

    return true;

}
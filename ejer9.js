function validarFormulario(event) {
    event.preventDefault();

    validarNombre();
    validarEmail();
    validarPassword();
    validarComentarios();
    
    // Verificar si hay errores
    const errorNombre = document.getElementById('errorNombre').textContent;
    const errorEmail = document.getElementById('errorEmail').textContent;
    const errorPassword = document.getElementById('errorPassword').textContent;
    const errorComentarios = document.getElementById('errorComentarios').textContent;
    
    if (errorNombre === '' && errorEmail === '' && errorPassword === '' && errorComentarios === '') {
        alert('¡Formulario válido! Enviando datos...');
    } else {
        alert('Por favor, corrige los errores en el formulario.');
    }
}

function validarNombre() {
    const nombre = document.getElementById('nombre').value.trim();
    const errorElement = document.getElementById('errorNombre');
    
    if (nombre === '') {
        errorElement.textContent = 'El nombre es obligatorio.';
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarEmail() {
    const email = document.getElementById('email').value.trim();
    const errorElement = document.getElementById('errorEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        errorElement.textContent = 'El email es obligatorio.';
        return false;
    } else if (!emailRegex.test(email)) {
        errorElement.textContent = 'Por favor, introduce un email válido.';
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarPassword() {
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('errorPassword');
    
    if (password === '') {
        errorElement.textContent = 'La contraseña es obligatoria.';
        return false;
    } else if (password.length < 6) {
        errorElement.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        return false;
    } else if (!/[a-z]/.test(password)) {
        errorElement.textContent = 'La contraseña debe contener al menos una letra minúscula.';
        return false;
    } else if (!/[A-Z]/.test(password)) {
        errorElement.textContent = 'La contraseña debe contener al menos una letra mayúscula.';
        return false;
    } else if (!/\d/.test(password)) {
        errorElement.textContent = 'La contraseña debe contener al menos un dígito.';
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarComentarios() {
    const comentarios = document.getElementById('comentarios').value.trim();
    const errorElement = document.getElementById('errorComentarios');
    
    if (comentarios === '') {
        errorElement.textContent = 'Los comentarios son obligatorios.';
        return false;
    } else if (comentarios.length > 50) {
        errorElement.textContent = 'Los comentarios no pueden exceder los 50 caracteres.';
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}
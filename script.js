const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const edad = document.getElementById("edad");
const enviar = document.getElementById("enviar");

function validarFormulario() {
  if (
    validarNombre() &&
    validarCorreo() &&
    validarPassword() &&
    validarConfirmar() &&
    validarEdad()
  ) {
    enviar.disabled = false;
  } else {
    enviar.disabled = true;
  }
}

function validarNombre() {
  if (nombre.value.length < 3) {
    errorNombre.textContent = "Mínimo 3 caracteres";
    nombre.className = "invalido";
    return false;
  }
  errorNombre.textContent = "";
  nombre.className = "valido";
  return true;
}

function validarCorreo() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(correo.value)) {
    errorCorreo.textContent = "Correo inválido";
    correo.className = "invalido";
    return false;
  }
  errorCorreo.textContent = "";
  correo.className = "valido";
  return true;
}

function validarPassword() {
  const regex = /^(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!regex.test(password.value)) {
    errorPassword.textContent = "Debe tener 8 caracteres, número y símbolo";
    password.className = "invalido";
    return false;
  }
  errorPassword.textContent = "";
  password.className = "valido";
  return true;
}

function validarConfirmar() {
  if (confirmar.value !== password.value) {
    errorConfirmar.textContent = "No coinciden";
    confirmar.className = "invalido";
    return false;
  }
  errorConfirmar.textContent = "";
  confirmar.className = "valido";
  return true;
}

function validarEdad() {
  if (edad.value < 18) {
    errorEdad.textContent = "Debe ser mayor de edad";
    edad.className = "invalido";
    return false;
  }
  errorEdad.textContent = "";
  edad.className = "valido";
  return true;
}

[nombre, correo, password, confirmar, edad].forEach(campo => {
  campo.addEventListener("input", validarFormulario);
});

document.getElementById("formulario").addEventListener("submit", e => {
  e.preventDefault();
  alert("Formulario validado correctamente");
});

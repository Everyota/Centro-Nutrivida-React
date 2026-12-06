const patronCorreo =
  /^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;

export function validarCorreo(correo) {
  if (correo.trim() === "") {
    return "El correo es obligatorio.";
  }

  if (correo.length > 100) {
    return "El correo no puede superar los 100 caracteres.";
  }


  return "";
}

export function validarNoEstaVacio (texto, mensajeError) {
  if (texto.trim() === "") {
    return mensajeError;
  }
  return "";
}

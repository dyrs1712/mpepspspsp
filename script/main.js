const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
  // Cada clic activa o desactiva el fondo verde.
  const activo = document.body.classList.toggle("activo");

  if (activo) {
    mensaje.textContent = "¡Funciona! El botón responde.";
    boton.textContent = "Volver al inicio";
  } else {
    mensaje.textContent = "Esta es mi primera página web.";
    boton.textContent = "Probar botón";
  }
});

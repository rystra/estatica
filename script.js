// Validación estricta de formularios
document.addEventListener("DOMContentLoaded", () => {
  const formRegistro = document.getElementById("formRegistro");

  formRegistro.addEventListener("submit", (e) => {
    const curp = formRegistro.curp.value.trim();
    const control = formRegistro.control.value.trim();

    // Validación CURP: 18 caracteres alfanuméricos en mayúsculas
    const regexCurp = /^[A-Z0-9]{18}$/;
    if (!regexCurp.test(curp)) {
      alert("❌ La CURP debe tener 18 caracteres en mayúsculas y números.");
      e.preventDefault();
      return;
    }

    // Validación número de control: máximo 10 caracteres
    if (control.length > 10) {
      alert("❌ El número de control no puede exceder 10 caracteres.");
      e.preventDefault();
      return;
    }
  });
});

// Marca la pestaña activa en el menú superior
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

// Feedback visual al descargar el archivo ZIP
const downloadBtn = document.getElementById("downloadBtn");

if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    const label = downloadBtn.querySelector("span");
    const originalText = label.textContent;

    label.textContent = "Descargando Sfera...";

    setTimeout(() => {
      label.textContent = originalText;
    }, 2500);
  });
}
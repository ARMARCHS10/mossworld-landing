// Marca la pestaña activa en el menú superior
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

// Feedback visual en botones de descarga
function attachDownloadFeedback(buttonId, loadingText) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  btn.addEventListener("click", () => {
    const label = btn.querySelector("span");
    const originalText = label.textContent;
    label.textContent = loadingText;

    setTimeout(() => {
      label.textContent = originalText;
    }, 2400);
  });
}

attachDownloadFeedback("downloadZipBtn", "Descargando ZIP...");
attachDownloadFeedback("cardZipBtn", "Descargando ZIP...");
attachDownloadFeedback("downloadGddBtn", "Descargando PDF...");
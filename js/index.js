if (window.location.hash === "#servicios_index") {
  const el = document.getElementById("servicios_index");
  if (el) {
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  }
}
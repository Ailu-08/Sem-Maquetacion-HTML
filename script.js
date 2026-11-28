/* =========================================================
   HUELLAS - MENU RESPONSIVE
   Navegación MOBILE y tablet 
   ========================================================= */
(() => {
  function iniciarMenuMovil() {
    const botonMenu = document.querySelector(".boton-menu");
    const navegacion = document.querySelector(".navegacion");

    if (!botonMenu || !navegacion) {
      return;
    }

    const enlaces = navegacion.querySelectorAll("a");
    const quiebreTablet = window.matchMedia("(min-width: 48rem)");

    function actualizarEstado(abrir) {
      navegacion.classList.toggle("esta-abierta", abrir);
      botonMenu.classList.toggle("esta-activo", abrir);
      botonMenu.setAttribute("aria-expanded", String(abrir));
      botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    }

    botonMenu.addEventListener("click", (evento) => {
      evento.stopPropagation();
      const estaAbierto = navegacion.classList.contains("esta-abierta");
      actualizarEstado(!estaAbierto);
    });

    enlaces.forEach((enlace) => {
      enlace.addEventListener("click", () => {
        actualizarEstado(false);
      });
    });

    document.addEventListener("click", (evento) => {
      const clicDentro =
        navegacion.contains(evento.target) || botonMenu.contains(evento.target);
      if (!clicDentro && navegacion.classList.contains("esta-abierta")) {
        actualizarEstado(false);
      }
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && navegacion.classList.contains("esta-abierta")) {
        actualizarEstado(false);
        botonMenu.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (quiebreTablet.matches && navegacion.classList.contains("esta-abierta")) {
        actualizarEstado(false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarMenuMovil);
  } else {
    iniciarMenuMovil();
  }
})();
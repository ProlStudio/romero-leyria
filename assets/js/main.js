/**
 * Estudio Jurídico Romero Leyria y Asociados — Production Interface
 * PROL Profesional | Vertical: Abogados
 *
 * PRODUCTION DEPENDENCY — WhatsApp number
 * -----------------------------------------------------------------------
 * No WhatsApp/phone number was provided in the Production Brief.
 * PROL_CONFIG.whatsappNumber below is a placeholder and MUST be replaced
 * with the client's real number (international format, digits only,
 * e.g. "5493544123456") before this site goes live. Every WhatsApp link
 * on the site (floating button + contact form redirect) reads from this
 * single value — replacing it here is the only change required.
 * See README.md → "Reemplazos requeridos antes del lanzamiento".
 */
window.PROL_CONFIG = {
  whatsappNumber: "5493512658754", // formato wa.me: solo dígitos, sin "+"
  studioName: "Estudio Jurídico Romero Leyria y Asociados"
};

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScroll();
    initMobileNav();
    initFaqAccordions();
    initFloatingWhatsapp();
    initContactForm();
    initFooterYear();
    initMotivoPreselect();
  });

  /* ---------------------------------------------------------------------
   * Sticky header: subtle elevation once the page scrolls
   * ------------------------------------------------------------------- */
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var onScroll = function () {
      if (window.scrollY > 8) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------
   * Mobile navigation toggle
   * ------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    var scrim = document.querySelector(".nav-scrim");
    if (!toggle || !nav) return;

    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      if (scrim) scrim.classList.remove("is-visible");
      document.body.style.overflow = "";
    }

    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      if (scrim) scrim.classList.add("is-visible");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    if (scrim) {
      scrim.addEventListener("click", closeNav);
    }

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------------------------------------------------------------------
   * FAQ accordion — accessible show/hide
   * ------------------------------------------------------------------- */
  function initFaqAccordions() {
    var items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    items.forEach(function (item) {
      var button = item.querySelector(".faq-item__question");
      var answer = item.querySelector(".faq-item__answer");
      if (!button || !answer) return;

      button.addEventListener("click", function () {
        var isOpen = item.getAttribute("data-open") === "true";

        items.forEach(function (other) {
          var otherAnswer = other.querySelector(".faq-item__answer");
          var otherButton = other.querySelector(".faq-item__question");
          other.setAttribute("data-open", "false");
          if (otherButton) otherButton.setAttribute("aria-expanded", "false");
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        });

        if (!isOpen) {
          item.setAttribute("data-open", "true");
          button.setAttribute("aria-expanded", "true");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
   * WhatsApp helpers
   * ------------------------------------------------------------------- */
  function buildWhatsappUrl(message) {
    var number = (window.PROL_CONFIG && window.PROL_CONFIG.whatsappNumber) || "";
    var base = "https://wa.me/" + number;
    if (message) {
      return base + "?text=" + encodeURIComponent(message);
    }
    return base;
  }

  function initFloatingWhatsapp() {
    // querySelectorAll, not querySelector: cada página tiene varios botones
    // con [data-whatsapp-floating] (flotante, CTA final, footer). Con
    // querySelector solo se actualizaba el primero del DOM — los demás
    // quedaban con href="#" y, por tener target="_blank", al hacer clic
    // abrían una pestaña nueva apuntando a la página actual (efecto
    // "me manda al Home").
    var elements = document.querySelectorAll("[data-whatsapp-floating]");
    if (!elements.length) return;
    var defaultMessage = "Hola, me gustaría hacer una consulta con " +
      (window.PROL_CONFIG.studioName || "el estudio") + ".";
    var url = buildWhatsappUrl(defaultMessage);
    elements.forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  /* ---------------------------------------------------------------------
   * Contact form → redirects to WhatsApp with a pre-filled message
   * (PROL_BASE default submission behavior; no backend submission)
   * ------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nombre = (form.querySelector("#nombre") || {}).value || "";
      var telefono = (form.querySelector("#telefono") || {}).value || "";
      var motivo = form.querySelector("#motivo");
      var motivoTexto = motivo && motivo.selectedIndex > -1 ? motivo.options[motivo.selectedIndex].text : "";

      var lines = [
        "Hola, mi nombre es " + nombre + ".",
        motivoTexto ? "Motivo de consulta: " + motivoTexto + "." : "",
        telefono ? "Mi teléfono de contacto es " + telefono + "." : "",
        "Quisiera coordinar una consulta inicial."
      ].filter(Boolean);

      var message = lines.join(" ");
      var redirectNotice = document.querySelector("[data-redirect-notice]");
      if (redirectNotice) {
        redirectNotice.hidden = false;
      }

      window.location.href = buildWhatsappUrl(message);
    });
  }

  /* ---------------------------------------------------------------------
   * Contact form — preselect "Motivo de consulta" from ?motivo= query
   * (used by the links on areas-de-practica.html)
   * ------------------------------------------------------------------- */
  function initMotivoPreselect() {
    var select = document.getElementById("motivo");
    if (!select) return;
    var params = new URLSearchParams(window.location.search);
    var motivo = params.get("motivo");
    if (!motivo) return;
    var option = select.querySelector('option[value="' + motivo + '"]');
    if (option) select.value = motivo;
  }

  /* ---------------------------------------------------------------------
   * Footer — dynamic copyright year
   * ------------------------------------------------------------------- */
  function initFooterYear() {
    var el = document.querySelector("[data-current-year]");
    if (el) el.textContent = new Date().getFullYear();
  }
})();

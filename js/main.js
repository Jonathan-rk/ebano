// Espaço Ébano — mobile nav, scroll reveal, grain-line draw-in, footer year, contact form.

(function () {
  "use strict";

  // ---- mobile nav toggle ----
  var toggle = document.querySelector("[data-nav-toggle]");
  var panel = document.querySelector("[data-nav-panel]");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var isOpen = !panel.hasAttribute("hidden");
      if (isOpen) {
        panel.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      } else {
        panel.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- scrollspy: highlight nav link for the section in view ----
  var spySections = Array.from(document.querySelectorAll("main [data-section]"));
  var spyLinks = document.querySelectorAll("[data-scrollspy] .nav__link");
  if ("IntersectionObserver" in window && spySections.length && spyLinks.length) {
    var spyIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("id");
          spyLinks.forEach(function (link) {
            var match = link.getAttribute("href") === "#" + id;
            if (match) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    spySections.forEach(function (section) { spyIo.observe(section); });
  }

  // ---- footer year ----
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- scroll reveal + grain-line draw-in ----
  var revealTargets = document.querySelectorAll("[data-reveal], [data-reveal-grain]");
  if ("IntersectionObserver" in window && revealTargets.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---- contact form -> WhatsApp deep link ----
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var nome = (data.get("nome") || "").toString().trim();
      var contato = (data.get("contato") || "").toString().trim();
      var textura = (data.get("textura") || "").toString().trim();
      var mensagem = (data.get("mensagem") || "").toString().trim();

      var lines = ["Olá! Vim pelo site do Espaço Ébano."];
      if (nome) lines.push("Nome: " + nome);
      if (contato) lines.push("Contato: " + contato);
      if (textura) lines.push("Textura: " + textura);
      if (mensagem) lines.push("Mensagem: " + mensagem);

      var url = "https://api.whatsapp.com/send/?phone=5547984562015&text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }
})();

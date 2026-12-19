/* Menú de tres líneas y aparición suave (fundido) al hacer scroll.
   Si el navegador no soporta el efecto o hay "reducir movimiento", todo se ve normal. */
(function () {
  var d = document, root = d.documentElement;

  d.addEventListener("DOMContentLoaded", function () {
    var b = d.getElementById("menu-btn"), m = d.getElementById("menu");
    if (!b || !m) return;
    function cerrar() { m.hidden = true; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Abrir menú"); }
    b.addEventListener("click", function () {
      var abrir = m.hidden;
      m.hidden = !abrir;
      b.setAttribute("aria-expanded", abrir ? "true" : "false");
      b.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    });
    m.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(); });
    d.addEventListener("click", function (e) { if (!m.hidden && !m.contains(e.target) && !b.contains(e.target)) cerrar(); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
  });

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) return;
  root.classList.add("js");
  d.addEventListener("DOMContentLoaded", function () {
    var els = d.querySelectorAll(
      "#cuenta-bloque > *, .in > *:not(dl), .in dl > *, .fila > *, .sub > *, footer"
    );
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.setProperty("--d", (n++ * 90) + "ms");
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    for (var i = 0; i < els.length; i++) { els[i].classList.add("reveal"); io.observe(els[i]); }
  });
})();

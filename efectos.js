/* Efecto de aparición suave (fundido) al hacer scroll. Si el navegador no lo soporta
   o la persona tiene activada la opción de "reducir movimiento", todo se ve normal. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) return;
  root.classList.add("js");
  d.addEventListener("DOMContentLoaded", function () {
    var els = d.querySelectorAll(
      ".hero > *:not(.bleed2):not(.marco), nav, .sub > *, .in > *:not(dl):not(ol), .in dl > *, .in ol > li, footer"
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

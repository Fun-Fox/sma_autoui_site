/* 文档站动效：滚动进场 + 鼠标光晕。兼容 Material 的 instant navigation。 */
(function () {
  "use strict";

  var reduce = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  function reveal(root) {
    var nodes = (root || document).querySelectorAll("[data-reveal]");
    if (!nodes.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var index = Number(el.getAttribute("data-reveal") || 1);
          el.style.setProperty("--lx-delay", Math.min(index, 6) * 80 + "ms");
          el.classList.add("is-in");
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach(function (node) {
      if (node.classList.contains("is-in")) return;
      io.observe(node);
    });
  }

  function spotlight(root) {
    (root || document).querySelectorAll(".lx-card").forEach(function (card) {
      if (card.dataset.lxBound) return;
      card.dataset.lxBound = "1";
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  function counters(root) {
    if (reduce) return;
    (root || document).querySelectorAll("[data-count]").forEach(function (node) {
      if (node.dataset.lxCounted) return;
      var target = Number(node.getAttribute("data-count"));
      if (!isFinite(target)) return;
      node.dataset.lxCounted = "1";
      var suffix = node.getAttribute("data-suffix") || "";
      var started = false;
      var run = function () {
        if (started) return;
        started = true;
        var begin = performance.now();
        var tick = function (now) {
          var progress = Math.min(1, (now - begin) / 1000);
          var eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = Math.round(target * eased) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      if (!("IntersectionObserver" in window)) {
        run();
        return;
      }
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            run();
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.5 }
      );
      io.observe(node);
    });
  }

  function init(root) {
    reveal(root);
    spotlight(root);
    counters(root);
  }

  if (typeof window.document$ !== "undefined" && window.document$.subscribe) {
    window.document$.subscribe(function () {
      init(document);
    });
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      init(document);
    });
  } else {
    init(document);
  }
})();
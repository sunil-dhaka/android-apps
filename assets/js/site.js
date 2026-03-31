(() => {
  // Typewriter effect for terminal demos
  const el = document.getElementById("demo");
  if (el) {
    const original = el.textContent || "";
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!prefersReduced) {
      el.textContent = "";
      const lines = original.split("\n");
      const chunkDelay = 16;
      const lineDelay = 140;
      let i = 0;
      let j = 0;
      const tick = () => {
        if (i >= lines.length) return;
        const line = lines[i];
        if (j <= line.length) {
          el.textContent += line.slice(j, j + 1);
          j += 1;
          window.setTimeout(tick, chunkDelay);
          return;
        }
        el.textContent += "\n";
        i += 1;
        j = 0;
        window.setTimeout(tick, lineDelay);
      };
      window.setTimeout(tick, 260);
    }
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
})();

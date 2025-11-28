document.addEventListener("DOMContentLoaded", () => {
  // Year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Kits shipped counter
  const counterEl = document.getElementById("kits-count");
  if (counterEl) {
    const target = 12;
    let started = false;

    const animate = () => {
      if (started) return;
      started = true;
      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const value = Math.floor(eased * target);
        counterEl.textContent = value.toString();
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counterEl.textContent = target.toString();
        }
      };

      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.4 }
      );
      observer.observe(counterEl);
    } else {
      // fallback
      animate();
    }
  }
});

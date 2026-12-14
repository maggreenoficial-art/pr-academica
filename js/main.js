(() => {
  // Pixel do Meta: registra cliques nos botões de contato
  document.querySelectorAll("[data-pixel-event]").forEach((el) => {
    el.addEventListener("click", () => {
      const eventName = el.getAttribute("data-pixel-event");
      if (eventName && typeof window.fbq === "function") {
        window.fbq("track", eventName);
      }
    });
  });

  if (!("IntersectionObserver" in window)) return;

  // Botão flutuante aparece depois que o topo sai da tela
  const hero = document.querySelector(".landing");
  const floatBtn = document.querySelector(".wa-float");
  if (hero && floatBtn) {
    new IntersectionObserver(([entry]) => {
      floatBtn.classList.toggle("is-visible", !entry.isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  }

  // Entrada suave dos blocos ao rolar
  const items = document.querySelectorAll(".section-head, .categoria, .cta-box, .passos, .faq-grid");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
})();

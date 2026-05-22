document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');
  const heroPhoto = document.querySelector(".photo-frame img");

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (heroPhoto) {
    const frame = heroPhoto.closest(".photo-frame");
    const markMissing = () => frame?.classList.add("is-missing");
    const markLoaded = () => frame?.classList.remove("is-missing");

    if (heroPhoto.complete && heroPhoto.naturalWidth === 0) {
      markMissing();
    }

    heroPhoto.addEventListener("error", markMissing);
    heroPhoto.addEventListener("load", markLoaded);
  }
});

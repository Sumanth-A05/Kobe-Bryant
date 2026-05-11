// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Smooth in-page anchor scrolling already handled via CSS scroll-behavior.
// Subtle parallax on hero image
const heroImg = document.querySelector(".hero-bg img");
if (heroImg) {
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroImg.style.transform = `translateY(${y * 0.25}px) scale(${1 + y * 0.0003})`;
    }
  }, { passive: true });
}

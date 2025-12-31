const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document
  .querySelectorAll(".fade-up, .fade-left, .fade-right")
  .forEach(el => observer.observe(el));

window.addEventListener("load", () => {
  const navbar = document.querySelector(".custom-navbar");
  navbar.style.opacity = "0";
  navbar.style.transform = "translateY(-20px)";

  setTimeout(() => {
    navbar.style.transition = "0.6s ease";
    navbar.style.opacity = "1";
    navbar.style.transform = "translateY(0)";
  }, 200);
});

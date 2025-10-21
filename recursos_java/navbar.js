document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  toggleBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
    toggleBtn.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("show");
      toggleBtn.classList.remove("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
      menu.classList.remove("show");
      toggleBtn.classList.remove("active");
    }
  });
});

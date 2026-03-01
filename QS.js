document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("main-header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      header.classList.add("solid");
    } else {
      header.classList.remove("solid");
    }
  });
});

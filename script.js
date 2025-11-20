document.querySelector("#btn-kepoin").addEventListener("click", function () {
  // Membuka scroll
  document.body.classList.remove("lock-scroll");

  // Scroll otomatis ke section about
  const target = document.querySelector("#about");
  target.scrollIntoView({ behavior: "smooth" });
});

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

const scrollSpy = new bootstrap.ScrollSpy(document.body, {
  target: "#navbar",
  offset: 80,
});

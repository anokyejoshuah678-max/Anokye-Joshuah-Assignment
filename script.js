// ================= NAVBAR TOGGLE =================
function toggleMenu() {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
}

// Close menu when a link is clicked (mobile UX improvement)
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".main-nav");
    if (nav.classList.contains("open")) {
      nav.classList.remove("open");
    }
  });
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }
  });
});

// ================= ACTIVE LINK HIGHLIGHT =================
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".main-nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ================= OPTIONAL: BACK TO TOP =================
const backToTop = document.querySelector(".site-footer a[href='#home']");
if (backToTop) {
  backToTop.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector("#home").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

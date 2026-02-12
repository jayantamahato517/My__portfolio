// ===== Smooth Scrolling for Navbar =====
document.querySelector(".home").addEventListener("click", () => {
  document.querySelector("header").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".about").addEventListener("click", () => {
  document.querySelector(".about_me").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".skills").addEventListener("click", () => {
  document.querySelector(".container").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".experiences").addEventListener("click", () => {
  document.querySelector(".project").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".contact").addEventListener("click", () => {
  document.querySelector(".contact_me").scrollIntoView({ behavior: "smooth" });
});

// ===== Resume Download =====
document.querySelector(".main a").addEventListener("click", (e) => {
  e.preventDefault();
  window.open("resume.pdf", "_blank"); // put resume.pdf in project folder
});

// ===== Social Media Links =====
const icons = document.querySelectorAll(".logo i");

icons[0].addEventListener("click", () => {
  window.open("https://www.instagram.com/jayanta__136?igsh=dGFteDlucGx5ODRp", "_blank");
});

icons[1].addEventListener("click", () => {
  window.open("https://www.linkedin.com/", "_blank");
});

icons[2].addEventListener("click", () => {
  window.open("https://github.com/jayantamahato517", "_blank");
});

icons[3].addEventListener("click", () => {
  window.location.href = "mailto:jayanta@example.com";
});

// ===== Navbar Active Effect on Scroll =====
const sections = document.querySelectorAll("header, .container, .about_me, .project, .contact_me");
const navItems = document.querySelectorAll(".navbar p");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.className;
    }
  });

  navItems.forEach(item => {
    item.classList.remove("active");
    if (item.classList.contains(current)) {
      item.classList.add("active");
    }
  });
});


document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        card.style.borderColor = "orangered";
    });
});


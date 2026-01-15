
const roles = [
  "Java Full Stack Developer",
  "Backend Logic Enthusiast",
  "Problem Solver with Java",
  "Building Real-World Applications"
];

let roleIndex = 0;
let charIndex = 0;
const typingEl = document.getElementById("typing-text");

function typeRole() {
  if (charIndex < roles[roleIndex].length) {
    typingEl.textContent += roles[roleIndex][charIndex++];
    setTimeout(typeRole, 70);
  } else {
    setTimeout(eraseRole, 1500);
  }
}

function eraseRole() {
  if (charIndex > 0) {
    typingEl.textContent = roles[roleIndex].substring(0, --charIndex);
    setTimeout(eraseRole, 40);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    typeRole();
  }
}

typeRole();



// About section reveal
const aboutContent = document.querySelector(".about-content");

const aboutObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.3 }
);

aboutObserver.observe(aboutContent);






/* ===== NAVBAR SCROLL EFFECT ===== */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach(section => {
  section.classList.add("reveal");
  observer.observe(section);
});

/* ===== SKILL BAR ANIMATION ===== */
const skillBars = document.querySelectorAll(".skill-bar span");

const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const value = entry.target.dataset.skill;
        entry.target.style.width = value + "%";
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach(bar => skillObserver.observe(bar));


  function openCert(src) {
    document.getElementById("certModal").style.display = "flex";
    document.getElementById("certImg").src = src;
  }

  function closeCert() {
    document.getElementById("certModal").style.display = "none";
  }






/* ===== GLOW CURSOR MOVE ===== */
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});




/* ===== MOUSE PARALLAX ===== */
const heroText = document.querySelector(".hero-content");
const heroGif = document.querySelector(".hero-gif");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 30;
  const y = (window.innerHeight / 2 - e.clientY) / 30;

  heroText.style.transform = `translate(${x}px, ${y}px)`;
  heroGif.style.transform = `translate(${-x}px, ${-y}px)`;
});

const typedRoles = [
  "Cyber Security Specialist",
  "Ethical Hacker",
  "Red Team Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typedText = document.getElementById("typedText");
const yearEl = document.getElementById("year");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

function typeEffect() {
  const current = typedRoles[roleIndex];
  if (!typedText) return;

  if (!deleting) {
    typedText.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typedText.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % typedRoles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 75);
}

typeEffect();

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("progress-wrap")) {
          entry.target.querySelectorAll("[data-progress]").forEach((bar) => {
            bar.style.width = `${bar.dataset.progress}%`;
          });
        }
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal, .progress-wrap").forEach((el) => observer.observe(el));

const parallaxEls = document.querySelectorAll(".parallax");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  parallaxEls.forEach((el) => {
    const speed = Number(el.dataset.parallax || 0.12);
    el.style.transform = `translateY(${y * speed}px)`;
  });
});

const cursor = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", (e) => {
  if (!cursor) return;
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

const tiltCards = document.querySelectorAll(".tilt");
tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg)";
  });
});

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const errors = {
      name: "",
      email: "",
      message: ""
    };

    if (!name.value.trim()) errors.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) errors.email = "Enter a valid email.";
    if (message.value.trim().length < 10) errors.message = "Message must be at least 10 characters.";

    document.getElementById("nameError").textContent = errors.name;
    document.getElementById("emailError").textContent = errors.email;
    document.getElementById("messageError").textContent = errors.message;

    if (!errors.name && !errors.email && !errors.message) {
      form.reset();
      alert("Message validated successfully. Connect this form to your backend or service.");
    }
  });
}

const rippleButtons = document.querySelectorAll(".ripple");
rippleButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    ripple.className = "ripple-anim";
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
});

const style = document.createElement("style");
style.textContent = `
  .ripple { position: relative; isolation: isolate; }
  .ripple-anim {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.4);
    transform: scale(0);
    animation: rippleAnim 650ms ease-out;
    pointer-events: none;
    z-index: -1;
  }
  @keyframes rippleAnim {
    to {
      transform: scale(2.5);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

const matrixCanvas = document.getElementById("matrixCanvas");
if (matrixCanvas) {
  const ctx = matrixCanvas.getContext("2d");
  const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let width;
  let height;
  let cols;
  let drops;

  function resizeCanvas() {
    width = matrixCanvas.width = window.innerWidth;
    height = matrixCanvas.height = window.innerHeight;
    cols = Math.floor(width / 18);
    drops = Array.from({ length: cols }, () => Math.random() * -100);
  }

  function drawMatrix() {
    ctx.fillStyle = "rgba(11, 15, 25, 0.08)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#00ff9f";
    ctx.font = "12px monospace";

    for (let i = 0; i < drops.length; i += 1) {
      const char = letters[Math.floor(Math.random() * letters.length)];
      ctx.fillText(char, i * 18, drops[i] * 18);
      if (drops[i] * 18 > height && Math.random() > 0.985) drops[i] = 0;
      drops[i] += 0.45;
    }
  }

  resizeCanvas();
  setInterval(drawMatrix, 75);
  window.addEventListener("resize", resizeCanvas);
}

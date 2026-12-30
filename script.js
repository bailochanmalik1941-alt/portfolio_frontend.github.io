// Mobile menu
const menuIcon = document.querySelector("#menu-icon");
const navLinks = document.querySelector("#nav-links");
menuIcon.addEventListener("click", () => navLinks.classList.toggle("active"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("active")));

// Typing animation
const roles = ["Frontend Developer", "Data Analyst", "Graphic Designer"];
const el = document.querySelector("#typing");
let r = 0, c = 0, del = false;
(function type() {
  const word = roles[r];
  el.textContent = word.slice(0, c);
  if (!del && c++ === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && --c === 0) { del = false; r = (r + 1) % roles.length; }
  setTimeout(type, del ? 40 : 90);
})();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((n, i) => { n.style.transitionDelay = (i % 4) * 0.1 + "s"; io.observe(n); });

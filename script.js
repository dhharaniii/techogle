/* SPLIT TEXT ANIMATION */
const splitText = document.querySelector(".split-text");
const text = splitText.textContent;
splitText.textContent = "";

[...text].forEach((char, i) => {
  const span = document.createElement("span");
  span.textContent = char === " " ? "\u00A0" : char;
  span.style.transition = "all 0.9s cubic-bezier(0.19, 1, 0.22, 1)";
  span.style.transitionDelay = `${i * 0.05}s`;
  splitText.appendChild(span);

  setTimeout(() => {
    span.style.opacity = "1";
    span.style.transform = "translateY(0)";
  }, 100);
});

/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");
const cards = document.querySelectorAll(".service-card");

function onScroll() {
  const trigger = window.innerHeight * 0.85;

  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
      el.style.transition = "all 1s ease";
    }
  });

  cards.forEach((card, i) => {
    if (card.getBoundingClientRect().top < trigger) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0) scale(1)";
      card.style.transition = `all 0.9s ease ${i * 0.15}s`;
    }
  });
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);
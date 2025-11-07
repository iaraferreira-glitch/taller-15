const frases = [
  "Maybe he met you somewhere in the desert",
  "While he was soul searching, he found someone better",
  "Guess you make him happy like I couldn't do"
];

const textEl = document.getElementById("carrusel-texto");
let index = 0;

setInterval(() => {
  index = (index + 1) % frases.length;
  textEl.style.opacity = 0;
  setTimeout(() => {
    textEl.textContent = frases[index];
    textEl.style.opacity = 1;
  }, 400);
}, 2000);
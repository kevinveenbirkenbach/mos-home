const cow = document.getElementById("cow");
const pupils = [...document.querySelectorAll(".pupil")];
const mooText = document.getElementById("mooText");
const sky = document.querySelector(".sky");

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function movePupils(clientX, clientY) {
  pupils.forEach((pupil) => {
    const eye = pupil.parentElement;
    const rect = eye.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clamp((clientX - centerX) / 9, -8, 8);
    const dy = clamp((clientY - centerY) / 9, -8, 8);
    pupil.style.transform = `translate(${dx}px, ${dy}px)`;
  });
}

window.addEventListener("pointermove", (event) => {
  movePupils(event.clientX, event.clientY);
});

function idleEyes() {
  const x = window.innerWidth * (0.35 + Math.random() * 0.3);
  const y = window.innerHeight * (0.35 + Math.random() * 0.3);
  movePupils(x, y);
}

setInterval(idleEyes, 1900);
idleEyes();

function blink() {
  cow.classList.add("blink");
  setTimeout(() => cow.classList.remove("blink"), 140);
}

setInterval(blink, 2800);

const mooPhrases = ["Muuu?", "Moooo!", "Muuuh...", "Mööö?"];
setInterval(() => {
  mooText.textContent = mooPhrases[Math.floor(Math.random() * mooPhrases.length)];
}, 2100);

for (let i = 0; i < 14; i += 1) {
  const leaf = document.createElement("span");
  leaf.className = "leaf";
  sky.appendChild(leaf);

  const startX = Math.random() * window.innerWidth;
  const drift = (Math.random() - 0.5) * 160;
  const duration = 5000 + Math.random() * 5000;
  const delay = Math.random() * -duration;

  leaf.animate(
    [
      { transform: `translate(${startX}px, -8vh) rotate(0deg)`, opacity: 0 },
      { opacity: 0.55, offset: 0.1 },
      {
        transform: `translate(${startX + drift}px, 110vh) rotate(${200 + Math.random() * 220}deg)`,
        opacity: 0,
      },
    ],
    {
      duration,
      delay,
      iterations: Infinity,
      easing: "linear",
    },
  );
}

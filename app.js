const cow = document.getElementById("cow");
const pupils = [...document.querySelectorAll(".pupil")];
const mooText = document.getElementById("mooText");
const sky = document.querySelector(".sky");
const workerCards = [...document.querySelectorAll(".worker-card")];
const aiCowImages = [...document.querySelectorAll(".ai-cow")];
const factorySmoke = document.querySelector(".factory-smoke");
const orderForm = document.getElementById("orderForm");
const orderFeedback = document.getElementById("orderFeedback");

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function movePupils(clientX, clientY) {
  pupils.forEach((pupil) => {
    const eye = pupil.parentElement;
    if (!eye) {
      return;
    }
    const rect = eye.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clamp((clientX - centerX) / 9, -8, 8);
    const dy = clamp((clientY - centerY) / 9, -8, 8);
    pupil.style.transform = `translate(${dx}px, ${dy}px)`;
  });
}

if (pupils.length > 0) {
  window.addEventListener("pointermove", (event) => {
    movePupils(event.clientX, event.clientY);
  });
}

function idleEyes() {
  const x = window.innerWidth * (0.35 + Math.random() * 0.3);
  const y = window.innerHeight * (0.35 + Math.random() * 0.3);
  movePupils(x, y);
}

setInterval(idleEyes, 1900);
idleEyes();

function blink() {
  if (!cow) {
    return;
  }
  cow.classList.add("blink");
  setTimeout(() => cow.classList.remove("blink"), 140);
}

setInterval(blink, 2800);

const mooPhrases = ["Muuu?", "Moooo!", "Muuuh...", "Mööö?"];
setInterval(() => {
  if (!mooText) {
    return;
  }
  mooText.textContent = mooPhrases[Math.floor(Math.random() * mooPhrases.length)];
}, 2100);

if (sky) {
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
}

aiCowImages.forEach((image, index) => {
  const prompt = image.dataset.prompt;
  if (!prompt) {
    return;
  }

  const seed = image.dataset.seed || `${1900 + index}`;
  const aiUrl =
    `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}` +
    `?width=512&height=512&seed=${encodeURIComponent(seed)}&nologo=true`;
  image.src = aiUrl;

  image.addEventListener("load", () => {
    const card = image.closest(".worker-card");
    if (card) {
      card.classList.remove("loading");
      card.classList.remove("broken");
    }
  });

  image.addEventListener("error", () => {
    const card = image.closest(".worker-card");
    if (card) {
      card.classList.remove("loading");
      card.classList.add("broken");
    }
  });
});

workerCards.forEach((card, index) => {
  card.style.animationDelay = `${0.2 * index}s`;
});

if (factorySmoke) {
  setInterval(() => {
    const puff = document.createElement("span");
    puff.className = "smoke";
    factorySmoke.appendChild(puff);

    const drift = -18 + Math.random() * 36;
    puff.animate(
      [
        { transform: "translate(0, 0) scale(0.5)", opacity: 0.65 },
        { transform: `translate(${drift}px, -24px) scale(1.15)`, opacity: 0.35 },
        { transform: `translate(${drift * 1.7}px, -52px) scale(1.6)`, opacity: 0 },
      ],
      {
        duration: 2100,
        easing: "ease-out",
      },
    );

    setTimeout(() => puff.remove(), 2200);
  }, 650);
}

if (orderForm && orderFeedback) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(orderForm);
    const name = `${formData.get("name") || "Kunde"}`;
    const trade = `${formData.get("trade") || "Schreinerei"}`;
    const urgency = `${formData.get("urgency") || "normal"}`;
    const services = formData.getAll("service");

    if (services.length === 0) {
      orderFeedback.classList.add("error");
      orderFeedback.textContent = "Bitte mindestens eine Dienstleistung auswählen.";
      return;
    }

    const urgencyText = urgency === "heute" ? " mit Priorität heute" : "";
    orderFeedback.classList.remove("error");
    orderFeedback.textContent =
      `${name}, deine ${trade}-Schnellbestellung${urgencyText} ist eingegangen. ` +
      `${services.length} Leistung(en) wurden notiert, Rückruf folgt aus Trier.`;
    orderForm.reset();
  });
}

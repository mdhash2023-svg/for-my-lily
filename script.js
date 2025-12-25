/* 🌹🌸 Background */
const bg = document.getElementById("background");

for (let i = 0; i < 60; i++) {
  const el = document.createElement("span");
  el.innerHTML = Math.random() > 0.5 ? "🌹" : "🌸";
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 26 + Math.random() * 30 + "px";
  el.style.animationDuration = 8 + Math.random() * 10 + "s";
  el.style.animationDelay = Math.random() * 6 + "s";
  bg.appendChild(el);
}

/* ✉️ Open Letter */
function openLetter() {
  const envelope = document.getElementById("envelope");
  const music = document.getElementById("bgMusic");

  envelope.classList.add("open");
  music.volume = 0.6;
  music.play();

  setTimeout(() => {
    envelope.classList.add("pull");
  }, 1400);

  setTimeout(() => {
    envelope.style.display = "none";
    document.getElementById("message").style.display = "block";
    typeText();
  }, 4500);
}

/* ✍️ Typewriter */
function typeText() {
  const lines = document.querySelectorAll(".type");
  let delay = 0;

  lines.forEach(line => {
    const text = line.textContent;
    line.textContent = "";

    setTimeout(() => {
      line.style.opacity = 1;
      let i = 0;
      const typing = setInterval(() => {
        line.textContent += text[i++];
        if (i >= text.length) clearInterval(typing);
      }, 55);
    }, delay);

    delay += 1600;
  });
}

/* 😈 NO Button */
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
});

/* ❤️ FINAL YES */
function finalYes() {
  document.getElementById("message").style.display = "none";

  const wrapper = document.createElement("div");
  wrapper.className = "heart-wrapper";

  const heart = document.createElement("div");
  heart.className = "heart-shape";

  wrapper.appendChild(heart);
  document.body.appendChild(wrapper);

  setTimeout(() => {
    wrapper.remove();

    const finalScreen = document.getElementById("finalScreen");
    const finalPhoto = document.getElementById("finalPhoto");

    finalScreen.classList.add("show");

    // photo fades in after 1s
    setTimeout(() => {
      finalPhoto.classList.add("show");
    }, 1000);

  }, 7500);
}
/* 🔒 PASSWORD CHECK */
function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("errorText");

  const correctPassword = "lily"; // 🔐 CHANGE PASSWORD HERE

  if (input === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
  } else {
    error.textContent = "Oops… try again 💔";
  }
}

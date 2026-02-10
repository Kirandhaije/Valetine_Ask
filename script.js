// Elements
const envelopeScreen = document.getElementById("envelope-container");
const letterScreen = document.getElementById("letter-container");

const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

const letterWindow = document.querySelector(".letter-window");

// Open Envelope
envelopeScreen.addEventListener("click", () => {
  envelopeScreen.style.display = "none";
  letterScreen.style.display = "flex";

  setTimeout(() => {
    letterWindow.classList.add("open");
  }, 50);
});

// YES button scaling logic
let yesScale = 1;

noBtn.addEventListener("click", () => {
  yesScale += 0.4;
  yesBtn.style.transform = `scale(${yesScale})`;

  // NO button hop
  noBtn.classList.remove("hop"); // reset animation
  void noBtn.offsetWidth;        // force reflow (important)
  noBtn.classList.add("hop");
});


// YES clicked
yesBtn.addEventListener("click", () => {
  title.textContent = "YIPPEEEE 💖";
  catImg.src = "cat_dance.gif";

  letterWindow.classList.add("final");

  buttons.style.display = "none";
  finalText.style.display = "block";
});

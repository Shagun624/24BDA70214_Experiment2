/* SECTION SWITCH */
function showSection(id) {
  document.querySelectorAll(".content").forEach(sec => {
    sec.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

/* THEME SWITCH */
function toggleTheme() {
  document.body.classList.toggle("light");
  const btn = document.getElementById("themeBtn");
  btn.textContent =
    document.body.classList.contains("light") ? "🌞" : "🌙";
}

/* EXP 2.1 – CHARACTER COUNTER */
const textInput = document.getElementById("textInput");
const counter = document.getElementById("counter");
const limit = 150;

textInput.addEventListener("input", () => {
  let text = textInput.value;
  let count = text.length;

  // Trigger ONLY on 151st character
  if (count > limit) {
    const lastChar = text[text.length - 1]; // keep 151st character
    textInput.value = lastChar;
    counter.textContent = "1 / 150 Characters";
  } else {
    counter.textContent = `${count} / 150 Characters`;
  }
});




/* EXP 2.2 – PRODUCT FILTER */
const filter = document.getElementById("categoryFilter");
const cards = document.querySelectorAll(".card");

filter.addEventListener("change", () => {
  const value = filter.value;
  cards.forEach(card => {
    card.style.display =
      value === "all" || card.classList.contains(value)
        ? "block"
        : "none";
  });
});

/* EXP 2.3 – SCRIBBLE PAD */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});
canvas.addEventListener("mousemove", draw);

function draw(e) {
  if (!drawing) return;
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#0077ff";
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

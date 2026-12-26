const $ = (id) => document.getElementById(id);

// Flap letters. Each change runs through a few random letters before it settles.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const show = (cell, letter) => { cell.textContent = letter === " " ? "\u00a0" : letter; };

function flipTo(cells, word) {
  cells.forEach((cell, i) => {
    const end = word[i] || " ";
    let left = 3 + i;
    clearInterval(cell.timer);
    cell.timer = setInterval(() => {
      if (left-- > 0) return show(cell, LETTERS[Math.floor(Math.random() * 26)]);
      show(cell, end);
      clearInterval(cell.timer);
    }, 45);
  });
}

// The opening board passes through five places once, then lands on the name.
function openingBoard() {
  const row = document.querySelector(".bigflaps");
  if (!row) return;
  const cells = [...row.children];
  if (!calm) {
    ["INDONESIA", "SINGAPORE", "HONG KONG", "TAIWAN", "VIETNAM", "DENZEL LIM"].forEach((word, i) =>
      setTimeout(() => flipTo(cells, word), i * 1500));
  }
  const clock = $("clock");
  const tick = () => {
    if (clock) clock.textContent = "Singapore " + new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Singapore", hour: "2-digit", minute: "2-digit" });
  };
  tick();
  setInterval(tick, 15000);
}

function init() {
  openingBoard();
  const menu = document.querySelector(".menu");
  menu.addEventListener("click", () => {
    const open = $("nav").classList.toggle("show");
    menu.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".line").forEach((line) => line.addEventListener("click", () => {
    const open = line.getAttribute("aria-expanded") === "true";
    line.setAttribute("aria-expanded", String(!open));
    $(line.getAttribute("aria-controls")).hidden = open;
  }));
  if ($("print")) $("print").addEventListener("click", () => window.print());
}
if (document.querySelector("main")) init();

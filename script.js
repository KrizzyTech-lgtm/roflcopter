const text = "ROFLCOPTER>>>>";

let i = 0;

setInterval(() => {
  document.getElementById("copter").textContent =
    text.slice(i) + text.slice(0, i);
  i = (i + 1) % text.length;
}, 100);
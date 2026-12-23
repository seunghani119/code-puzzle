let position = 0; // 조각이 있는 칸

function draw() {
  document.getElementById("piece").style.setProperty("--x", position);
}

draw();
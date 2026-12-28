const goal = 4;   // 도착해야 하는 칸 (0부터 세므로 다섯 번째)
let position = 0; // 조각이 있는 칸

const piece = document.getElementById("piece");
const forwardButton = document.getElementById("forward");
const resetButton = document.getElementById("reset");
const message = document.getElementById("message");

// 지금 position에 맞게 화면을 다시 그림
function draw() {
  const arrived = position === goal;
  piece.style.setProperty("--x", position);
  forwardButton.disabled = arrived;
  message.textContent = arrived ? "도착했어요! 조각이 빈자리에 맞았습니다." : "";
}

function forward() {
  if (position < goal) position = position + 1;
  draw();
}

function reset() {
  position = 0;
  draw();
}

forwardButton.addEventListener("click", forward);
resetButton.addEventListener("click", reset);
draw();

// 장면마다 [위아래 기울기, 좌우 기울기, 회전, 크기]
const scenes = [
  [60, 0, -35, 0.9],
  [30, 35, 0, 0.9],
  [50, -30, 15, 1],
  [0, 0, 0, 1], // 마지막은 정면: 여기서 게임을 합니다
];

function moveCamera() {
  const intro = document.getElementById("intro");
  const board = document.getElementById("board");
  const distance = intro.offsetHeight - window.innerHeight;
  // 스크롤한 정도: 맨 위 0, 맨 아래 1
  const progress = distance > 0 ? Math.min(Math.max(window.scrollY / distance, 0), 1) : 1;

  // 지금 장면과 다음 장면의 중간값
  const spot = progress * (scenes.length - 1);
  const now = Math.min(Math.floor(spot), scenes.length - 2);
  const mix = spot - now;
  const [rx, ry, rz, zoom] = scenes[now].map((v, i) => v + (scenes[now + 1][i] - v) * mix);

  board.style.setProperty("--rx", rx + "deg");
  board.style.setProperty("--ry", ry + "deg");
  board.style.setProperty("--rz", rz + "deg");
  board.style.setProperty("--zoom", zoom);
}

window.addEventListener("scroll", moveCamera);
window.addEventListener("resize", moveCamera);
moveCamera();

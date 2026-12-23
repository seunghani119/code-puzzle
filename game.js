let position = 0; // 조각이 있는 칸

function draw() {
  document.getElementById("piece").style.setProperty("--x", position);
}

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

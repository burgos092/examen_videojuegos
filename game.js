const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ── Constantes ──────────────────────────────────────────
const GRAVITY       = 0.35;   // antes 0.5
const JUMP_FORCE    = -7.5;   // antes -9
const PIPE_SPEED    = 2.5;    // antes 3
const PIPE_INTERVAL = 110;    // antes 90
const PIPE_GAP      = 170;    // antes 150
const PIPE_WIDTH    = 60;
const GROUND_HEIGHT = 80;
const MAX_FALL_SPEED = 10;    // nuevo: limita caída libre

// ── Estado del juego ─────────────────────────────────────
let state = 'IDLE';
let score = 0;
let highScore = parseInt(localStorage.getItem('flappyHS') || '0');
let frameCount = 0;
let groundX = 0;

// ── Pájaro ───────────────────────────────────────────────
const bird = {
  x: 80, y: 250, r: 18,
  velocity: 0,
  rotation: 0,
  reset() { this.y = 250; this.velocity = 0; this.rotation = 0; }
};

// ── Tuberías ─────────────────────────────────────────────
let pipes = [];

function createPipe() {
  const minTop = 60;
  const maxTop = canvas.height - GROUND_HEIGHT - PIPE_GAP - 60;
  const topH   = Math.floor(Math.random() * (maxTop - minTop) + minTop);
  pipes.push({ x: canvas.width, topH, scored: false });
}

// ── Input ─────────────────────────────────────────────────
function handleInput() {
  if (state === 'IDLE')           { state = 'PLAYING'; }
  else if (state === 'PLAYING')   { bird.velocity = JUMP_FORCE; }
  else if (state === 'GAME_OVER') { restartGame(); }
}
document.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); handleInput(); }});
canvas.addEventListener('click', handleInput);

// ── Colisiones ───────────────────────────────────────────
function checkCollision() {
  const bx = bird.x - bird.r + 4;
  const by = bird.y - bird.r + 4;
  const bw = bird.r * 2 - 8;
  const bh = bird.r * 2 - 8;

  if (bird.y + bird.r >= canvas.height - GROUND_HEIGHT || bird.y - bird.r <= 0) return true;

  for (const p of pipes) {
    if (bx + bw > p.x && bx < p.x + PIPE_WIDTH) {
      if (by < p.topH || by + bh > p.topH + PIPE_GAP) return true;
    }
  }
  return false;
}

// ── Reinicio ─────────────────────────────────────────────
function restartGame() {
  bird.reset();
  pipes = [];
  score = 0;
  frameCount = 0;
  state = 'PLAYING';
}

// ── Dibujo ───────────────────────────────────────────────
function drawBackground() {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0,   '#70C5CE');
  grad.addColorStop(0.8, '#B0E0E6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawGround() {
  groundX = (groundX - PIPE_SPEED) % 40;
  ctx.fillStyle = '#DEB887';
  ctx.fillRect(0, canvas.height - GROUND_HEIGHT, canvas.width, GROUND_HEIGHT);
  ctx.fillStyle = '#8B6914';
  ctx.fillRect(0, canvas.height - GROUND_HEIGHT, canvas.width, 8);
  ctx.strokeStyle = '#A07830';
  ctx.lineWidth = 2;
  for (let x = groundX; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, canvas.height - GROUND_HEIGHT + 8);
    ctx.lineTo(x + 20, canvas.height - GROUND_HEIGHT + 8);
    ctx.stroke();
  }
}

function drawBird() {
  ctx.save();
  ctx.translate(bird.x, bird.y);
  bird.rotation = Math.min(Math.max(bird.velocity * 3, -30), 90);
  ctx.rotate((bird.rotation * Math.PI) / 180);

  // Cuerpo
  ctx.fillStyle = '#F7DC6F';
  ctx.beginPath();
  ctx.arc(0, 0, bird.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#E5A800';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ojo
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(6, -5, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(8, -5, 3, 0, Math.PI * 2);
  ctx.fill();

  // Pico
  ctx.fillStyle = '#E67E22';
  ctx.beginPath();
  ctx.moveTo(bird.r - 2, -2);
  ctx.lineTo(bird.r + 10, 2);
  ctx.lineTo(bird.r - 2, 6);
  ctx.closePath();
  ctx.fill();

  // Ala
  ctx.fillStyle = '#F0B800';
  ctx.beginPath();
  ctx.ellipse(-4, 4, 10, 6, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawPipe(p) {
  const capH = 20, capW = PIPE_WIDTH + 10;

  // Superior
  ctx.fillStyle = '#2ECC71';
  ctx.fillRect(p.x, 0, PIPE_WIDTH, p.topH);
  ctx.fillStyle = '#27AE60';
  ctx.fillRect(p.x - 5, p.topH - capH, capW, capH);
  ctx.fillStyle = '#1E8449';
  ctx.fillRect(p.x + PIPE_WIDTH - 6, 0, 6, p.topH);

  // Inferior
  const botY = p.topH + PIPE_GAP;
  const botH = canvas.height - GROUND_HEIGHT - botY;
  ctx.fillStyle = '#2ECC71';
  ctx.fillRect(p.x, botY, PIPE_WIDTH, botH);
  ctx.fillStyle = '#27AE60';
  ctx.fillRect(p.x - 5, botY, capW, capH);
  ctx.fillStyle = '#1E8449';
  ctx.fillRect(p.x + PIPE_WIDTH - 6, botY, 6, botH);
}

function drawScore() {
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  ctx.strokeText(score, canvas.width / 2, 60);
  ctx.fillText(score, canvas.width / 2, 60);
}

function drawIdle() {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 42px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🐦 Flappy Bird', canvas.width / 2, 220);
  ctx.font = '22px Arial';
  ctx.fillText('Presiona ESPACIO o clic', canvas.width / 2, 280);
  ctx.fillText('para iniciar', canvas.width / 2, 310);
  ctx.font = '18px Arial';
  ctx.fillStyle = '#FFD700';
  ctx.fillText(`🏆 High Score: ${highScore}`, canvas.width / 2, 370);
}

function drawGameOver() {
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 44px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Game Over', canvas.width / 2, 200);
  ctx.font = '28px Arial';
  ctx.fillText(`Puntaje: ${score}`, canvas.width / 2, 260);
  ctx.fillStyle = '#FFD700';
  ctx.font = '24px Arial';
  ctx.fillText(`🏆 Record: ${highScore}`, canvas.width / 2, 300);
  ctx.fillStyle = '#fff';
  ctx.font = '20px Arial';
  ctx.fillText('Presiona ESPACIO o clic', canvas.width / 2, 370);
  ctx.fillText('para reiniciar', canvas.width / 2, 395);
}

// ── Game Loop ─────────────────────────────────────────────
function update() {
  if (state !== 'PLAYING') return;

  frameCount++;

  // Física con velocidad de caída limitada
  bird.velocity = Math.min(bird.velocity + GRAVITY, MAX_FALL_SPEED);
  bird.y += bird.velocity;

  if (frameCount % PIPE_INTERVAL === 0) createPipe();

  for (const p of pipes) p.x -= PIPE_SPEED;
  pipes = pipes.filter(p => p.x + PIPE_WIDTH > 0);

  for (const p of pipes) {
    if (!p.scored && p.x + PIPE_WIDTH < bird.x) {
      p.scored = true;
      score++;
      if (score > highScore) {
        highScore = score;
        localStorage.setItem('flappyHS', highScore);
      }
    }
  }

  if (checkCollision()) state = 'GAME_OVER';
}

function draw() {
  drawBackground();
  pipes.forEach(drawPipe);
  drawGround();
  drawBird();
  if (state === 'PLAYING')   drawScore();
  if (state === 'IDLE')      drawIdle();
  if (state === 'GAME_OVER') { drawScore(); drawGameOver(); }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
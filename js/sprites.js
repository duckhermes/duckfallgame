// Procedural 64x64 pixel-art style female body sprites.
// Closer to clean isometric three-quarter pixel art.
// Parameters: height, build, bust, hips (0-100), facing: 'left' | 'right'

function createBodySprite(opts = {}) {
  const {
    height = 55,
    build = 50,
    bust = 60,
    hips = 55,
    facing = 'right',
    skin = '#e8b89a',
    shade = '#c9957a',
  } = opts;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (facing === 'left') {
    ctx.save();
    ctx.translate(64, 0);
    ctx.scale(-1, 1);
  }

  const h = (height - 50) / 50;   // -1 to 1
  const b = (build - 50) / 50;
  const bu = (bust - 50) / 50;
  const hi = (hips - 50) / 50;

  const cx = 32;
  const cy = 32;

  // Head
  ctx.fillStyle = skin;
  drawEllipse(ctx, cx, 14 - h * 2, 6, 7);

  // Neck
  ctx.fillRect(cx - 2, 20 - h * 2, 4, 5);

  // Torso base
  const torsoTop = 24 - h * 2;
  const torsoBot = 40 + h * 2;
  const torsoW = 14 + b * 6;
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(cx - torsoW * 0.35, torsoTop);
  ctx.lineTo(cx + torsoW * 0.45, torsoTop + 1);
  ctx.lineTo(cx + torsoW * 0.5, torsoBot);
  ctx.lineTo(cx - torsoW * 0.4, torsoBot + 1);
  ctx.closePath();
  ctx.fill();

  // Bust (pixel-friendly stacked shapes)
  const bustY = torsoTop + 4;
  const bustR = 6 + bu * 3.5;
  ctx.fillStyle = skin;
  drawEllipse(ctx, cx - bustR * 0.4, bustY, bustR * 0.7, bustR * 0.55);
  drawEllipse(ctx, cx + bustR * 0.25, bustY, bustR * 0.65, bustR * 0.5);

  // Underbust shade
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.5;
  ctx.fillRect(cx - bustR * 0.5, bustY + bustR * 0.4, bustR, 2);
  ctx.globalAlpha = 1;

  // Hips
  const hipY = torsoBot - 2;
  const hipW = 15 + hi * 5;
  ctx.fillStyle = skin;
  drawEllipse(ctx, cx, hipY, hipW * 0.55, 6 + hi * 1.5);

  // Legs
  const legW = 5 + b * 1.5;
  const legH = 14 + h * 3;
  ctx.fillStyle = skin;
  ctx.fillRect(cx - hipW * 0.3 - legW / 2, hipY + 3, legW, legH);
  ctx.fillRect(cx + hipW * 0.15 - legW / 2, hipY + 3, legW, legH);

  // Soft crotch shade (no detail)
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.4;
  ctx.fillRect(cx - 2, hipY + 2, 4, 3);
  ctx.globalAlpha = 1;

  if (facing === 'left') ctx.restore();
  return canvas;
}

function drawEllipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
  ctx.fill();
}

function bodySpriteURL(opts) {
  return createBodySprite(opts).toDataURL();
}

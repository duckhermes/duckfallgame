// Procedural 64x64 bare-skin female body sprites.
// Improved isometric-style three-quarter view.
// Parameters: height, build, bust, hips (0-100), facing: 'left' | 'right'
// Returns a canvas element.

function createBodySprite(opts = {}) {
  const {
    height = 50,
    build = 50,
    bust = 50,
    hips = 50,
    facing = 'right',
    skin = '#e8b89a',
    shade = '#d09a7c',
  } = opts;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (facing === 'left') {
    ctx.translate(64, 0);
    ctx.scale(-1, 1);
  }

  const h = height / 100;
  const b = build / 100;
  const bu = bust / 100;
  const hi = hips / 100;

  // Better proportional ranges
  const torsoW = 12 + b * 10;
  const torsoH = 18 + h * 8;
  const bustSize = 7 + bu * 9;
  const hipW = 13 + hi * 10;
  const legLen = 12 + h * 6;
  const legW = 5 + b * 2.5;

  const cx = 32;
  const cy = 30 - h * 3;

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx, cy - torsoH * 0.55 - 5, 5.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillRect(cx - 2, cy - torsoH * 0.5 - 1, 4, 5);

  // Main torso (slightly tapered)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(cx - torsoW * 0.4, cy - torsoH * 0.45);
  ctx.lineTo(cx + torsoW * 0.45, cy - torsoH * 0.4);
  ctx.lineTo(cx + torsoW * 0.5, cy + torsoH * 0.15);
  ctx.lineTo(cx - torsoW * 0.45, cy + torsoH * 0.2);
  ctx.closePath();
  ctx.fill();

  // Bust – two clear ovals for cleavage
  ctx.fillStyle = skin;
  const bustY = cy - torsoH * 0.28;
  ctx.beginPath();
  ctx.ellipse(cx - bustSize * 0.35, bustY, bustSize * 0.55, bustSize * 0.45, -0.2, 0, Math.PI * 2);
  ctx.ellipse(cx + bustSize * 0.25, bustY, bustSize * 0.5, bustSize * 0.42, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Soft underbust shadow
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.ellipse(cx, bustY + bustSize * 0.35, bustSize * 0.6, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Hips
  ctx.fillStyle = skin;
  const hipY = cy + torsoH * 0.28;
  ctx.beginPath();
  ctx.ellipse(cx, hipY, hipW * 0.5, 7 + hi * 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = skin;
  const legY = hipY + 5;
  ctx.fillRect(cx - hipW * 0.28 - legW / 2, legY, legW, legLen);
  ctx.fillRect(cx + hipW * 0.18 - legW / 2, legY, legW, legLen);

  // Very soft lower suggestion (no detail)
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.moveTo(cx, hipY + 2);
  ctx.lineTo(cx - 2.5, hipY + 6);
  ctx.lineTo(cx + 2.5, hipY + 6);
  ctx.fill();
  ctx.globalAlpha = 1;

  return canvas;
}

function bodySpriteURL(opts) {
  return createBodySprite(opts).toDataURL();
}

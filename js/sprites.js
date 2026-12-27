// Procedural 64x64 bare-skin female body sprites.
// Isometric-style three-quarter view, facing left or right, slight downward angle.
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
    shade = '#c9957a',
  } = opts;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const flip = facing === 'left';
  if (flip) {
    ctx.translate(64, 0);
    ctx.scale(-1, 1);
  }

  // Normalize params 0-100
  const h = height / 100;
  const b = build / 100;
  const bu = bust / 100;
  const hi = hips / 100;

  // Base proportions (isometric-ish)
  const torsoW = 10 + b * 8;
  const torsoH = 16 + h * 6;
  const bustW = 8 + bu * 10;
  const bustH = 6 + bu * 5;
  const hipW = 10 + hi * 9;
  const hipH = 8 + hi * 4;
  const legW = 4 + b * 2;

  const cx = 32;
  const cy = 28 + (1 - h) * 4; // taller sits higher

  // Head (simple)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx, cy - torsoH / 2 - 6, 5, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillRect(cx - 1.5, cy - torsoH / 2 - 2, 3, 4);

  // Torso
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(cx - torsoW / 2, cy - torsoH / 2, torsoW, torsoH, 3);
  ctx.fill();

  // Bust (slightly forward for cleavage suggestion)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx - 1, cy - torsoH / 2 + 4, bustW / 2, bustH / 2, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 2, cy - torsoH / 2 + 4, bustW / 2 * 0.9, bustH / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle shade under bust
  ctx.fillStyle = shade;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.ellipse(cx, cy - torsoH / 2 + 7, bustW / 2.2, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Hips / lower torso
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx, cy + torsoH / 2 - 2, hipW / 2, hipH / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs (simple)
  ctx.fillStyle = skin;
  const legY = cy + torsoH / 2 + 2;
  ctx.fillRect(cx - hipW / 4 - legW / 2, legY, legW, 10 + h * 4);
  ctx.fillRect(cx + hipW / 4 - legW / 2, legY, legW, 10 + h * 4);

  // Simple pubic suggestion (optional soft triangle, no detail)
  if (bu > 0.3 || hi > 0.4) {
    ctx.fillStyle = shade;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy + torsoH / 2 + 1);
    ctx.lineTo(cx - 2, cy + torsoH / 2 + 4);
    ctx.lineTo(cx + 2, cy + torsoH / 2 + 4);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  return canvas;
}

// Helper: generate a data URL for testing
function bodySpriteURL(opts) {
  return createBodySprite(opts).toDataURL();
}

// Example usage (for testing in console or a preview page):
// const c = createBodySprite({ height: 70, build: 40, bust: 80, hips: 60, facing: 'right' });
// document.body.appendChild(c);

// Simple sprite display for conversation popups.
// Uses body stats + pastel clothing tint.

const PASTEL = ['#f5c6d6', '#d4c4f0', '#c8e0f0', '#d8f0c8', '#f0e0c8', '#f0d0c8', '#e8d0f0', '#c8f0e0'];

function bustTier(bust) {
  if (bust < 20) return 'flat';
  if (bust < 35) return 'small';
  if (bust < 50) return 'medium';
  if (bust < 65) return 'busty';
  if (bust < 78) return 'voluptuous';
  if (bust < 90) return 'huge';
  return 'enormous';
}

function outfitName(tier, color) {
  const names = {
    flat: ['a simple top', 'a light blouse', 'a fitted tee'],
    small: ['a soft tank', 'a modest blouse', 'a light sweater'],
    medium: ['a pastel top', 'a soft blouse', 'a light dress'],
    busty: ['a low-cut top', 'a fitted blouse', 'a soft dress'],
    voluptuous: ['a revealing top', 'a fitted dress', 'a low blouse'],
    huge: ['a tight top', 'a low dress', 'a revealing blouse'],
    enormous: ['a very tight top', 'a low-cut dress', 'a revealing outfit'],
  };
  return pick(names[tier] || names.medium);
}

function createSprite(n) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const skin = n.skin || '#e8b89a';
  const color = n.clothColor || PASTEL[Math.floor(Math.random() * PASTEL.length)];
  const bust = n.bust || 50;
  const hips = n.hips || 50;

  // simple body
  ctx.fillStyle = skin;
  ctx.fillRect(28, 10, 8, 10); // head
  ctx.fillRect(30, 20, 4, 6);  // neck
  ctx.fillRect(26, 26, 12, 18); // torso

  // bust hint
  const bw = 6 + (bust - 50) * 0.08;
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(30, 32, bw, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(34, 32, bw * 0.9, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // clothing overlay (pastel)
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(26, 28, 12, 14);
  ctx.globalAlpha = 1;

  // legs
  ctx.fillStyle = skin;
  ctx.fillRect(28, 44, 3, 12);
  ctx.fillRect(33, 44, 3, 12);

  return canvas;
}

function spriteDesc(n) {
  const tier = bustTier(n.bust || 50);
  const color = n.clothColor || PASTEL[0];
  const outfit = outfitName(tier, color);
  const hair = n.hair || 'dark';
  return `${outfit} in a soft pastel, with ${hair} hair.`;
}

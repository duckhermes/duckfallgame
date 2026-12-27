# Sprite Templates

Image templates for the layered female sprite system.

## Expected files (place in this folder)

### Base
- `base_medium.jpg` — locked medium bust base (bald, minimal coverage)

### Hair styles (on medium base)
- `hair_pixie.jpg`
- `hair_bob.jpg`
- `hair_shoulder.jpg`
- `hair_long.jpg`
- `hair_wavy.jpg`
- `hair_verylong.jpg`
- `hair_ponytail.jpg`
- `hair_bun.jpg`
- `hair_twintails.jpg`
- `hair_curly.jpg`

### Clothing
Clothing overlays (revealing bra, tank, blouse, dress variants) for the 7 bust sizes should also live here and be tinted at runtime.

## Usage
`js/sprites.js` should load these as image layers (base + hair + clothing tint) when present, with the current procedural drawing as fallback.

The actual image files need to be added to this folder (they are large binaries and were not auto-uploaded).

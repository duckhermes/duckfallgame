# Sprite templates

`sheet.png` is what the game loads. The JPGs are the original generated images it was made from, and the game doesn't use them directly.

## The sheet

The originals are pixel art on roughly a 128 by 128 grid, so the sheet holds them at that true size, with the background removed. It has eleven cells, each 44 by 120: the body first, then the hairstyles in the order of `STYLES` in `js/sprites.js`. The top half is colour. The lower half marks what each pixel is (its part number times 20): 1 face, 2 hair, 3 top, 4 underwear, 5 near arm, 6 far arm, 7 chest, 8 midriff, 9 legs, 10 feet, 11 neck.

`layered()` recolours each part and keeps the original shading. Sleeves, necklines, trousers, skirts and dresses come from the outfit in `js/clothes.js`. Bust, hips, build and height reshape the one body, because only the medium size was supplied.

If the sheet can't be read, including when `index.html` is opened as a file, `simple()` draws a plainer figure.

## Originals

- `base_medium.jpg`: the medium base, unclothed. Only kept for reference.
- `hair_*.jpg`: pixie, bob, shoulder, long, wavy, verylong, ponytail, bun, twintails, curly. Each is a whole figure in a vest. The body comes from `hair_bob.jpg`.

The clothing overlays for the seven sizes haven't been added.

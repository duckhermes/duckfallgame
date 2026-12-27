# Sprite templates

`sheet.png` is what the game loads. The JPGs are the original generated images it was made from, and the game doesn't use them directly.

## The sheet

The originals are pixel art on roughly a 128 by 128 grid, so the sheet holds them at that true size, with the background removed. It has twelve cells, each 44 by 120: the body in a vest, the hairstyles in the order of `STYLES` in `js/sprites.js`, then the body without the vest. The top half is colour. The lower half marks what each pixel is (its part number times 18): 1 face, 2 hair, 3 top, 4 underwear, 5 near arm, 6 far arm, 7 chest, 8 midriff, 9 legs, 10 feet, 11 neck, 12 bare torso. Underwear pixels are painted as plain skin, so `layered()` colours them only when she has some on.

`layered()` recolours each part and keeps the original shading. Sleeves, necklines, trousers, skirts and dresses come from the outfit in `js/clothes.js`. Bust, hips, build and height reshape the one body, because only the medium size was supplied. The body without the vest has a plain chest: `bustMap()` models her breasts in 3D at her bust size and turns them to the angle she's drawn at, so the near one overlaps the far one, and `layered()` paints them, along with any bra. Tops and dresses drape over the same shape, smoothed out, so the vest in the sheet has a plain front. Low-cut clothes are cut away again by `neckline()` and `bareAt()`: a V, a scoop, thin straps or bare shoulders, by the garment's name. How low they go and how deep the cleavage is follow the same bust steps as the description. Skirts follow the edges of the bare body from her waist over her hips, then follow her thighs or flare out.

If the sheet can't be read, including when `index.html` is opened as a file, `simple()` draws a plainer figure.

During sex the sprite follows what she's taken off. With everything off she has tiny pasties a little darker than her skin (`nipples()` places them), and a small dark patch sized by her pubic hair setting (`PATCH`), or plain skin if she's bare. Both are painted after her body is reshaped, so they stay the same size on everyone.

## Originals

- `base_medium.jpg`: the medium base. The torso without the vest comes from it, with the breasts and thong painted out.
- `hair_*.jpg`: pixie, bob, shoulder, long, wavy, verylong, ponytail, bun, twintails, curly. Each is a whole figure in a vest. The body comes from `hair_bob.jpg`.

The clothing overlays for the seven sizes haven't been added.

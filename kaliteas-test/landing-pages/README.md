# Kaliteas concept landing pages

Two animated landing pages in a story format, one per native:

- `kaliteas-grandpa.html`: follows Native 1, "The grandpa hack"
- `kaliteas-walt.html`: follows Native 3, "They're not worn out, just dirty"

Each page shows one full screen at a time, like stories on a phone. Each screen has a photo or an animation on top, then the copy, then a button phrased as the reader's next question, which opens the next screen. A progress bar, a back button and "Skip to offer" sit at the top. On a computer the page shows as a phone-sized card in the middle of the screen.

**Grandpa page (7 screens):**
1. The hack: the ad's own headline, over Kaliteas's before/after photo
2. The banging: a shoe slamming into the drum
3. Two things, one shoe at a time: the same drum, with the bag
4. Why not a mesh bag, a pillowcase or a toothbrush?
5. Three steps
6. Reviews
7. The offer

**Walt page (7 screens):**
1. Not worn out, just dirty: the ad's own headline, over the before/after photo
2. Walt's tread test, with a Yes/No answer
3. "That mesh is a carpet": a toothbrush next to the bag
4. Why the washer on its own wrecks them: the drum without the bag, then with it
5. Three steps
6. Reviews
7. The offer, with the $180 bar

Each file is self-contained (fonts, photos, code), so it works offline and can be sent as one file. The hero photos are the before/after photos from Kaliteas's own ads.

## Fill in the real details

Anything Kaliteas hasn't confirmed shows as a yellow `[PLACEHOLDER]`. To fill them in, open the HTML file in a text editor, find `const CONFIG` near the bottom, and type the real values between the quotes:

- `checkoutUrl`: the product page link (the buy button uses it)
- `saleText`: the current sale line (the badge on the offer screen)
- `bundles`: each option's contents, price and link
- `ratingSummary` and `reviews`: real reviews only, word for word
- `dryingInstructions`, `sizes`, `returnDetails`
- `images.logo`: a link to the Kaliteas logo (empty shows the word "Kaliteas")

To make bigger changes, edit the files in `src/` and run `python3 build.py`.

Tip for screen recordings: add `#offer` (or any screen's name) to the end of the file's address to open the page on that screen.

## Checks done

- Phone (390px and 360px wide) and desktop: no sideways scrolling and no errors.
- Back button, the browser's back and forward buttons, "Skip to offer" and the arrow keys all move between screens.
- Long screens scroll themselves slowly, so the button comes into view; any tap or scroll stops this.
- Reduced motion: every animation is replaced by a still, labeled picture.
- The buy button goes to `checkoutUrl`, or to the link of the bundle the reader picks.

The footer marks each page as a concept page for a test project, not a live store page. Keep that line wherever you share it.

## Other files

- `long-version/`: the earlier long-scroll versions of both pages, kept for reference.
- `src/fonts/`: Fraunces and Poppins, both under the SIL Open Font License (license files included).

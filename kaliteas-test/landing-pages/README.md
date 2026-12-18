# Kaliteas concept landing pages

Two animated landing pages, one for each native that has a page:

- `kaliteas-grandpa.html`: follows Native 1, "The grandpa hack"
- `kaliteas-walt.html`: follows Native 3, "They're not worn out, just dirty"

Each file is self-contained: open it in any browser, offline included. The hero photos are the before/after photos from Kaliteas's own ads, aligned so the slider lines up.

## Fill in the real details

Anything Kaliteas hasn't confirmed shows as a yellow `[PLACEHOLDER]`. To fill them in, open the HTML file in a text editor, find `const CONFIG` near the bottom, and type the real values between the quotes:

- `checkoutUrl`: the product page link (every "Get the bags" button uses it)
- `saleText`: the current sale line
- `bundles`: each option's contents, price and link
- `ratingSummary` and `reviews`: real reviews only, word for word
- `dryingInstructions`, `sizes`, `returnDetails`
- `images.logo`: a link to the Kaliteas logo (empty shows the word "Kaliteas")

Edit the source and rebuild instead if you change a lot: the pages are built from `src/` with `python3 build.py`.

## Checks done

- Phone (390px) and desktop (1280px): no sideways scrolling, no console errors.
- Reduced motion: every animation is replaced by a still, labeled end state.
- Keyboard: every control is reachable with Tab; the slider moves with the arrow keys; hidden buttons are skipped.
- Every buy button goes to `checkoutUrl` (or the selected bundle's link).

The footer marks each page as a concept page for a test project, not a live store page. Keep that line wherever you share it.

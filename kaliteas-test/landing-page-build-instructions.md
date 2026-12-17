# Kaliteas Animated Landing Pages: Build Instructions for ChatGPT

Two prompts, one per landing page. Prompt 1 builds the page that follows Native 1 ("The grandpa hack"). Prompt 2 builds the page that follows Native 3 ("They're not worn out, just dirty"). Each prompt is complete on its own.

## How to use this doc

1. Open a new ChatGPT chat for each page. Use the strongest model you have.
2. Copy everything from the START line to the END line of one prompt, and paste it in.
3. ChatGPT replies with one HTML file. Save it as kaliteas-grandpa.html or kaliteas-walt.html, then open it in Chrome. You can also open it in ChatGPT's canvas and preview it there.
4. If the code stops before </html>, type: continue exactly where you stopped.
5. To change something, ask for that one change and the whole file again. For example: "Make the drum animation slower. Send the whole file again."

## Before you show it: fill in the real details

The pages contain no made-up facts. Whatever ChatGPT can't know shows up as a yellow [PLACEHOLDER]. Fill them in from kaliteas.com, either in the CONFIG block at the top of the script or by pasting the details into ChatGPT and asking it to fill them in:

1. The product page link, and a link for each bundle if Kaliteas has them.
2. Prices, and what each bundle contains (how many bags in a set).
3. The current sale line.
4. Three real customer reviews, word for word, with the name as Kaliteas shows it. Add a star rating and review count only if Kaliteas shows them.
5. Drying instructions, the shoe sizes that fit, and any return details.
6. The Kaliteas logo, and the bag's real color.
7. Hero photos. Kaliteas's own before/after photo from their ads works best: crop it into a "before" and an "after" image of the same size. Without photos, the page uses its own drawings.

Also confirm two details that come from the natives rather than the brief: "regular detergent", and that the bags work with Hokas and On Clouds.

## Before you send it

- Check it at phone size: in Chrome, right-click, Inspect, then the phone icon, set to 390px wide. Or send the file to your phone and open it there.
- Click every button. They should all go to Kaliteas's store.
- Turn on Reduce Motion (Mac: System Settings, Accessibility, Display. iPhone: Settings, Accessibility, Motion) and reload. The page should still make complete sense with nothing moving.
- Keep the footer line that says it's a concept page.
- Best way to show it: screen-record a slow scroll at phone size for your Loom, and attach the HTML files (plus the photos, if you used them) in a zip.

## What each page tests (for your Loom)

| | Page 1: Grandpa | Page 2: Walt |
|---|---|---|
| Traffic | Native 1. It also fits Kaliteas's own grandpa ads once the shoe-store details are swapped for their podiatrist. | Native 3, and Kaliteas's own "not worn out, just dirty" ads. |
| Tested against | /li1, with the same ad and a 50/50 split | /li1, or their adv1-notwornout page |
| Hypothesis | A page that picks up the grandpa story and shows the banging and the two jobs wins more first clicks than a page that starts from scratch. | The tread test turns "are mine worn out?" into "they're just dirty", so more readers try a wash instead of buying new shoes, or nothing. |
| Main metric | First-click new-customer ROAS | First-click new-customer ROAS |
| Also watch | Conversion rate, order value (bundle take-up), how many reach the offer | Conversion rate, order value, tread-test answers |

---
## Prompt 1: The grandpa hack page

**——— START OF PROMPT 1. Copy from the next line. ———**

You are a senior conversion designer and front-end developer. Build one animated landing page as a single HTML file. Read this whole brief before you start.

### 1. The job

Kaliteas sells the Kaliteas Shoe Cleaning Bag on Facebook and Instagram with "native" ads: an ordinary-looking photo with a long first-person story under it. This page is where people land after they click the ad below, "The grandpa hack". It is a concept page for a job application, and it will be tested against Kaliteas's current page.

The reader has just read the whole ad. They already know the story, the problem and the product. So this page does not tell the story again. It picks up where the ad ends and does what the ad can't:

1. Confirms in the first screen that they're in the right place: the same promise, the same before/after photo, the same characters.
2. Shows how the bag works, with animation, in ways a photo can't.
3. Answers the cheaper alternatives the reader is thinking of.
4. Backs it up with real customer reviews.
5. Makes the offer: bundles, free shipping, the 60-day guarantee.
6. Answers the last doubts, then sends them to Kaliteas's store.

The page never takes payment. Every buy button links to Kaliteas's real store.

### 2. Who lands on this page

- Aged 55+, retired and active. About 2 in 3 are women.
- They wear white Hokas or On Clouds ($150 to $200 a pair), often because their feet or their doctor asked for cushioning.
- They read on a phone, often with reading glasses on. They are skeptical of ads and gadgets.
- They want plain words, big text and buttons that are easy to hit. Pop-ups, countdowns and anything that feels like a trick make them leave.
- They know the narrator's grandpa from the ad: he ran a shoe store for 44 years, heard her shoes banging in the washer, and taught her the rule "two things, one shoe at a time".

### 3. Product facts (use only these)

- Product: the Kaliteas Shoe Cleaning Bag.
- Inside: over 1,000 soft fibers. As the drum turns, they scrub the shoe from every side at once.
- Outside: thick padding. The drum hits the padding instead of the shoe, so there's no banging.
- One shoe per bag. Zip it and wash it with a regular load.
- Cold water is enough. Regular detergent.
- Works with sneakers like Hokas and On Clouds.
- 60-day money-back guarantee: if your shoes don't come out clean, Kaliteas refunds you in full.
- Free shipping.
- Kaliteas is a small company in Kentucky.
- There is a sale on. Its terms are a placeholder.

Anything not on this list is a placeholder: prices, how many bags come in a set, bundle options, reviews, star ratings, review counts, drying instructions, sizes, return details. Never make any of it up.

### 4. The ad this page follows

For voice and context only. Don't put this story on the page: the reader has just read it.

- Ad name: The grandpa hack
- Link headline under the ad's photo: Keep Washing Your Hokas in the Machine. Just Do This First.
- Ad photo: a before/after photo of the same white Hoka on a washing machine, grey and dirty on the left, clean and white on the right.

The ad text:

My grandpa heard my Hokas banging in the washing machine from the living room. He's 91, and I have never seen him get out of a chair that fast.

My white Hokas go in the washing machine. I know it isn't gentle. But scrubbing them by hand takes forever and they never come out really clean, and the machine actually gets them white. When the banging starts, I just turn up the TV.

Grandpa was staying with us for a week after his knee replacement. He was doing the crossword in pen when the thumping started.

"What is that racket?"

"My sneakers."

"In the washer?" He was already reaching for his cane. "Turn it off."

Grandpa ran a shoe store in Dayton for 44 years. He can still guess your shoe size from across a room. So I turned it off.

He fished one dripping shoe out of the drum and held it under the light. He pushed on the back of the heel with his thumb. It folded right in.

"This part is supposed to stand up on its own," he said. "It's what keeps your foot straight. Yours is mush."

He turned the shoe over and showed me where the sole was starting to lift at the toe. A $180 pair, not even a year old. I'd done the same thing to every pair before it. Then he set it on the dryer and looked at me over his glasses.

"For 44 years, people brought shoes back to my store saying they were defective. I asked every one of them the same question. 'You wash these in the machine?' I kept a box in the back room for those. Your grandmother called it the washing machine box."

"So I'm back to the toothbrush?"

He laughed. "You? You won't."

He knows me.

"Keep the machine. The machine isn't the problem. The banging is. A shoe in the wash needs two things. Something scrubbing it, and something keeping it off that drum. And one shoe at a time, so they don't kick each other to pieces."

That was the hack. Two things, one shoe at a time.

I went and got the mesh bag I use for my delicates and held it up.

He looked at it like I'd handed him a hairnet. "That keeps your socks from wandering off. It doesn't scrub anything, and that drum goes right through it."

That night I went looking for something that did both, and I found a padded bag made for exactly this. The inside is lined with over a thousand soft fibers that scrub the shoe as the drum turns. The outside is thick padding for the drum to hit instead of the shoe. One shoe per bag.

When the bags came, I handed one to Grandpa before I'd even opened the other. He turned it inside out. Ran his fingers through the fibers. Squeezed the padding between his thumb and finger.

"That's it," he said. "That's what I meant."

He insisted on supervising the first wash. He pulled a kitchen chair into the laundry room and sat there with his crossword for the whole cycle. Cold water. Regular detergent.

Not one bang. He looked almost disappointed.

When I unzipped them, my Hokas were white. Clean down in the mesh, clean along the sole, cleaner than the machine had ever gotten them on its own.

Grandpa pressed the heel again. Still soft. The damage was done. "But they've got a good while left in them," he said, "now that you've stopped beating them up."

The bags are called Kaliteas. Grandpa made me order a set for him too. He wears white New Balance. "Don't tell anybody I'm vain," he said.

My Hokas still go in the machine. I just can't hear them anymore.

If you can hear your shoes from the next room, my grandpa would tell you to turn it off. Then do this.

👉 https://try.kaliteas.com/li1

P.S. Kaliteas is a small company in Kentucky. Their sale is why Grandpa got a set too, and it's still on, with free shipping.

P.P.S. They give you 60 days. If your shoes don't come out clean, they refund you in full.

### 5. The page, section by section

Use this copy word for word. Text after a colon is the exact copy. Anything in [BRACKETS] or taken from CONFIG follows the placeholder rules in section 7. "Job" lines tell you what each section is for; don't put them on the page.

The order: 1 Hero, 2 The banging, 3 Two things, 4 Comparison, 5 Three steps, 6 Reviews, 7 Offer, 8 Guarantee, 9 FAQ, 10 Closing.

**Section 1: Hero**

- Job: within two seconds, the reader knows they're in the right place. Same promise as the ad's link headline, same before/after photo, same grandpa.
- Small label above the headline: Grandpa's washing machine hack
- Headline (H1): Keep washing your Hokas in the machine. Just do this first.
- Text: Grandpa's rule, from 44 years of selling shoes: a shoe in the wash needs two things. Something scrubbing it, and something keeping it off the drum. One Kaliteas bag does both.
- The before/after slider. Labels: "Before" on the left, "After one wash in the bag" on the right.
- Button: Get the bags
- Three short facts in a row, each with a small icon: 1,000+ soft fibers inside · Thick padding outside · One shoe per bag

*Animation: before/after slider*

- Two layers the same size: "before" (the shoe grey and dirty, with a dark ring along the sole) and "after" (the same shoe clean and white). The before layer is on the left of a vertical divider, the after layer on the right.
- The divider has a round 56px handle with left and right arrows. It can be dragged with a finger or mouse, and moved with the arrow keys (5% per press, Home and End go to the ends). Build it as role="slider" with aria-valuenow.
- When the slider first comes into view, the divider glides from 50% to 70% to 30% and back to 50% over 1.6 seconds, once, to show that it moves. A small "Drag" hint under the handle fades out after the first touch.
- If CONFIG.images.before and CONFIG.images.after are set, use those photos. Otherwise draw both layers with the same SVG shoe.
- Reduced motion: no glide; the divider sits at 50%.

**Section 2: The banging**

- Job: show what the ad could only describe. The reader sees the damage happen, then sees the bag stop it.
- Heading (H2): That banging is your shoes taking a beating.
- Text: For about an hour, every time the drum turns, your shoe slams into steel. That's what folds the heel and lifts the sole at the toe. You can't see it happening. You can hear it.

*Animation: the drum, without and with the bag*

- An SVG front view of a washing-machine drum, about 320px across on a phone. Above it, two toggle buttons: "Without the bag" and "With the bag".
- The drum turns slowly the whole time it plays. The shoe's motion is a set sequence, not a physics simulation: it rides up the inner wall from 6 o'clock to 10 o'clock (700ms, ease-out), falls across to 7 o'clock (450ms, ease-in), then hits the wall (120ms). That is one hit. Use requestAnimationFrame here.
- Without the bag: on every hit the drum shakes 3px for 120ms, and the word THUNK pops up by the impact (bold, 28px, tilted -8°, scales from 0.6 to 1 in 120ms, fades out over 400ms). The shoe's heel caves in a little more on each hit (three steps), and the toe of the sole lifts slightly. After the third hit, this caption fades in: That's what an hour of banging does to a heel.
- With the bag: the same motion, but the shoe is inside the padded bag. On every hit the bag squashes (scale 1.1 by 0.9) and springs back in 300ms. No shake, no word, no damage. After the third hit, this caption fades in: Not one bang.
- Sequence: when the figure comes into view, it plays "Without the bag" (3 hits), pauses 1 second, then switches itself to "With the bag" (3 hits) and stops. The toggle buttons show which one is playing, and tapping one replays it.
- Reduced motion: two still frames side by side. On the left, the dented shoe against the drum wall, with THUNK and the first caption. On the right, the bagged shoe, undamaged, with the second caption.

*Under the figure*

- Text: Grandpa's test: if you can hear your shoes from the next room, turn it off.

**Section 3: Two things, one shoe at a time**

- Job: turn Grandpa's rule into the product, one job at a time.
- Heading (H2): Two things, one shoe at a time.
- Three cards, stacked on phones.
- Card 1 title: Something scrubbing it
- Card 1 text: Over 1,000 soft fibers line the inside. As the drum turns, they work the dirt out from every side at once: down in the mesh, along the sole, places a brush never reaches.
- Card 1 animation: a cross-section of the open bag with the shoe inside and about 40 short fibers along the inner wall. When it comes into view, the fibers sway back and forth (±8°, staggered, 3 cycles of 1.2 seconds) while 12 dirt dots on the shoe fade away one by one. It ends on a clean shoe with the fibers still.
- Card 2 title: Something keeping it off the drum
- Card 2 text: Thick padding on the outside takes every hit, so the shoe never touches steel. No banging, and nothing gets bent out of shape.
- Card 2 animation: a piece of drum wall moves in and knocks the side of the bag. The padding squashes 15% and springs back (ease-out with a small overshoot). Three knocks, then it stops. The shoe inside never moves.
- Card 3 title: One shoe per bag
- Card 3 text: So each shoe gets scrubbed on every side, and the two don't kick each other to pieces.
- Card 3 animation: two closed bags, each with one shoe inside, drop into place side by side, 150ms apart.
- Under the cards, a large pull quote: “That's it. That's what I meant.”
- Attribution under the quote: Grandpa, the first time he turned the bag inside out

**Section 4: Comparison**

- Job: answer the cheap alternatives the reader is already thinking of, in Grandpa's voice.
- Heading (H2): Why not a mesh bag, a pillowcase or a toothbrush?
- A table with four columns: Toothbrush, Mesh bag, Pillowcase, Kaliteas. The Kaliteas column has a light accent background.
- Row 1, "Scrubs the shoe for you": Toothbrush ✗, Mesh bag ✗, Pillowcase ✗, Kaliteas ✓
- Row 2, "Pads the shoe against the drum": Toothbrush – (a dash, with the screen-reader text "not used in the machine"), Mesh bag ✗, Pillowcase ✗, Kaliteas ✓
- Row 3, "Your hands do nothing": Toothbrush ✗, Mesh bag ✓, Pillowcase ✓, Kaliteas ✓
- On phones the table must fit 390px with no sideways scrolling: short column names, icons only in the cells, each icon with screen-reader text.
- **Animation:** when the table comes into view, the marks fill in column by column (Toothbrush, then Mesh bag, then Pillowcase, then Kaliteas), 150ms per cell. Checks draw as a line; crosses fade in. The Kaliteas column's border thickens once its marks are in.
- Under the table, a quote: “That keeps your socks from wandering off. It doesn't scrub anything, and that drum goes right through it.”
- Attribution: Grandpa, on the mesh bag

**Section 5: Three steps**

- Job: show it's as easy as the laundry they already do.
- Heading (H2): Three steps. Same machine, same detergent.
- Step 1: Put one shoe in each bag.
- Step 2: Zip it shut.
- Step 3: Wash with your regular load. Cold water is enough.
- Small note under the steps: Drying: CONFIG.dryingInstructions, or [DRYING INSTRUCTIONS].
- **Animation: the three steps.** Each step has a small drawing that plays when that step scrolls into view. Step 1: a shoe slides down into an open bag (600ms). Step 2: the zipper pull runs along the top and the bag closes (800ms). Step 3: a small drum icon turns once (1 second). Reduced motion: each drawing shows its end state.

**Section 6: Reviews**

- Job: proof from more people than one family.
- Heading (H2): Grandpa's not the only one.
- Rating line: CONFIG.ratingSummary, or the placeholder [KALITEAS'S REAL STAR RATING AND REVIEW COUNT].
- Three review cards from CONFIG.reviews. Each shows the review text, then the name and detail. Stars only if that review's stars value is set. Empty reviews show [REAL CUSTOMER REVIEW, WORD FOR WORD] and [NAME AS KALITEAS SHOWS IT].
- **Animation:** the cards fade up one after another, 120ms apart. No carousel: on phones they stack.

**Section 7: Offer**

- Job: make the choice simple, and give a reason to buy more than one set.
- Heading (H2): One set for every pair you wash.
- Text: Grandpa ended up with a set for his white New Balance. If there's more than one pair of white sneakers in your house, get a set for each.
- Bundle selector: the three CONFIG.bundles options as big tappable cards (radio buttons underneath, for accessibility). Each card shows its label, its contents (or [WHAT'S IN THIS BUNDLE]) and its price (or [PRICE]). The selected card gets a thick accent border and a check mark.
- Button: Get the bags. It links to the selected bundle's url (or checkoutUrl if that's empty).
- Under the button: Free shipping · 60-day money-back guarantee, then CONFIG.saleText (or [SALE TEXT]).
- **Animation:** when a card is selected, its border turns accent-colored and the check mark draws in (200ms). The button's link changes with it.

**Section 8: Guarantee**

- Job: remove the risk for a skeptical buyer.
- **Animation: the seal.** A round badge reading 60-DAY MONEY-BACK GUARANTEE. When it comes into view, its circle draws itself (900ms), then the words fade in, then a check mark draws in the middle. Reduced motion: the finished seal.
- Heading (H2): Try them for 60 days.
- Text: Wash your shoes in them for up to 60 days. If they don't come out clean, Kaliteas refunds you in full.
- Then CONFIG.returnDetails, or [RETURN DETAILS, IF ANY].

**Section 9: FAQ**

- Job: answer the last doubts, honestly.
- Heading (H2): Questions
- **Will it work on my Hokas or On Clouds?** Yes. The bags work with sneakers like Hokas and On Clouds. Then CONFIG.sizes, or [WHICH SHOE SIZES FIT].
- **Do I need hot water?** No. Cold water is enough. The fibers do the scrubbing, so you don't need the heat.
- **Why one shoe per bag?** So each shoe gets scrubbed on every side, and the two don't kick each other around the drum.
- **What detergent should I use?** Your regular detergent.
- **Can they go in the dryer?** CONFIG.dryingInstructions, or [DRYING INSTRUCTIONS].
- **Will it fix a soft heel or a sole that's coming loose?** No. Nothing undoes damage that's already done. The bag stops the banging that causes it, and gets your shoes clean.
- **What if my shoes don't come out clean?** You have 60 days. If they don't come out clean, Kaliteas refunds you in full.
- **Who makes them?** Kaliteas, a small company in Kentucky.
- **Animation:** each question opens and closes smoothly (250ms), and its plus sign turns into a cross. Use buttons with aria-expanded. All questions start closed.

**Section 10: Closing**

- Job: end in the ad's voice, on its last line, with one more chance to buy.
- A large quote, centered: “My Hokas still go in the machine. I just can't hear them anymore.”
- Button: Get the bags
- P.S., in italic serif: P.S. If you can hear your shoes from the next room, Grandpa would tell you to turn it off. Then do this.
- Then the footer.

### 6. Design rules

**Look and feel:** warm and homey, like a well-made magazine article, not a tech startup. Lots of white space, a single column, simple drawings. It should feel like it was made by the same small company that wrote the ad.

**Colors** (put them in CSS variables at the top, so Kaliteas's real brand colors can be swapped in):

- Page background: #FBFAF7 (warm paper). Cards: #FFFFFF.
- Text: #1F1F1F. Secondary text: #57534E. Lines and borders: #E7E5E4.
- Accent, used for buy buttons and highlights: #C2410C, with white text. Hover: #9A3412.
- Check marks: #166534. Crosses: #B91C1C. Always pair color with a shape (check or cross), never color alone.
- Dirt on shoes: #8B7D6B and #D6D3D1. The bag: CONFIG.bagColor, default #3F3F46 (charcoal), with a light #E7E5E4 fiber lining.
- All text must reach WCAG AA contrast (4.5:1). No light grey text.

**Type:**

- Headings: Georgia, "Times New Roman", serif, bold. Body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif. No web fonts.
- Phone sizes: body 20px with line height 1.6, H1 34px, H2 28px, nothing smaller than 17px. Desktop: H1 48px, H2 36px.
- No paragraph wider than about 34em. No all-caps except short labels.

**Layout:**

- Mobile first, designed at 390px wide. One column, max width 680px, 20px side padding. Interactive figures can grow to 880px on desktop.
- 72px between sections on phones, 112px on desktop.
- Hero on desktop only: text on the left, the before/after slider on the right. Everywhere else, one column.
- Header: the Kaliteas logo or wordmark only. No menu, no links away from the page.
- A thin trust bar above the header (not sticky): "Free shipping · 60-day money-back guarantee · " followed by CONFIG.saleText.

**Buttons:**

- Every buy button says exactly: Get the bags
- Full width on phones, at least 56px tall, 20px bold text, 12px corner radius, accent color.
- Under every buy button, in 17px secondary text: Free shipping · 60-day money-back guarantee
- Sticky bottom bar on phones: it slides up once the hero button has scrolled out of view, and hides while the offer section or the final button is on screen. It holds the line "Free shipping · 60-day guarantee" and a Get the bags button.

**Drawings** (inline SVG, so the page is complete without any image files):

- Shoe: a generic white running shoe in side view, with a thick, rocker-shaped cushioned sole, like the shoes in the ad photo. No brand logos.
- Bag: a padded, quilted pouch with a zipper across the top, in CONFIG.bagColor. When shown open or in cross-section, its inside is lined with soft fibers.
- Washing-machine drum: a front view of a steel drum with holes and three paddles.
- One style throughout: flat shapes, 2.5px strokes with round ends, two or three colors per drawing.
- No stock-photo look, no gradients behind text, no glass effects, no emoji.

**Motion, for every animation on the page:**

- Plays once, when the element is at least 40% on screen. Nothing starts before the reader can see it.
- 400 to 700ms with an ease-out curve, unless a figure's spec says otherwise. Animate transform, opacity and SVG stroke-dashoffset only.
- Nothing loops forever. Anything that repeats stops after 3 cycles or 10 seconds and shows a small "Play again" button.
- Anything off screen, or in a hidden tab, pauses.
- Headings, text blocks and cards fade up 16px when they scroll into view, once.
- No parallax, no auto-playing carousels, no flashing, no sound.
- With prefers-reduced-motion: reduce, nothing moves. Every animated figure shows a still, fully labeled end state, and the page makes complete sense without any motion.

### 7. Technical rules

**The file:**

- One file named kaliteas-grandpa.html, with all CSS and JavaScript inline. Plain JavaScript only: no frameworks, no libraries, no CDN links, no web fonts. It must work offline, opened straight from a laptop.
- In the head: <title>Kaliteas: Grandpa's washing machine hack (concept)</title>, a mobile viewport tag, and <meta name="robots" content="noindex, nofollow">.
- Animations: CSS transitions and keyframes, triggered with IntersectionObserver. Use requestAnimationFrame only where a spec in section 5 asks for it.
- Aim for a file under 150 KB, with no errors in the console.

**The CONFIG object.** At the very top of the script, one CONFIG object holds every fact Kaliteas still has to fill in. Its fields:

- checkoutUrl: the product page link. Default "https://kaliteas.com".
- saleText: the current sale line. Default empty.
- bundles: three options, each with label ("1 set", "2 sets", "3 sets"), contents, price and url. Everything empty by default except the labels.
- defaultBundle: which option starts selected. Default 0.
- ratingSummary: Kaliteas's real star rating and review count. Default empty.
- reviews: three reviews, each with text, name, detail and stars. All empty by default.
- images: before, after and logo. All empty by default.
- bagColor: default "#3F3F46".
- dryingInstructions, sizes, returnDetails: all empty by default.

**Placeholders and fallbacks:**

- When a CONFIG value is empty, show a short description of what goes there, in square brackets, inside <mark class="ph">, styled with a #FEF08A background, dark text and a dashed border. Example: [PRICE FOR 2 SETS]. That way nothing on the page looks real when it isn't.
- An empty bundle url uses checkoutUrl. An empty logo shows the word Kaliteas in the heading font. Empty images use the SVG drawings. Empty stars show no stars at all.
- Every buy button is a real <a> link with a data-cta attribute. Its href comes from CONFIG, or from the selected bundle. Buy links open in the same tab.

**Accessibility:**

- Use header, main, footer, and one <section aria-labelledby> per section. Put lang="en" on the html tag.
- Every control is a real <button> or <input>. Toggles use aria-pressed. Result areas use aria-live="polite".
- Every SVG figure has role="img" and an aria-label that says what it shows.
- Tab reaches every control in order, with a visible 3px focus outline. Tap targets are at least 48px.

**Nothing else on the page:** no forms, email capture, payment fields, cookies, tracking pixels, analytics, pop-ups, exit-intent windows, countdown timers, stock counters, "people are viewing this" notices or chat widgets.

**Footer,** one line in secondary text: Concept page for Kaliteas, made for a creative strategy test project. Not a live store page.

### 8. Don'ts

- No invented reviews, star ratings, review counts, customer counts, prices, discounts, savings percentages, "as seen on" logos, awards, lab results or medical claims.
- No "Most popular" or "Best value" labels, and no crossed-out prices, unless CONFIG gives them.
- No fake urgency or scarcity.
- Don't write copy of your own. Use the copy in section 5 word for word. If a section looks bare, give it more space or a better drawing, not more words.
- None of these words: revolutionary, game-changer, ultimate, unlock, elevate, transform, effortless, seamless, hassle-free, say goodbye, look no further, cutting-edge, innovative, miracle, magic, premium, must-have.
- No exclamation marks. No emoji.
- Hoka and On appear only as the shoes people own. Never use their logos or suggest a partnership.

### 9. Done means

Check all of this before you reply:

- All 10 sections in section 5 are on the page, in order, with their copy word for word.
- Every animation in section 5 works, plays when scrolled into view, stops on its own and has a reduced-motion version.
- At 390px wide: no sideways scrolling, body text is 20px and buttons are full width.
- Every buy button opens CONFIG.checkoutUrl, or the URL of the selected bundle.
- Every missing fact shows as a yellow placeholder, never as made-up content.
- Keyboard: Tab reaches every control in order, the slider moves with the arrow keys, and toggles and FAQ questions open with Enter or Space.
- No errors in the browser console.

### 10. How to reply

- Don't ask me questions first. Make sensible choices inside these rules.
- Reply with the complete file in one code block, from <!DOCTYPE html> to </html>. Never write "rest of the code here" or leave a section out.
- If it won't fit in one reply, stop at the end of a section, write PART 1 OF 2, and carry on when I say "continue".
- After the code, list every placeholder on the page, and anything in this brief you couldn't do.

**——— END OF PROMPT 1 ———**

---
## Prompt 2: Walt's test page

**——— START OF PROMPT 2. Copy from the next line. ———**

You are a senior conversion designer and front-end developer. Build one animated landing page as a single HTML file. Read this whole brief before you start.

### 1. The job

Kaliteas sells the Kaliteas Shoe Cleaning Bag on Facebook and Instagram with "native" ads: an ordinary-looking photo with a long first-person story under it. This page is where people land after they click the ad below, "They're not worn out, just dirty". It is a concept page for a job application, and it will be tested against Kaliteas's current page.

The reader has just read the whole ad. They already know the story, the problem and the product. So this page does not tell the story again. It picks up where the ad ends and does what the ad can't:

1. Confirms in the first screen that they're in the right place: the same promise, the same before/after photo, the same characters.
2. Shows how the bag works, with animation, in ways a photo can't.
3. Answers the cheaper alternatives the reader is thinking of.
4. Backs it up with real customer reviews.
5. Makes the offer: bundles, free shipping, the 60-day guarantee.
6. Answers the last doubts, then sends them to Kaliteas's store.

The page never takes payment. Every buy button links to Kaliteas's real store.

### 2. Who lands on this page

- Aged 55+, retired and active. About 2 in 3 are women.
- They wear white Hokas or On Clouds ($150 to $200 a pair), often because their feet or their doctor asked for cushioning.
- They read on a phone, often with reading glasses on. They are skeptical of ads and gadgets.
- They want plain words, big text and buttons that are easy to hit. Pop-ups, countdowns and anything that feels like a trick make them leave.
- They think their white Hokas might be worn out, and they were close to buying a new pair. They know Walt from the ad: the shoe repairman with 50 years at the bench who washed one of the narrator's shoes while she waited.

### 3. Product facts (use only these)

- Product: the Kaliteas Shoe Cleaning Bag.
- Inside: over 1,000 soft fibers. As the drum turns, they scrub the shoe from every side at once.
- Outside: thick padding. The drum hits the padding instead of the shoe, so there's no banging.
- One shoe per bag. Zip it and wash it with a regular load.
- Cold water is enough. Regular detergent.
- Works with sneakers like Hokas and On Clouds.
- 60-day money-back guarantee: if your shoes don't come out clean, Kaliteas refunds you in full.
- Free shipping.
- Kaliteas is a small company in Kentucky.
- There is a sale on. Its terms are a placeholder.

Anything not on this list is a placeholder: prices, how many bags come in a set, bundle options, reviews, star ratings, review counts, drying instructions, sizes, return details. Never make any of it up.

### 4. The ad this page follows

For voice and context only. Don't put this story on the page: the reader has just read it.

- Ad name: They're not worn out, just dirty
- Link headline under the ad's photo: Your Hokas Aren't Worn Out. They're Just Dirty.
- Ad photo: a before/after photo of the same white Hoka, grey and dirty on the left, clean and white on the right.

The ad text:

I was on my way to buy the same $180 Hokas again when the old shoe repairman in our town looked at my feet and said, "Don't you dare."

I wear my white Hokas almost every day. They're the only shoes my heels don't complain in. Morning walks, the grocery store, chasing my grandson around the park. Two years of that and they looked finished. Grey at the toes. Brown soles. A dark ring all the way around the edge that nothing would take off.

I'd scrubbed them on the back porch with dish soap and an old toothbrush more Saturdays than I can count. Lately I'd been running them through the washer. All that thumping, and they still came out grey.

Every time I looked down on my walk, I felt a little older.

So I gave up. I put $180 in my purse and headed for the running store.

On the way, I stopped at the shoe repair shop on Main Street to pick up my husband's boots.

Walt looked at my feet before he looked at my face. Shoe men always do.

"What happened to those?"

I told him they were worn out and I was buying new ones that afternoon.

Walt has been at that bench for over 50 years. It was his father's shop before that. My mother took our school shoes there. She never threw out a pair of shoes in her life without asking the shoe man first.

I'd forgotten that.

"Take one off," he said.

He held it under his lamp and turned it over. He bent it at the toe and watched where it creased. He squeezed the heel. Firm. He ran his thumbnail along the line where the sole meets the top. Tight all the way around.

Then he reached behind him and set somebody else's shoe on the counter. The heel had caved in. The foam was cracked like an old garden hose.

"See the bottom? Smooth. That's a worn-out shoe," he said. "Yours still have all their tread. They're dirty. That's all. Don't you dare buy new ones."

He asked how I'd been cleaning them, and I told him about the toothbrush and the washing machine.

"You wouldn't clean a carpet with a toothbrush," he said. "That mesh is a carpet. The dirt is down in the pile. You're only scrubbing the top."

"And the machine?"

He nodded at the shelf behind him, a row of sneakers waiting for glue. "Most of those came apart in a washing machine. An hour of slamming into a steel drum. Keep that up and you really will need new ones."

Then he leaned on the counter.

"People pay me twenty dollars a pair to clean their sneakers. I probably shouldn't show you how I do it."

He held out his hand. "Leave me that one. Come back in an hour."

I walked down to the diner and drank a coffee I didn't want, with $180 still in my purse.

When I came back, he had my shoe on the counter next to a pair of loafers waiting for heels. White mesh. White sole. No ring. The one still on my foot was the same grey it had been all year.

Same shoe, same morning. I'd been about to throw that out.

He picked a padded bag up off the bench and unzipped it. The inside was lined with soft fibers, more than a thousand of them.

"One shoe in each bag. Zip it. Normal wash, cold water, your regular detergent. When the drum turns, all these fibers rub at the shoe from every direction at once. Down in the mesh, around the sole, places no brush gets to. And the drum hits this padding instead of your shoe."

He handed me the bag. "Do the other one at home. Bring my bag back Saturday."

I washed the other one that night. Not a sound out of the machine. In the morning I stood the pair side by side on the dryer and couldn't tell which one Walt had done.

When I took his bag back, I read the tag sewn inside. Kaliteas. A little company in Kentucky. I ordered two sets that afternoon: one for my Hokas, and one for my husband's white golf shoes, which he'd quietly stopped wearing.

Tuesday at my walking group, my friend Linda looked down and said, "You finally got new ones."

"Same pair," I said.

They aren't perfect. There's a scuff on the left toe that no washing is getting out. But they're white, and Walt says there are plenty of miles left in them.

The $180 went back in the bank.

My mother never threw out a pair of shoes without asking the shoe man first. I'm going to start doing what she did.

Before you spend $180 on the same pair again, give yours one wash in this. You might find out there was never anything wrong with them.

👉 https://try.kaliteas.com/li1

P.S. Walt's test, if you're not sure about yours: turn one over. If you can still see the tread, they're not worn out. Kaliteas is a small company in Kentucky, and they have a sale on right now, with free shipping.

P.P.S. They give you 60 days. If your shoes don't come out clean, they refund you in full.

### 5. The page, section by section

Use this copy word for word. Text after a colon is the exact copy. Anything in [BRACKETS] or taken from CONFIG follows the placeholder rules in section 7. "Job" lines tell you what each section is for; don't put them on the page.

The order: 1 Hero, 2 Walt's test, 3 Why scrubbing fails, 4 Why the washer wrecks them, 5 Three steps, 6 The $180, 7 Reviews, 8 Offer, 9 Guarantee, 10 FAQ, 11 Closing.

**Section 1: Hero**

- Job: within two seconds, the reader knows they're in the right place. Same promise as the ad's link headline, same before/after photo.
- Small label above the headline: Walt's test
- Headline (H1): Your Hokas aren't worn out. They're just dirty.
- Text: Before you spend $180 on the same pair again, give yours one wash in this.
- The before/after slider. Labels: "Before" on the left, "After one wash" on the right. Caption under it: Same shoe, same morning. One wash apart.
- Button: Get the bags
- Three short facts in a row, each with a small icon: 1,000+ soft fibers inside · Thick padding outside · One shoe per bag

*Animation: before/after slider*

- Two layers the same size: "before" (the shoe grey and dirty, with a dark ring along the sole) and "after" (the same shoe clean and white). The before layer is on the left of a vertical divider, the after layer on the right.
- The divider has a round 56px handle with left and right arrows. It can be dragged with a finger or mouse, and moved with the arrow keys (5% per press, Home and End go to the ends). Build it as role="slider" with aria-valuenow.
- When the slider first comes into view, the divider glides from 50% to 70% to 30% and back to 50% over 1.6 seconds, once, to show that it moves. A small "Drag" hint under the handle fades out after the first touch.
- If CONFIG.images.before and CONFIG.images.after are set, use those photos. Otherwise draw both layers with the same SVG shoe.
- Reduced motion: no glide; the divider sits at 50%.

**Section 2: Walt's test**

- Job: let the reader check their own shoes. Most will find the tread, and decide for themselves that their shoes are dirty, not worn out.
- Heading (H2): Worn out, or just dirty? Walt's ten-second test.
- Text: Turn one of your shoes over. If you can still see the tread, it isn't worn out.

*Animation: the flip*

- A card with two faces. Front: the shoe in side view. Back: the sole seen from below, with a clear tread pattern (grooves and lugs), a little worn at the heel but still visible.
- A button under the card: Turn it over. Pressing it rotates the card 180° (CSS 3D, rotateX, perspective 800px, 700ms) to show the sole, and the button then reads: Turn it back.
- After the first flip, this question and two answer buttons fade in: Can you still see the tread on yours?
- Answer 1: Yes, I can see it. Result: Then they're not worn out. They're dirty. One wash will show you. Then a Get the bags button.
- Answer 2: No, it's worn smooth. Result: Then it's time for a new pair. Wash the new ones in a bag from day one, so the drum never gets to them. Then a Get the bags button.
- The result appears in an aria-live area, fading in. The reader can change their answer.
- Reduced motion: the card swaps faces with a quick fade instead of a rotation.

*After the test*

- Text:  Walt checks two more things. He squeezes the heel: it should feel firm. And he runs a thumbnail along the edge where the sole meets the top: it should be tight all the way around.

**Section 3: Why scrubbing fails**

- Job: explain, in Walt's words, why hand-scrubbing never got them white, and why the fibers do.
- Heading (H2): “That mesh is a carpet.”
- Text: The dirt is down in the weave. A brush only scrubs the top. Inside the bag, over 1,000 soft fibers press into the mesh from every side at once while the drum turns.

*Animation: the cross-section*

- A close-up cross-section of shoe mesh drawn like carpet pile: a row of woven loops, with 8 dirt dots on the surface and 8 deep down between the loops. Two toggle buttons above it: "Toothbrush" and "Kaliteas bag".
- Toothbrush: a brush sweeps across the top three times (1.8 seconds in all). The surface dots fade; the deep dots stay. Caption fades in: Only the top gets clean.
- Kaliteas bag: soft fibers reach in from above and below and sway for three cycles. All 16 dots fade, the deep ones last. Caption fades in: Clean down in the mesh.
- Sequence: when the figure comes into view it plays Toothbrush, pauses 1 second, then switches itself to Kaliteas bag and stops. Tapping a toggle replays that one.
- Reduced motion: two still frames side by side, each with its caption.

**Section 4: Why the washer wrecks them**

- Job: close the other way out. The machine on its own isn't the answer either.
- Heading (H2): And why the washer on its own wrecks them.
- A quote: “Most of those came apart in a washing machine. An hour of slamming into a steel drum. Keep that up and you really will need new ones.”
- Attribution: Walt, pointing at his shelf of sneakers waiting for glue

*Animation: the drum, without and with the bag*

- An SVG front view of a washing-machine drum, about 320px across on a phone. Above it, two toggle buttons: "Without the bag" and "With the bag".
- The drum turns slowly the whole time it plays. The shoe's motion is a set sequence, not a physics simulation: it rides up the inner wall from 6 o'clock to 10 o'clock (700ms, ease-out), falls across to 7 o'clock (450ms, ease-in), then hits the wall (120ms). That is one hit. Use requestAnimationFrame here.
- Without the bag: on every hit the drum shakes 3px for 120ms, and the word THUNK pops up by the impact (bold, 28px, tilted -8°, scales from 0.6 to 1 in 120ms, fades out over 400ms). The shoe's heel caves in a little more on each hit (three steps), and the toe of the sole lifts slightly. After the third hit, this caption fades in: That's how a good pair ends up on Walt's shelf.
- With the bag: the same motion, but the shoe is inside the padded bag. On every hit the bag squashes (scale 1.1 by 0.9) and springs back in 300ms. No shake, no word, no damage. After the third hit, this caption fades in: The drum hits the padding, not the shoe.
- Sequence: when the figure comes into view, it plays "Without the bag" (3 hits), pauses 1 second, then switches itself to "With the bag" (3 hits) and stops. The toggle buttons show which one is playing, and tapping one replays it.
- Reduced motion: two still frames side by side. On the left, the dented shoe against the drum wall, with THUNK and the first caption. On the right, the bagged shoe, undamaged, with the second caption.

**Section 5: Three steps**

- Job: show it's as easy as the laundry they already do.
- Heading (H2): One shoe per bag. Zip it. Regular wash.
- A quote above the steps: “One shoe in each bag. Zip it. Normal wash, cold water, your regular detergent.”
- Attribution: Walt
- Step 1: Put one shoe in each bag.
- Step 2: Zip it shut.
- Step 3: Wash with your regular load. Cold water is enough.
- Small note under the steps: Drying: CONFIG.dryingInstructions, or [DRYING INSTRUCTIONS].
- **Animation: the three steps.** Each step has a small drawing that plays when that step scrolls into view. Step 1: a shoe slides down into an open bag (600ms). Step 2: the zipper pull runs along the top and the bag closes (800ms). Step 3: a small drum icon turns once (1 second). Reduced motion: each drawing shows its end state.

**Section 6: The $180**

- Job: put the price next to the new pair they were about to buy.
- Heading (H2): The $180 went back in the bank.
- Two horizontal bars, labeled. Bar 1: A new pair of Hokas (what she almost spent), $180. Bar 2: A set of Kaliteas bags, then the price of the first bundle (or [PRICE OF 1 SET]).
- Text: If one wash shows there was nothing wrong with them, that's a new pair you don't have to buy. And the bags keep working on every pair after.
- **Animation:** the bars grow from zero (900ms; the second starts 300ms after the first). The $180 bar is full width, and the bag bar is its price divided by 180 (at least 8%). If the price is still a placeholder, draw the second bar at 25% with a dashed outline. Reduced motion: the bars at full length.

**Section 7: Reviews**

- Job: proof from more people than one town.
- Heading (H2): “You finally got new ones.” “Same pair.”
- Text: What other Kaliteas customers say:
- Rating line: CONFIG.ratingSummary, or the placeholder [KALITEAS'S REAL STAR RATING AND REVIEW COUNT].
- Three review cards from CONFIG.reviews. Each shows the review text, then the name and detail. Stars only if that review's stars value is set. Empty reviews show [REAL CUSTOMER REVIEW, WORD FOR WORD] and [NAME AS KALITEAS SHOWS IT].
- **Animation:** the cards fade up one after another, 120ms apart. No carousel: on phones they stack.

**Section 8: Offer**

- Job: make the choice simple, and give a reason to buy more than one set.
- Heading (H2): One set for your Hokas. One for the pair you gave up on.
- Text: She ordered two sets: one for her Hokas, and one for her husband's white golf shoes, which he'd quietly stopped wearing.
- Bundle selector: the three CONFIG.bundles options as big tappable cards (radio buttons underneath, for accessibility). Each card shows its label, its contents (or [WHAT'S IN THIS BUNDLE]) and its price (or [PRICE]). The selected card gets a thick accent border and a check mark.
- Button: Get the bags. It links to the selected bundle's url (or checkoutUrl if that's empty).
- Under the button: Free shipping · 60-day money-back guarantee, then CONFIG.saleText (or [SALE TEXT]).
- **Animation:** when a card is selected, its border turns accent-colored and the check mark draws in (200ms). The button's link changes with it.

**Section 9: Guarantee**

- Job: remove the risk for a skeptical buyer.
- **Animation: the seal.** A round badge reading 60-DAY MONEY-BACK GUARANTEE. When it comes into view, its circle draws itself (900ms), then the words fade in, then a check mark draws in the middle. Reduced motion: the finished seal.
- Heading (H2): Try them for 60 days.
- Text: Wash your shoes in them for up to 60 days. If they don't come out clean, Kaliteas refunds you in full.
- Then CONFIG.returnDetails, or [RETURN DETAILS, IF ANY].

**Section 10: FAQ**

- Job: answer the last doubts, honestly.
- Heading (H2): Questions
- **How do I know if mine are worn out or just dirty?** Turn one over. If you can still see the tread, the heel feels firm and the sole is tight along the edge, they're dirty, not worn out.
- **Will it work on my Hokas or On Clouds?** Yes. The bags work with sneakers like Hokas and On Clouds. Then CONFIG.sizes, or [WHICH SHOE SIZES FIT].
- **Do I need hot water?** No. Cold water is enough. The fibers do the scrubbing, so you don't need the heat.
- **Why one shoe per bag?** So each shoe gets scrubbed on every side, and the two don't kick each other around the drum.
- **Will it fix a scuff or a tear?** No. It cleans dirt. It won't fix a scuff, a tear or a sole that's coming loose.
- **Can they go in the dryer?** CONFIG.dryingInstructions, or [DRYING INSTRUCTIONS].
- **What if my shoes don't come out clean?** You have 60 days. If they don't come out clean, Kaliteas refunds you in full.
- **Who makes them?** Kaliteas, a small company in Kentucky.
- **Animation:** each question opens and closes smoothly (250ms), and its plus sign turns into a cross. Use buttons with aria-expanded. All questions start closed.

**Section 11: Closing**

- Job: end in the ad's voice, on its strongest line, with one more chance to buy.
- A large quote, centered: “My mother never threw out a pair of shoes without asking the shoe man first.”
- Text: Before you spend $180 on the same pair again, give yours one wash in this.
- Button: Get the bags
- P.S., in italic serif: P.S. Walt's test, if you're not sure about yours: turn one over. If you can still see the tread, they're not worn out.
- Then the footer.

### 6. Design rules

**Look and feel:** warm and homey, like a well-made magazine article, not a tech startup. Lots of white space, a single column, simple drawings. It should feel like it was made by the same small company that wrote the ad.

**Colors** (put them in CSS variables at the top, so Kaliteas's real brand colors can be swapped in):

- Page background: #FBFAF7 (warm paper). Cards: #FFFFFF.
- Text: #1F1F1F. Secondary text: #57534E. Lines and borders: #E7E5E4.
- Accent, used for buy buttons and highlights: #C2410C, with white text. Hover: #9A3412.
- Check marks: #166534. Crosses: #B91C1C. Always pair color with a shape (check or cross), never color alone.
- Dirt on shoes: #8B7D6B and #D6D3D1. The bag: CONFIG.bagColor, default #3F3F46 (charcoal), with a light #E7E5E4 fiber lining.
- All text must reach WCAG AA contrast (4.5:1). No light grey text.

**Type:**

- Headings: Georgia, "Times New Roman", serif, bold. Body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif. No web fonts.
- Phone sizes: body 20px with line height 1.6, H1 34px, H2 28px, nothing smaller than 17px. Desktop: H1 48px, H2 36px.
- No paragraph wider than about 34em. No all-caps except short labels.

**Layout:**

- Mobile first, designed at 390px wide. One column, max width 680px, 20px side padding. Interactive figures can grow to 880px on desktop.
- 72px between sections on phones, 112px on desktop.
- Hero on desktop only: text on the left, the before/after slider on the right. Everywhere else, one column.
- Header: the Kaliteas logo or wordmark only. No menu, no links away from the page.
- A thin trust bar above the header (not sticky): "Free shipping · 60-day money-back guarantee · " followed by CONFIG.saleText.

**Buttons:**

- Every buy button says exactly: Get the bags
- Full width on phones, at least 56px tall, 20px bold text, 12px corner radius, accent color.
- Under every buy button, in 17px secondary text: Free shipping · 60-day money-back guarantee
- Sticky bottom bar on phones: it slides up once the hero button has scrolled out of view, and hides while the offer section or the final button is on screen. It holds the line "Free shipping · 60-day guarantee" and a Get the bags button.

**Drawings** (inline SVG, so the page is complete without any image files):

- Shoe: a generic white running shoe in side view, with a thick, rocker-shaped cushioned sole, like the shoes in the ad photo. No brand logos.
- Bag: a padded, quilted pouch with a zipper across the top, in CONFIG.bagColor. When shown open or in cross-section, its inside is lined with soft fibers.
- Washing-machine drum: a front view of a steel drum with holes and three paddles.
- One style throughout: flat shapes, 2.5px strokes with round ends, two or three colors per drawing.
- No stock-photo look, no gradients behind text, no glass effects, no emoji.

**Motion, for every animation on the page:**

- Plays once, when the element is at least 40% on screen. Nothing starts before the reader can see it.
- 400 to 700ms with an ease-out curve, unless a figure's spec says otherwise. Animate transform, opacity and SVG stroke-dashoffset only.
- Nothing loops forever. Anything that repeats stops after 3 cycles or 10 seconds and shows a small "Play again" button.
- Anything off screen, or in a hidden tab, pauses.
- Headings, text blocks and cards fade up 16px when they scroll into view, once.
- No parallax, no auto-playing carousels, no flashing, no sound.
- With prefers-reduced-motion: reduce, nothing moves. Every animated figure shows a still, fully labeled end state, and the page makes complete sense without any motion.

### 7. Technical rules

**The file:**

- One file named kaliteas-walt.html, with all CSS and JavaScript inline. Plain JavaScript only: no frameworks, no libraries, no CDN links, no web fonts. It must work offline, opened straight from a laptop.
- In the head: <title>Kaliteas: Walt's test (concept)</title>, a mobile viewport tag, and <meta name="robots" content="noindex, nofollow">.
- Animations: CSS transitions and keyframes, triggered with IntersectionObserver. Use requestAnimationFrame only where a spec in section 5 asks for it.
- Aim for a file under 150 KB, with no errors in the console.

**The CONFIG object.** At the very top of the script, one CONFIG object holds every fact Kaliteas still has to fill in. Its fields:

- checkoutUrl: the product page link. Default "https://kaliteas.com".
- saleText: the current sale line. Default empty.
- bundles: three options, each with label ("1 set", "2 sets", "3 sets"), contents, price and url. Everything empty by default except the labels.
- defaultBundle: which option starts selected. Default 0.
- ratingSummary: Kaliteas's real star rating and review count. Default empty.
- reviews: three reviews, each with text, name, detail and stars. All empty by default.
- images: before, after and logo. All empty by default.
- bagColor: default "#3F3F46".
- dryingInstructions, sizes, returnDetails: all empty by default.

**Placeholders and fallbacks:**

- When a CONFIG value is empty, show a short description of what goes there, in square brackets, inside <mark class="ph">, styled with a #FEF08A background, dark text and a dashed border. Example: [PRICE FOR 2 SETS]. That way nothing on the page looks real when it isn't.
- An empty bundle url uses checkoutUrl. An empty logo shows the word Kaliteas in the heading font. Empty images use the SVG drawings. Empty stars show no stars at all.
- Every buy button is a real <a> link with a data-cta attribute. Its href comes from CONFIG, or from the selected bundle. Buy links open in the same tab.

**Accessibility:**

- Use header, main, footer, and one <section aria-labelledby> per section. Put lang="en" on the html tag.
- Every control is a real <button> or <input>. Toggles use aria-pressed. Result areas use aria-live="polite".
- Every SVG figure has role="img" and an aria-label that says what it shows.
- Tab reaches every control in order, with a visible 3px focus outline. Tap targets are at least 48px.

**Nothing else on the page:** no forms, email capture, payment fields, cookies, tracking pixels, analytics, pop-ups, exit-intent windows, countdown timers, stock counters, "people are viewing this" notices or chat widgets.

**Footer,** one line in secondary text: Concept page for Kaliteas, made for a creative strategy test project. Not a live store page.

### 8. Don'ts

- No invented reviews, star ratings, review counts, customer counts, prices, discounts, savings percentages, "as seen on" logos, awards, lab results or medical claims.
- No "Most popular" or "Best value" labels, and no crossed-out prices, unless CONFIG gives them.
- No fake urgency or scarcity.
- Don't write copy of your own. Use the copy in section 5 word for word. If a section looks bare, give it more space or a better drawing, not more words.
- None of these words: revolutionary, game-changer, ultimate, unlock, elevate, transform, effortless, seamless, hassle-free, say goodbye, look no further, cutting-edge, innovative, miracle, magic, premium, must-have.
- No exclamation marks. No emoji.
- Hoka and On appear only as the shoes people own. Never use their logos or suggest a partnership.

### 9. Done means

Check all of this before you reply:

- All 11 sections in section 5 are on the page, in order, with their copy word for word.
- Every animation in section 5 works, plays when scrolled into view, stops on its own and has a reduced-motion version.
- At 390px wide: no sideways scrolling, body text is 20px and buttons are full width.
- Every buy button opens CONFIG.checkoutUrl, or the URL of the selected bundle.
- Every missing fact shows as a yellow placeholder, never as made-up content.
- Keyboard: Tab reaches every control in order, the slider moves with the arrow keys, and toggles and FAQ questions open with Enter or Space.
- No errors in the browser console.

### 10. How to reply

- Don't ask me questions first. Make sensible choices inside these rules.
- Reply with the complete file in one code block, from <!DOCTYPE html> to </html>. Never write "rest of the code here" or leave a section out.
- If it won't fit in one reply, stop at the end of a section, write PART 1 OF 2, and carry on when I say "continue".
- After the code, list every placeholder on the page, and anything in this brief you couldn't do.

**——— END OF PROMPT 2 ———**

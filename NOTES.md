# Spanish Village notes

One short note per build, newest first. Live game: https://novamancer.github.io/spanish-village/

**North star: language manifests the world.** Every word you learn appears in a living village. The village starts as an empty plaza and is built word by word, so playing it is accidentally immersive.

## Build 1 (Dec 20 2026): the scaffold
This is the Spanish sister game to Japanese Village (build 18). **The setting is Mexico City:** one village-like colonia, in the spirit of Coyoacán. It's a neighborhood with its own plaza, kiosko and mercado and a village feel, with the wider city at the edges (a skyline and a tower on both sides, and snow-capped volcanoes behind). Vocabulary and flavor are Mexican Spanish. (Amelia, Dec 20: first Mexico, not Spain; then, more precisely, Mexico City, a Coyoacán-like colonia.) Scaffolding only: small and working, with no full lesson content yet.

**Carried over from Japanese Village**
- Same setup: one static `index.html`, served by GitHub Pages from `main` at the root, with `.nojekyll`, `manifest.webmanifest` (installable, portrait) and a network-first service worker (`sw.js`, bump `VERSION` every release; caches are named `sv-…`).
- Same core loop: **Learn a new word** (meet it, pick it, write it) and it arrives in the village with a pop. Each word comes due on spaced intervals (2, 4, 7, 14, 30, 60 days) and wears down (greys out, cracks, cobwebs). Tap it and mend it by writing or saying its name. At most four things are worn at once. A miss brings the word back the next day.
- Same look: palette, cards, toasts, pastel keys, Hear it, the mic (speech recognition when the phone offers it), and English that disappears once a word is learned.
- Same input options: **pick** (choose the word from three) or **write** (the village keyboard, or "Use my phone keyboard instead"). Mending offers "Pick it instead" (mends it for a day) and writing (a clean write moves it up a step). Practice from the word card offers both too.

**Replaced**
- The kana keyboard became a **Spanish keyboard**: the Spanish layout with ñ beside l, a top row with á é í ó ú ü ¡ ! ¿ ?, a capitals key, space (espacio), clear and OK. Like the kana keyboard, every key says its letter (a Mexican Spanish voice, es-MX, where the phone has one; otherwise US or Latin American Spanish, then any Spanish). The word-choice bar works like kana conversion: write *arbol* and it offers **árbol**.
- Kind checking, never marked wrong for small things: the article can be left out (*casa* gets "With its little word it's la casa"), a missing accent or ñ is accepted with a note, and a wrong article is accepted and said back correctly.
- Japanese words, places and culture are gone. The starter set is 11 words, each one a piece of the colonia: el sol, la casa (a pink house with a turquoise door), **la plaza** (a kiosko bandstand), el árbol (a purple jacaranda), la flor (orange cempasúchil), el perro, el agua (fills a Talavera-tiled fountain), el gato (on an adobe wall), **el mercado** (a market stall with fruit and chiles), **la panadería** (a yellow bakery with conchas in the window) and la luna. Arrival lines are Mexican Spanish (¡Mi casa es tu casa!, ¡Pásele, marchante!, ¡Agua fresca!). el agua gets a note on why a feminine word takes el. Speech recognition listens for es-MX.

**Deliberately NOT carried over**
- **The train-line map is not here.** No map or travel system at all for now. It will be rethought for a Spanish setting later.
- Everything else from builds 2 to 18 is left out for now: towns, letters and mailbox, shop and money, café, house rooms, calendar, clock, clothing store, Tell the village, kanji signs, Help! pause, the ending, the budget page and the research notes.

**For testing:** Settings has "Wear something down now", which wears one learned thing at once so mending can be tried without waiting days.

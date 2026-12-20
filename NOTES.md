# Spanish Village notes

One short note per build, newest first. Live game: https://novamancer.github.io/spanish-village/

**North star: language manifests the world.** Every word you learn appears in a living village. The village starts as an empty plaza and is built word by word, so playing it is accidentally immersive.

## Build 2 (Dec 20 2026): the mercado
**The mercado is the first place you can go inside.** It's modeled on Japanese Village's shop and uses the same core loop. (Lia agreed on Dec 20: after the 11 starter words, the mercado comes next.)

- **Going inside.** Once *el mercado* is learned, a **Mercado →** button sits beside Learn a new word. Tapping the stall in the colonia also offers "Go inside the mercado". Inside there are salmon walls, papel picado overhead, a tiled floor and the door back to the plaza on the left (tap it, or use **← Plaza**). The header says *El mercado*.
- **9 mercado words** come after the 11 starters, and each one appears inside the mercado: **la vendedora** (behind her teal stall, with a scale), el mango, el plátano, **el peso** (a two-metal coin with a face), la naranja, el chile (in a woven basket), el limón, el aguacate (one cut open) and el jitomate. There are Mexican notes on plátano, limón (the green lime), jitomate (and *tomate* = tomatillo), el vendedor, *marchante*, and $ for pesos. Learning, picking, writing, wearing down and mending all work exactly as in the colonia. Pick choices now come from the same place, so a mercado word is never picked against *el sol*.
- **Pesos.** Learning *el peso* gives you $50. After that each new word earns $10, mending by writing earns $5, and remembering a word in Practice earns $2. Your pesos show in a pill in the header (tap it for how to earn them).
- **Shopping** (once *la vendedora*, *el peso* and a fruit are learned, use **Shop**, or tap the vendedora). The vendedora greets you (*¡Pásele, marchante! ¿Qué va a llevar?*) and shows you your list. Ask for it by **writing** (*un mango, por favor*, *quiero un mango*, or just *mango* all work, with gentle notes for a missing accent or the wrong *un/una*) or by **picking** from three phrases. She says the price (*Son doce pesos*, with the digits shown too) and you pay with Mexican money: $1, $2, $5 and $10 coins and the green $20 and pink $50 bills. Pay too little and she says *Faltan … pesos*. Pay too much and you get your change (*Su cambio: …*). Prices go from $2 (a limón) to $18 (an aguacate).
- What you buy goes into **la canasta** by the door and stays there until tomorrow. Tap it to see today's shopping.
- Settings has "Add 50 pesos (for testing)".

**Not yet:** travel. Later it will mean walking the colonia (streets, neighbors' doors, the plaza), then the Metro or a pesero for trips farther out. There are no numbers lessons yet either, so prices are heard and shown as digits.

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

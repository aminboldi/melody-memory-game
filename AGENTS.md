# Melody's Game — Agent Instructions

## Project overview

A memory matching card game built for a child named Melody. Vanilla HTML/CSS/JS, zero dependencies, PWA-ready.

## Directory structure

```
memory-game/
├── index.html       # Game shell + PWA meta tags + sticker splash overlay
├── game.js          # Game logic (shuffle, flip, match, win, sparkles, sticker splash)
├── style.css        # Responsive layout, card/sticker/sparkle/background animations
├── manifest.json    # PWA manifest (references img/icon-192.png and img/icon-512.png)
├── sw.js            # Service worker (offline support)
├── sticker.webp     # Splashed on screen each time a match is found
└── img/             # Photos used as card images (currently 20 images)
```

## How it works

- **Game**: 4x4 grid, 8 pairs (16 cards). Each new game randomly picks 8 images from `img/`.
- **Image list**: `game.js` has an `ALL_IMAGES` array listing every image in `img/`. Add or remove images by editing that array.
- **Sticker splash**: `sticker.webp` pops up in the center of the screen with a bounce animation every time a correct match is made.
- **Sparkles**: Matching a pair spawns a burst of emoji particles from both cards.
- **Background**: Animated gradient + floating decorative emojis (paw prints, stars, hearts) drifting upward.
- **To change name**: Search for "Melody" in `index.html` and replace (title, h1, win message). Also update `manifest.json` name fields.
- **PWA icons**: `manifest.json` expects `img/icon-192.png` and `img/icon-512.png` — these must be created for the PWA install prompt to work.

## Dev server

```
cd memory-game && python3 -m http.server 8080
```

No build step — just serve the directory.

## Deploying to VPS

Copy the `memory-game/` folder to any static web root (nginx, apache, python http.server). The PWA will prompt "Add to Home Screen" on Android/iOS after the first visit. The service worker caches for offline use.

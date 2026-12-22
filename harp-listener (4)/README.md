# Harp Listener — Phase 1

Files (keep this folder structure exactly):

```
harp-listener/
  index.html        the whole app
  manifest.json     tells Android it's an installable app
  sw.js             service worker: makes it work offline
  icon-192.png, icon-512.png, icon-maskable-512.png   app icons
```

The microphone only works on **HTTPS**, so you need to host the folder. Both options below are free.

## Option A: Netlify Drop (easiest, phone-only)

1. On your phone, download `harp-listener.zip` and unzip it (Files app → tap the zip → Extract).
2. In Chrome open **app.netlify.com/drop** and sign up free (Google/GitHub/email).
3. Tap the drop area and choose the unzipped `harp-listener` folder. If the phone picker won't take a folder, upload the zip instead: Netlify unpacks it.
4. Netlify gives you a link like `https://something-random.netlify.app`. Open it. Rename it under *Site settings → Change site name* if you like.
5. To update later: *Deploys* tab → drag the new folder/zip onto it.

## Option B: GitHub Pages

1. Sign in at github.com in Chrome (tap ⋮ → *Desktop site* makes it easier).
2. **+** → *New repository* → name it `harp-listener` → **Public** → *Create*.
3. *Add file → Upload files* → select all 6 files (`index.html`, `manifest.json`, `sw.js` and the 3 icons) → *Commit changes*.
4. *Settings → Pages* → Source: **Deploy from a branch** → Branch `main`, folder `/ (root)` → Save.
5. Wait 1–2 minutes. Your app is at `https://YOUR-USERNAME.github.io/harp-listener/`.

## Install on your Android home screen

1. Open your HTTPS link in **Chrome**.
2. Tap **Start listening** once and allow the microphone.
3. Tap ⋮ (top right) → **Install app** (or *Add to Home screen* → *Install*).
4. Launch it from the home-screen icon. It opens full-screen, and works offline after the first visit.

## Using it

- Hold the phone 20–40 cm from the harp. If the level bar turns red, move back or play softer.
- Check the **Microphone settings Chrome applied** box. All three should be green "off". If one is red, your phone forced it on; results may still be fine but bends can wobble.
- *Detection settings*: raise **Min clarity** if it shows random notes in noise, lower it if it misses soft notes. More **Smoothing** = steadier but slower.

## Updating

When you change any file, also change `CACHE_VERSION` in `sw.js` (e.g. `v1` → `v2`), re-upload, then close and reopen the app twice.

## Notes

- Pitch engine: the `pitchy` library (McLeod method) loads from the jsDelivr CDN on first Start and is cached for offline use. If it can't load, a built-in McLeod fallback takes over automatically (shown under *Engine*).
- Browser limits: Android Chrome adds roughly 20–150 ms of audio latency. That's fine for note display; tight rhythm grading (Phase 8) may later want a Capacitor/Oboe native build.
- Ollama (qwen3:8b): it can't run inside a phone PWA. A later optional add-on could call it on your PC over your home Wi-Fi for tab-text cleanup or practice-coaching summaries. Not part of the core app.

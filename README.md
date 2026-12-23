# You're on

**Live site:** https://anubrr21.github.io/interactup-youre-on/

A reimagining of [interactup.in](https://interactup.in) for the InteractUp Nexus National Hackathon.

InteractUp helps people get over stage fear. So instead of describing that, this site puts you on the stage: 6,000 people, one for every member, watching you and reacting to your voice.

## Run it

```
npm install
npm run dev
npm run build
```

The site runs at http://localhost:5199 and builds to `dist`. Microphone access needs `localhost` or HTTPS.

## What's inside

| File | What it does |
| --- | --- |
| `src/hall.js` | The theatre: exactly 6,000 instanced people across the stalls and two balconies, with light, haze, the microphone and the voice ripple |
| `src/booth.js` | Take the mic: level metering, three speaking rounds, scoring, synthesised applause, the voice poster |
| `src/rooms.js` | Nine rooms holding the rest of InteractUp's site, the curtain between them, the floor-plan menu and the usher you can type or speak to |
| `src/main.js` | Seat map, streak stairs, poster wall, partner message builder |
| `src/data.js` | Content for the main stage page. Room content sits at the top of `src/rooms.js` |

## Good to know

- Audio is measured in the browser and never uploaded by this site. The live transcript is off by default because the browser's speech service may process audio elsewhere.
- Works without a microphone (sample voice), without WebGL (static hero), by keyboard, and with reduced motion.
- Player sign-in, the leaderboard and certificate lookup need InteractUp's own database, so those buttons open the current site.
- Event posters, videos, team photos, programme photos and facts belong to InteractUp and come from its website and Unstop pages.

Built with Vite, three.js, the Web Audio API and the variable fonts Anybody and Figtree.

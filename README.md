# DFW Vice City

> **A Story About A Crew.**

An interactive map of the DFW Kopat Kumari WhatsApp group — 7 households, 34 missions, 5 years, 1 crew. Built with a GTA Vice City aesthetic using real events from the group chat (December 2020 – April 2026).

**[Live Demo →](https://dfw-vice-city.vercel.app)**

![DFW Vice City Screenshot](https://raw.githubusercontent.com/denzilferreira/dfw-vice-city/main/public/screenshot.png)

---

## What is this

The DFW Kopat Kumari crew — a WhatsApp group of friends spread across Fort Worth, Roanoke, Irving, Frisco, Plano, Mesquite, and Austin — has been running since December 2020. This is their story, told as a GTA Vice City mission map.

Every marker on the map is a real event. Every quote in the mission briefings is from the actual group chat.

### Features

- **Interactive DFW map** — 7 household pins, highway grid, event markers across the metroplex
- **34 missions** across 4 acts (2020–2026), each with a GTA-style mission briefing
- **Real quotes** from the group chat embedded in every mission panel
- **Timeline bar** scrubbing through December 2020 → April 2026
- **Radio DFW Kopat FM 91.9** — 4 shows with typewriter-effect scripts based on real group in-jokes
- **GTA Vice City aesthetic** — neon palette, Oswald/Rajdhani fonts, scanline overlays, MISSION PASSED screen

### The Crew (15 members, 7 households)

| Household | Members |
|-----------|---------|
| Irving / Farmers Branch | Royal & Rachna |
| Roanoke | Jesmith & Tejal |
| Fort Worth | Denzil & Shivani |
| Frisco / Lewisville | Bunty & Anna |
| Plano | Craig & Oriestee |
| Mesquite | Olf |
| Austin | Stewyn & Lora |

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19 + Vite 8 |
| Animations | Framer Motion |
| Map | SVG (custom coordinate system) |
| Fonts | Oswald, Rajdhani, Share Tech Mono |
| Deployment | Vercel |

No backend. No database. Pure static site — all data is compiled from the WhatsApp export at build time.

---

## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

```bash
npm run build   # production build
npm run preview # preview production build
```

---

## Architecture

```
src/
  data/
    characters.js   # 15 crew members with NPC roles, bios, catchphrases
    events.js       # 34 missions across 4 acts
    locations.js    # 7 households + 10 venues + highway SVG paths
  components/
    LoadingScreen.jsx  # GTA-style loading with DFW skyline + group tips
    DFWMap.jsx         # SVG map — households, event markers, highways
    Timeline.jsx       # 2020→2026 scrubber with act color bands
    MissionPanel.jsx   # GTA mission briefing — slides in from right
    RadioPlayer.jsx    # Radio DFW Kopat FM 91.9 — 4 shows, typewriter effect
  App.jsx              # Shell — HUD, progress tracker, MISSION PASSED overlay
  index.css            # Vice City design system (CSS custom properties)
```

### The 4-Act Structure

| Act | Color | Timeline | Theme |
|-----|-------|----------|-------|
| Act I: The Cluster | Cyan | Dec 2020 – Mar 2022 | The crew forms in the pandemic |
| Act II: The Expansion | Yellow | Apr 2022 – Aug 2024 | Trips, moves, new members |
| Act III: The Wedding Prep | Pink | Sep 2024 – Jan 2025 | Royal & Rachna's wedding arc |
| Act IV: The Wave | Purple | Jan 2025 – Apr 2026 | Babies, weddings, new households |

---

## Deployment (Vercel)

```bash
vercel deploy --prod
```

No environment variables required for the static build. The app is fully client-side.

---

## Built with Claude

This project was planned, analyzed, and coded with [Claude Code](https://claude.ai/code) using distributed agent orchestration:

- **Analyze agent** — read and parsed the WhatsApp `_chat.txt` export across 9,500+ lines
- **Re-read agent** — verified 2022–2026 events missed in the first pass
- **Build agent** — generated all component code from data analysis

The WhatsApp data was analyzed in multiple passes to ensure accuracy — correct join dates, real quotes, actual event dates, and all 15 members represented with NPC roles.

---

*7 households · 34 missions · 5 years · 1 crew*

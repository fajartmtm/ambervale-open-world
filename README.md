# ☀️ Ambervale — The Sundial Valley

[![make.fun Bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Bounty Rank](https://make.fun/badge/best-open-world-game-20261224-0000/fajartmtm/ambervale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Bounty Reward](https://make.fun/badge/best-open-world-game-20261224-0000/fajartmtm/ambervale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Bounty page: [https://make.fun/bounty/best-open-world-game-20261224-0000](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original, warm-lit open-world exploration, crafting, and trading adventure built as a **100% self-contained single HTML file** (`index.html`) with zero external dependencies, zero third-party libraries, and zero copyrighted assets. Every visual sprite, atmospheric lighting layer, ambient soundscape, and acoustic music track is procedurally rendered and synthesized directly in the browser.

---

## 📸 Gameplay Screenshots

| Daylight in Windmill Hearth | Alchemist Crafting & Gear |
| :---: | :---: |
| ![Windmill Hearth Daylight](screenshots/01-windmill-hearth-daylight.png) | ![Alchemist Crafting & Gear](screenshots/02-saffron-terraces-crafting.png) |
| **Sundial Ruins at Golden Hour** | **Starlit Night, Lanterns & Sunshower Rain** |
| ![Sundial Ruins Sunset](screenshots/03-sundial-ruins-sunset.png) | ![Night Lanterns and Rain](screenshots/04-night-lanterns-sunshower.png) |

---

## ▶️ How to Play / Cara Menjalankan

**Option 1 — Direct Offline Launch (Simplest)**
1. Open the folder `ambervale-open-world`.
2. Double-click `index.html` to launch directly in any modern browser (Chrome, Edge, Firefox, Safari). Works 100% offline!

**Option 2 — Local Web Server**
```bash
cd ambervale-open-world
npx serve .
# or using Python:
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

---

## 🎮 Controls / Kontrol

| Input | Action |
| :--- | :--- |
| **W A S D** or **Arrow Keys** | Smooth 8-directional movement |
| **Shift** | Sprint (uses Stamina, kicks up trail dust) |
| **Mouse Left-Click / Hold** | Steer smoothly toward cursor or click directly on nearby NPCs/resources to interact |
| **Touch Controls** | On-screen virtual joystick + Interact (`E`) & Sprint (`⚡`) buttons (auto-shown on touchscreens, toggleable anytime via the `🕹️` button) |
| **E** or **Space** | Interact, gather herbs/ore/crystals, open chests, light braziers, talk to NPCs |
| **I** | Open Explorer Satchel (Inventory & consumables) |
| **C** | Open Alchemist Crafting & Permanent Gear Upgrades |
| **Q** | Open Quest Chronicle (6-chapter main storyline + errands) |
| **M** or **Click Minimap** | Open Full World Map & Wayshrine Fast Travel |
| **F** | Toggle warm handheld Lantern |
| **T** | Advance time by +2 hours (great for witnessing sunset, starry nights, or dawn) |
| **1** | Drink Herbal Tonic (full Stamina + speed boost) |
| **Esc** | Pause Menu (Save, cycle weather, toggle touch UI, reset save) |

---

## 🌍 A Living Open World (6 Interconnected Highland Regions)

1. **Windmill Hearth (Center)** — Cobblestone crossroads plaza featuring the spinning Grand Windmill, Sun Compass mosaic, Town Fountain, Alchemist Workbench, Mira's Bazaar, warm hearth campfire, and glowing cottages.
2. **Saffron Terraces (West)** — Swaying golden wheat and lavender terraced fields, wild honey orchards, grazing woolly sheep, and drifting petals.
3. **Whisperwood Grove (East)** — Layered emerald pines and amber maples, bioluminescent glowshrooms, wild berries, ancient trail braziers, roaming forest deer, and red foxes.
4. **Sundial Ruins (North-East)** — Weathered limestone colonnades, carved sundial courtyard, 3 Rune Obelisks, and ancient Relic Shards.
5. **Amber Quarry & Crystal Mesa (South-West)** — Terracotta cliff plateaus rich in Amber Ore veins, prismatic Sun Crystals, desert flora, and mountain goats.
6. **Observatory Ridge (North)** — High alpine stone terrace crowned by the **Grand Celestial Sundial Orrery** and mountain rabbits.

---

## ✨ Key Features / Fitur Utama

- **Living World Simulation**:
  - **8 Named NPCs** (*Elder Orin, Mira, Bram, Lyra, Pip, Scholar Vesper, Garrick, Stargazer Nora*) with day/night schedules, patrol routes, and context-aware dialogue, plus **6 wandering villagers** with ambient speech bubbles.
  - **6 Wildlife Species** (*Woolly Sheep, Forest Deer, Red Foxes, Mountain Rabbits, Mountain Goats, Songbirds*) with wander & flee steering, plus glowing night fireflies.
  - **Continuous 24-Hour Day-Night Cycle**: Dynamic sun-angle cast shadows, rose dawn, golden hour sunbeams, indigo twilight, glowing cottage windows, street lanterns, and offscreen night lighting cutouts.
  - **4 Dynamic Weather States**: Clear Sunny (golden sunbeams & pollen), Highland Breeze (drifting petals & wind sway), Warm Sunshower (diagonal rain & puddle ripples), and Golden Mist.
- **6-Chapter Chained Questline + Endless Errands**:
  1. *Sparks of Ambervale* — Gather Sunleaf & Pine Timber to kindle the Plaza Brazier.
  2. *The Tinker's Gear* — Mine Amber Ore & forge a Brass Cogwheel to repair the Grand Windmill.
  3. *Lanterns in the Whisperwood* — Forage Glowshrooms, craft Forest Lanterns, and illuminate both Whisperwood Trail Braziers.
  4. *Echoes of the Sundial Ruins* — Awaken all 3 Rune Obelisks & collect Relic Shards to decipher the Ancient Star Chart.
  5. *The Prismatic Lens* — Craft a Prismatic Lens from Sun Crystals OR purchase one from Mira's Bazaar.
  6. *Dawn of the Orrery* — Ascend Observatory Ridge to awaken the Grand Celestial Sundial Orrery and unlock the **Sunburst Cloak** + repeatable Valley Errands!
- **Deep Economy, Crafting, Upgrades & Exploration**:
  - **9 Resources**, **6 Craftable Goods/Potions**, and **4 Permanent Gear Upgrades** (*Swift Boots, Golden Lantern, Master Satchel, Wind Chime Compass*).
  - **Amber Coins (`🪙`) & Trading** at Mira's Bazaar (buy supplies/upgrades or sell crafted goods at high margin).
  - **10 Discoverable Landmarks** (including **6 Wayshrines** for one-click Fast Travel) and **8 Hidden Treasure Chests**.
  - **Auto-Save & Manual Save (`localStorage`)** persisting position, inventory, coins, upgrades, quest chain, lit braziers/obelisks, chests, landmarks, time, and weather.
- **Procedural Web Audio Soundtrack & SFX**:
  - Original synthesized pentatonic acoustic background music that adapts to daytime, night, and rain, paired with ambient birdsong/crickets/rain and crisp tactile sound effects.

---

## 🇮🇩 Ringkasan Singkat (Bahasa Indonesia)

**Ambervale — The Sundial Valley** adalah game open-world 2.5D mandiri dalam satu file HTML (`index.html`) bertema lembah dataran tinggi kincir angin, teras safron, hutan pinus bercahaya, reruntuhan jam matahari kuno, dan ngarai kristal.
- **Cara Main**: Buka `index.html` langsung di browser (tanpa internet), klik **Begin Adventure**, gerakkan karakter dengan **WASD / Panah / Mouse / Sentuh**, tekan **E** untuk berinteraksi/mengumpulkan bahan, **C** untuk crafting, **I** untuk inventaris, **Q** untuk daftar quest berantai (6 bab utama), **M** untuk peta & fast travel, serta **F** untuk lentera malam.
- **Progres tersimpan otomatis** di browser (`localStorage`) dan bisa disimpan manual lewat tombol 💾 di HUD.

---

## 📁 Project Structure

```text
ambervale-open-world/
├── index.html                           # Standalone zero-dependency open-world game
├── README.md                            # Documentation & controls guide
├── .makefun/
│   └── owner.json                       # Bounty owner wallet metadata
├── transcripts.tar.gz                   # Redacted make.fun session transcript bundle
└── screenshots/
    ├── 01-windmill-hearth-daylight.png
    ├── 02-saffron-terraces-crafting.png
    ├── 03-sundial-ruins-sunset.png
    └── 04-night-lanterns-sunshower.png
```

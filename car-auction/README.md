<div align="center">

# 🏎️ CAR AUCTIONS 3D

### *Walk. Buy. Carry. Place. Collect. Auction.*

**An original on-foot 3D car dealership & auction browser game**, inspired by the
Free Fire Craftland **CAR AUCTIONS** gameplay style. Walk around, buy cars from the
dealership, carry the miniature in your hands, place them on your showroom pads,
collect cash and run live auctions. 🏆

![Version](https://img.shields.io/badge/version-3.0.0-gold) ![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Mobile-blue) ![Mode](https://img.shields.io/badge/mode-On--Foot%20Tycoon%20%2B%20Auction-purple) ![Engine](https://img.shields.io/badge/engine-Three.js-orange) ![Offline](https://img.shields.io/badge/mode-Offline%20%2F%20Local-brightgreen)

[🎮 Play](index.html) • [🚗 Cars](#-cars) • [🎮 Controls](#-controls) • [🔨 Auction](#-live-auction)

</div>

---

## 📖 About

Ye game Free Fire Craftland ke **CAR AUCTIONS** map ke gameplay se inspire hai
(public reference: map code `M53F78`), lekin yeh **original browser game** hai —
koi bhi Free Fire assets, code ya copyrighted content copy nahi kiya gaya hai.

Apna avatar chalao, dealership store se car kharido, uski **miniature (0.22x)** apne
haath me pakdo, glowing parking pad par place karo, aur full-size car se income
shuru karo! 💰

> 🌍 Ek hi self-contained HTML file. Three.js andar bundled hai — **no internet, no install.
> File double-click karo aur khelo.**

## ✨ Features

| | Feature |
|---|---|
| 🧍 | **On-Foot 3D Avatar** — WASD/arrows, mouse-drag camera, mobile joystick + RUN/action buttons |
| 🏪 | **Dealership Store** — 15 cars, limited stock, 60-second restock timer |
| ✋ | **Hand-Carry Miniature** — bought car scale 0.22 ban kar haath me aati hai |
| 📍 | **Pad Placement** — glowing place indicators, walk-up + pop-in animation + particle burst |
| 💰 | **Cash Pads** — green pad par step karke pending income collect karo |
| 🚗 | **15 Detailed Cars** — 7 aerodynamic silhouettes, beveled extrude bodies, glass cabins, torus tires, rims, brake calipers, spoilers, V12 engine bays |
| ✨ | **Mutations** — Silver 1.5x, Golden 2.5x, Diamond 5x with glow |
| ⬆️ | **Upgrades Lv 1–100** — neon at 25, wing at 50, crown + exhaust flames at 100 |
| 🏢 | **Base Upgrades** — 12 pads, 2nd-floor mezzanine, Auto-Collector Drone, Rebirth |
| 🔨 | **Live Auction** — 20-second stage auction with AI bot bidding + room chat |
| 💾 | **localStorage Save** — progress automatically save hota hai |

## 🚗 Cars

| Tier | Cars |
|------|------|
| Common | Nano-Z, Alto-800X, Swift-GT |
| Rare | Miata-MX, BRZ-Drift, Mustang-V8 |
| Epic | NSX-Hybrid, Audi-R8X, GTR-Godzilla |
| Legendary | Ferrari-488, Lambo-Huracan, Bugatti-Chiron |
| Transcendent | Pagani-Huayra, Koenig-Jesko, McLaren-P1 |

## 🎮 Controls

| Action | Desktop | Mobile |
|--------|---------|--------|
| Move | `WASD` / Arrows | Virtual joystick |
| Run | `Shift` | RUN button |
| Camera | Mouse drag + wheel zoom | Drag screen |
| Interact / Place / Collect | `E` | Action button |
| Chat | Chat button | Chat button |

**Quick start:** Enter game → 🏪 Store se car kharido → glowing pad par walk karke
**Place [E]** dabein → 💰 green cash pad par step karke income collect karein.

## 🔨 Live Auction

Garage/car menu se kisi bhi car ko **Send to Auction** karein. Car central rotating
stage par aayegi, 20 seconds tak AI bots bid karenge, aur highest bid aapke account
me aayegi. Auction ke dauran room chat bhi use kar sakte hain.

## 🌐 Offline / Online Note

Ye build **Offline/Local mode** me chalti hai. File ke top me `firebaseConfig` object
diya gaya hai; online rooms ke liye Firebase Realtime Database keys + backend setup
chahiye. Is version me online multiplayer enable nahi kiya gaya hai.

---

<div align="center">

**Original game — not affiliated with Free Fire / Garena / Priyanshu**

Made with 🏎️ for car auction fans

</div>

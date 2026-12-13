<div align="center">

# ⚔️ RAM YUDH

### *Ek Maidan. Do Yodha. Dus Shir Ka Ravan.*

**1v1 Divine Fighting Game** — 8 Ramayana yodha, SHAKTI meter, Brahmastra,
Nagpasha, Maha Slam — ek dam filmi, ek dum dhaasu.

![Version](https://img.shields.io/badge/version-1.0.0-gold) ![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-green) ![Mode](https://img.shields.io/badge/mode-1v1%20Best%20of%203-blue) ![Engine](https://img.shields.io/badge/engine-Expo%20%2B%20React%20Native%20Skia-orange) ![License](https://img.shields.io/badge/license-MIT-purple)

[📥 Download APK](apk/) • [⚔️ Roster](#%EF%B8%8F-8-yodha-roster) • [🎮 Controls](#-controls) • [🛠️ Build from Source](#%EF%B8%8F-build-from-source)

</div>

---

## 📖 About

Sansad Showdown jaisa fighting formula, par Ramayana ke rang mein:
**APNA YODHA chuno, VIRUDDHA chuno — aur Lanka ke maidan mein takkar do.**

Har yodha ka apna hathiyar, apni chal, aur apna divya astra. Shakti meter
bharo (maar-khayi se), aur jab poori ho — **SUPER** chalao: Rama ka
Brahmastra, Hanuman ka Maha Slam, Meghnad ka Nag-varsha...

Best of 3 rounds. 99 second timer. Block karo, jump maro, jhuk ke bacho.
Maharathi difficulty pe AI taangon ke neeche zameen kheench dega.

## ⚔️ 8 Yodha Roster

| # | Yodha | Hathiyar | Special (50 SHAKTI) | ⚡ Super (100 SHAKTI) |
|---|-------|----------|---------------------|----------------------|
| 1 | **RAM** 🏹 | Kodanda Dhanush | Agneyastra — aag ka teer | **BRAHMASTRA** — unblockable golden orb |
| 2 | **LAKSHMAN** 🎯 | Dhanush (fastest) | Shakti Astra | **Trishul Volley** — 3 zalgiri teer |
| 3 | **HANUMAN** 🔨 | Maha Gada | Gada Slam + shockwave | **MAHA SLAM** — screen-splitting AoE |
| 4 | **SUGRIV** 🦧 | Gada + boulders | 3-boulder barrage | **Vanar Charge** — earthquake AoE |
| 5 | **VIBHISHAN** 🔱 | Divya Trishul | Divine Trident | **Heal +30 & Nova Blast** (support king) |
| 6 | **MEGHNAD** 🐍 | Talwar + Nagpasha | **Teleport Strike** | **Nag-varsha** — 5 vishaili saanp |
| 7 | **RAVAN** 👹 | Talwar, 10 shir | Fireball | **Agni-varsha** + enrage at 50% HP |
| 8 | **KUMBHKARN** 🗿 | Giant Danda (1.45× bada) | Ground Stomp | **Maharoudra** — 32 dmg ka bhumkamp |

**Koi bhi kisi se lad sakta hai.** Ram vs Kumbhkarn? Hanuman vs Meghnad?
Ho sakta hai. 😈

## ✨ Features

- 🥊 **Best-of-3 rounds** — 99s timer, timeout pe zyada HP jeeta
- ⚡ **SHAKTI meter** — maaro ya khao, meter bharo; 100 pe SUPER ready
- 🛡️ **Block** — 78% damage kam (Brahmastra ko block nahi hota!)
- 🤖 **3 AI levels** — YODHA / VEER / MAHARATHI (Maharathi pe Ravan teleport + phase-2 rage)
- 🔥 **Juice** — particles, screen shake, slow-mo KOs, damage numbers, haptics
- 🌆 **Lanka maidan** — burning sun, golden towers, floating embers (parallax, sab vector art)
- 📱 **60 FPS target** — Skia canvas rendering, low-end friendly

## 🎮 Controls

| Input | Action |
|---|---|
| Left side **drag ◄ ►** | Chalna |
| Left **flick up** | Jump |
| Left **hold down** | Block |
| Right **⚔ button** | Attack (teer / gada / talwar...) |
| Right **🔥 button** | SHAKTI — 50+ pe Special, **100 pe SUPER** |
| Top-right **II** | Pause / Menu |

> 📱 Landscape mode required (auto-lock).

## 🛠️ Build from Source

Poora source isi folder mein hai (Expo + React Native + Skia).

```bash
cd ram-yudh
npm install
npx expo start              # Expo Go pe live test
npx eas build -p android --profile preview   # APK (Expo account chahiye)
```

**CI se APK:** repo mein `.github/workflows/ram-yudh-apk.yml` hai — push
hote hi GitHub Actions khud APK build karke `ram-yudh/apk/` mein daal dega
(Actions → RAM YUDH APK → artifact bhi download kar sakte ho).

## 🗺️ Roadmap

- [ ] v1.1 — Story mode: Lanka yatra (har boss harao → agla unlock)
- [ ] v1.2 — Local 2-player (ek hi phone, split controls)
- [ ] v1.3 — Online duels (Room code, fightkaro style)
- [ ] v1.4 — Sound + divine BGM, unlockable skins (Kalyug Ram 😎)

---

<div align="center">

*धर्मो रक्षति रक्षितः — Jai Shri Ram!* 🚩

**Part of [Nitin's Games Hub](../README.md)**

</div>

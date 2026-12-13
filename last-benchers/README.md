# LAST BENCHERS 🎓📖

**3D Exam Hall Heist Game** — Cheat. Whisper. Survive.

Ek creepy exam hall, ek Invigilator jiske paas super-hearing aur laser nazar hai,
aur tu — jo farre (cheat slips) pass karna chahta hai bina pakde gaye.

**Three.js** (real WebGL 3D) pe bana hua — low-end friendly, fully offline.

## 🎮 Gameplay

- **♾️ ENDLESS MODE:** period clear karo = agla period shuru — teacher tez, time kam, zyada farre. Kabhi khatam nahi hota. High score banao!
- **🎁 Power-ups:** 👓 Chashma (teacher ki nazar kamzor), ⚡ Energy drink (likhne speed x2), 🧢 Chuppi cap (shor nahi sunegi)
- **🎲 Random events har period:** STRICT PRINCIPAL (teacher 30% fast), SURPRISE TEST (extra farra), FREE PERIOD (easy)
- 3+ **farre (cheat slips)** dhoondo aur sahabatchi ke bench pe pass karo
- Apni seat pe baithe **answer sheet bharo** (100%)
- Teacher ke **vision cone** (floor pe dikhta hai) me mat ruko — 2 warnings = **RUSTICATED**
- Farra haath me ho aur teacher dekh le = **instant caught**
- **Noise meter** — daudne se shor hota hai, teacher investigate karti hai
- 🎤 **Mic mode** — asli shor (chillana) game me sunai dega teacher ko! Whisper karna seekho
- 📄 Paper phenk ke teacher ka dhyan bhatkao
- 3 minute ka exam — bell bajne se pehle sab complete karo

## ▶️ Browser me turant khelo

`www/index.html` kisi browser me kholo (Chrome recommended). Bas.

Ya local server se:

```bash
cd www
python3 -m http.server 8080
# phir http://localhost:8080 kholo
```

## 📱 Android APK banana (real installable game)

**Requirements:** [Node.js](https://nodejs.org) + [Android Studio](https://developer.android.com/studio)

```bash
npm install
npx cap add android
npx cap open android
```

Android Studio khulne ke baad:
**Build > Build Bundle(s)/APK(s) > Build APK(s)**

APK yahan milega: `android/app/build/outputs/apk/debug/app-debug.apk`

Is APK ko phone me install karo — done, **real game** 🎮

> Mic permission ke liye Android Studio me `android/app/src/main/AndroidManifest.xml` me ye line add karo
> (optional hai — bina mic bhi game fully chalega):
> ```xml
> <uses-permission android:name="android.permission.RECORD_AUDIO" />
> ```

## 🕹️ Controls

| Action | Phone | PC |
|---|---|---|
| Chalna | Left side joystick | WASD / Arrows |
| Camera | Right side drag | Mouse drag |
| Action (Grab/Give/Write) | Golden button | E |
| Paper throw | Paper button | T |

## 🗺️ Roadmap

- **v2 — Multiplayer:** 10 players + 1 real Invigilator (Colyseus/WebSocket server + proximity voice chat via WebAudio/WebRTC). Game code already modular hai — network layer plug karna baaki hai.
- More maps: college lab, board exam center
- Power-ups: chashma ( Teacher ko dhundhla karo), proxy attendance

---
Made with ❤️ for every backbencher out there.

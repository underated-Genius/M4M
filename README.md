# M4M – Men4Men v2.0
**A global sanctuary for men's sexual health and vitality.**

---

## 🔧 Why Version 2.0? (The Termux Fix)

**Root cause of the SWC error:**
Next.js 14.x had no prebuilt SWC compiler binary for Android ARM64 (Termux).
This caused: `Failed to download swc package @next/swc-android-arm64 — 404`

**Fix:** Upgraded to **Next.js 15.2.4** which includes native ARM64 Android support.
Also updated to **React 19** and fixed all **async params** (Next.js 15 requirement).

---

## 📱 Running on Termux (Android)

```bash
# 1. Install Node.js 22+
pkg update && pkg upgrade -y
pkg install nodejs -y
node --version   # should be 22+

# 2. Extract and install
unzip m4m-lite-v2.zip
cd m4m-lite
npm install      # ~2-4 minutes

# 3. Start
npm run dev
# Open http://localhost:3000 in Chrome

# Production mode (faster after first build):
npm run build && npm start
```

**Keep running while using other apps:**
```bash
pkg install tmux -y
tmux new -s m4m
npm run dev
# Press Ctrl+B then D to detach
# Re-attach: tmux attach -t m4m
```

---

## 🚀 Deploy to Vercel (Free)

```bash
npm i -g vercel
vercel login
vercel --prod
# Or: push to GitHub → import at vercel.com
```

---

## 📊 Content

| Pillar | Practices |
|--------|-----------|
| 🌍 African Wisdom | 15 practices |
| 🏯 Eastern Traditions | 10 practices |
| 🔬 Modern Science | 10 protocols |
| 🥗 Power Nutrition | 20 foods |
| 🩺 Wellness Tools | 3 interactive tools |

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Sanctuary Dashboard |
| `/wisdom/african` | 15 African practices |
| `/wisdom/eastern` | 10 Eastern traditions |
| `/wisdom/modern` | 10 modern science protocols |
| `/wisdom/[pillar]/[slug]` | Practice detail |
| `/nutrition` | 20 power foods (filterable) |
| `/nutrition/[slug]` | Food detail |
| `/guide/symptom-checker` | IIEF-5 Wellness Check |
| `/guide/red-flags` | ED health connections |
| `/guide/breathwork` | Interactive Breath Pacer |

---

## ⚕ Medical Disclaimer
Educational content only. Not a substitute for professional medical advice. Always consult a qualified healthcare provider.

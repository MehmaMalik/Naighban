# Nigheban (نگہبان) — Civic Neighborhood Safety App

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20Web-004D40?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Built%20With-React%20%2B%20Capacitor-00796B?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Country-🇵🇰%20Pakistan-004D40?style=for-the-badge" />
</p>

**Nigheban (نگہبان)** is a mobile-first neighborhood safety reporting system for Pakistan. Built with React + Vite and wrapped into a native Android APK using Capacitor.

---

## ✨ Features

- **🚨 Report Khatra (رپورٹ خطرہ)** — Submit neighborhood hazard reports with street name, category & description
- **🧠 AI Reasoning Engine** — Automatically evaluates severity (Low / Medium / High), confidence score & decision reason
  - Cluster-based confirmation: 3+ reports on same street in 60 minutes = Confirmed
  - High-risk keyword detection: gas, live wire, flooding, fire → instant High Severity
- **📱 Mobilink Credits System** — Earn +10 Mobilink airtime credits per verified report
- **🚔 Authority Dashboard (Taqreer)** — Emergency alert tickets sorted by severity with resolve actions
- **📋 Ticket Details Screen** — Location map preview, reporter details, AI analysis, dispatch & resolve controls
- **📞 Emergency Hotlines** — Quick call simulation for Fire Brigade (16), Police (15), Rescue 1122, Ambulance (115)
- **🔐 Login / OTP Verification** — Pakistan 🇵🇰 +92 mobile login with demo code `1234`
- **🍔 Global Menu & Back Navigation** — Available on every screen

---

## 📱 Screenshots

| Login | Home | Submit Report | Authority Dashboard |
|-------|------|--------------|-------------------|
| OTP with demo code 1234 | Report Khatra button + Nearby Alerts | Emergency contacts + form | Taqreer tickets sorted by severity |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| Styling | TailwindCSS v3 |
| Icons | Lucide React |
| State | In-memory reactive store (Capacitor-safe, no localStorage) |
| Native | Capacitor 7 (Android) |
| Animations | CSS keyframes + Tailwind utilities |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Android Studio (for APK build)

### Run Locally (Web)
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Build Production Web Bundle
```bash
npm run build
```

### Build Android APK
```bash
# Sync web assets into native Android project
npx cap sync android

# Open in Android Studio
npx cap open android
# Then: Build → Build Bundle/APK → Build APK
```

---

## 📲 Test on Your Phone (Wi-Fi)

1. Connect your phone to the same Wi-Fi as your PC
2. Run `npm run dev`
3. Open `http://<your-local-ip>:3000` on your phone's browser
4. Tap **Add to Home Screen** for a native app feel

---

## 🔐 Demo Login

| Field | Value |
|-------|-------|
| Mobile | `+92 300 8765432` (pre-filled) |
| OTP Code | **`1234`** (any 4 digits work) |
| Fast Login | Tap **⚡ Fast Auto Login** button |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── LoginVerificationScreen.tsx  # OTP login with Pakistan +92
│   ├── HomeScreen.tsx               # Home with Report Khatra & Nearby Alerts
│   ├── SubmitReportScreen.tsx       # Report form + Emergency hotlines
│   ├── TicketDetailsScreen.tsx      # Taqreer detail with map & actions
│   ├── AuthorityDashboardScreen.tsx # Tickets sorted by severity
│   ├── ResidentScreen.tsx           # Full reports feed
│   ├── HeaderWithMenu.tsx           # Global header with Menu drawer & Back
│   ├── BottomNav.tsx                # 4-tab bottom navigation
│   ├── SettingsScreen.tsx           # Profile & settings
│   └── MobileContainer.tsx          # Mobile device frame wrapper
├── services/
│   ├── store.ts                     # In-memory reactive state store
│   └── aiReasoningEngine.ts         # Hazard evaluation logic
├── types.ts                         # TypeScript type definitions
├── App.tsx                          # Root component & navigation router
└── main.tsx                         # Entry point
```

---

## 📜 License

MIT — Free to use, extend, and adapt for civic safety purposes in Pakistan.

---

<p align="center">Made with ❤️ for Pakistan's neighborhood safety | نگہبان</p>

# LagnaLekhan.in — શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી

A mobile-first, config-driven **pure Gujarati** wedding invitation platform built with **Next.js 15 (App Router)**, **TypeScript (strict)**, **Tailwind CSS v4**, and **Framer Motion**.

## Key Features
- **Mobile-Only Phone Frame (`MobileFrame`)**: Centered `max-width: 430px`, `100dvh`, silky `requestAnimationFrame` wheel & native touch scrolling on desktop flanked by theme-matched vector motifs; edge-to-edge full-screen on phones (`< 480px`).
- **7 Completely Distinct Gujarati Themes & 7 Sample Weddings**:
  1. `kumkum-royal` — **કંકુ શાહી** (`/rahul-weds-priya`, Ahmedabad)
  2. `haldi-mehndi` — **હળદર-મહેંદી** (`/kirtan-weds-diya`, Surat)
  3. `patola-magenta` — **પાટણ પટોળા** (`/yash-weds-heli`, Patan)
  4. `peacock-morpankh` — **મોરપિચ્છ** (`/aayush-weds-nisha`, Vadodara)
  5. `bandhani-saffron` — **કચ્છી બાંધણી** (`/devansh-weds-kruti`, Bhuj / Kutch)
  6. `mogra-chandan` — **મોગરા-ચંદન** (`/parth-weds-dhara`, Rajkot)
  7. `navratri-neela` — **રાજવાડી નીલમ** (`/harshal-weds-mansi`, Bhavnagar)
- **Sacred Charan Sparsh Opening Ritual**: Shri Ganesh + Shri Krishna (Morpankh & Bansuri) Charan Paduka touch triggers theme-matched divine Roshni glow & Pushpavarsha before parting the theme's unique gates.
- **Personalised Guest Invites (`?guest=કેતનભાઈ શાહ`)**: Displays a personalized family greeting on the Gate, Hero, and Blessings card, and pre-fills RSVP.
- **Hospitality, Live Stream, Motion Reel & Elders `અ+` Font Scale**: Outstation stay/transport details, YouTube Live Hastmelap card, interactive Save-the-Date motion reel, 3 custom Indian audio tracks (`/public/audio/`), and one-tap larger text toggle (`અ+`) for elders.
- **Live Invitation Builder (`/create`) & Host RSVP Dashboard (`/admin`)**: Real-time couple preview builder + PIN-protected host dashboard (`ADMIN_PIN`, defaults to `1234`) with event-wise headcount bars, guest link generator, and Excel-ready UTF-8 BOM CSV export.

## Local Development

```bash
npm install
npm run dev
```

Open:
- `http://localhost:3000` — Landing showcase, 7 themes, pricing & FAQ
- `http://localhost:3000/rahul-weds-priya?guest=રમેશભાઈ%20પટેલ` — Personalized invitation demo
- `http://localhost:3000/create` — Live custom invitation builder
- `http://localhost:3000/admin` — Host RSVP dashboard (Demo PIN: `1234`)

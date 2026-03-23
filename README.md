# randØm · The Kinetic Ether

<div align="center">

![rand0m banner](https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format&fit=crop)

**The ultimate randomization toolkit — for everyone.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-cc97ff?style=for-the-badge&logo=vercel)](https://rand0m.vercel.app)
[![GitHub Stars](https://img.shields.io/github/stars/Gxnza48/Rand0m?style=for-the-badge&color=699cff)](https://github.com/Gxnza48/Rand0m/stargazers)
[![MIT License](https://img.shields.io/badge/License-MIT-white?style=for-the-badge)](LICENSE)
[![Built with React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

</div>

---

## ✨ What is rand0m?

**rand0m** is a clean, modern, animated web app that helps users randomize anything instantly. It's the ultimate randomization toolkit for casual users, students, creators, event organizers, streamers, and small communities — packed into one polished platform.

> *"A mix of utility + entertainment. Every number, name, or decision — randomized with precision."*

---

## 🚀 Features

### 🎲 Mini-Apps (15+ Tools)
| Category | Apps |
|---|---|
| **Selection & Picking** | Random Number Generator, Name Picker, Coin Flip, Dice Roller, Giveaway Picker |
| **Games & Chance** | Wheel Spinner, Rock Paper Scissors |
| **Organization** | Tournament Bracket Generator, Team Generator |
| **Creative & Utility** | List Shuffler, Decision Maker |

### 🌐 Platform Pages
- **Landing** — Animated hero, AI prompt tool, feature showcase
- **Dashboard** — Full mini-app collection with categories
- **Developers** — API docs, code snippets (React/Vue/Svelte), SDK info with Devicons
- **Pricing** — Free/Pro tiers with monthly/annual toggle
- **Documentation** — Full API reference with sidebar navigation
- **Changelog** — Version timeline with subscribe form
- **Community** — Discord, GitHub, developer showcase
- **Status** — Live system health with animated uptime bars

### 🤖 AI Integration
- Powered by **Google Gemini 2.5 Flash**
- Direct command execution (`Pick a number 1–100`) or creative randomization ideas
- Cyberpunk-styled response formatting

### 🎨 Design System
- Dark premium aesthetic: deep charcoal + neon accent gradients
- **Glassmorphism** panels and cards
- **Framer Motion** scroll animations & page transitions
- **Lenis** smooth scrolling throughout
- Fully responsive — mobile-first with hamburger menu

---

## 🛠️ Tech Stack

<div align="center">

![React](https://img.shields.io/badge/React%2018-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-Scroll-black?style=flat-square)
![Google Gemini](https://img.shields.io/badge/Gemini%20API-4285F4?style=flat-square&logo=google&logoColor=white)

</div>

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion + Lenis |
| Routing | React Router v6 |
| AI | Google Generative AI (`@google/generative-ai`) |
| Icons | Material Symbols + Devicons |
| Deployment | Vercel |

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Gxnza48/Rand0m.git
cd Rand0m

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       ├── Layout.tsx        # Main app shell (navbar + footer)
│       ├── DocsLayout.tsx    # Docs pages wrapper (Lenis + animations)
│       ├── DocsNavbar.tsx    # Docs navigation bar
│       └── DocsFooter.tsx    # Docs footer
├── pages/
│   ├── Landing.tsx           # Hero + AI prompt + features
│   ├── Dashboard.tsx         # Mini-app collection
│   ├── Developers.tsx        # API & SDK docs
│   ├── Pricing.tsx           # Pricing tiers
│   ├── Docs.tsx              # Documentation portal
│   ├── Changelog.tsx         # Version history
│   ├── Community.tsx         # Community hub
│   ├── Status.tsx            # System status
│   └── apps/                 # All mini-apps
│       ├── Selection/        # RNG, Coin Flip, Dice, Name Picker...
│       ├── Games/            # Wheel Spinner, Rock Paper Scissors
│       └── Organization/     # Bracket, Team Generator
├── App.tsx                   # Route configuration
├── main.tsx                  # Entry point
└── index.css                 # Global styles + design tokens
```

---

## 🌍 Deployment

This project is deployed on **Vercel** with automatic SPA routing configured via `vercel.json`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Gxnza48/Rand0m)

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for new tools, improvements, or bug fixes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-tool`)
3. Commit your changes (`git commit -m 'feat: add amazing tool'`)
4. Push to the branch (`git push origin feat/amazing-tool`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Made with ❤️ by [Gxnza48](https://github.com/Gxnza48)**

*The Kinetic Ether — Mathematical Precision.*

</div>

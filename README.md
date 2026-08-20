# HackArena — Production Cybersecurity Practice & WebSecLab Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> LeetCode and CTF-style ethical hacking practice platform with integrated interactive WebSecLab modules, Socratic AI Cyber Mentor guidance, and deterministic gamified progression.

---

## 📌 Executive Overview

### The Problem
Traditional cybersecurity training is often split between static multiple-choice quizzes (which fail to teach hands-on vulnerability mechanics) and heavy virtual machines (which require expensive cloud infrastructure and slow setup times).

### The HackArena Solution
**HackArena** bridges this gap by providing:
1. **Competitive Challenges**: LeetCode/CTF-style challenges with deterministic server-side flag verification, instant execution feedback, and progressive hints.
2. **Interactive WebSecLab Modules**: Guided, simulated HTTP request/response workbenches allowing operatives to manipulate headers, payloads, and status codes in controlled environments.
3. **AI Cyber Mentor**: Socratic educational mentor powered by server-side Generative AI (with high-fidelity deterministic offline fallback) that guides problem solving without leaking flags or raw exploit payloads.
4. **Smart Learning Engine**: Telemetry-driven pedagogical engine that analyzes user solves, retries, and category accuracy to recommend targeted 3-step mastery sequences (`Lab` → `Easy Challenge` → `Progression Challenge`).

---

## 🎯 Platform Modules

### 1. Challenge Engine (`/challenges`)
- **Categories**: Web Security (XSS, SQLi, SSRF), Authentication & JWT, API & BOLA/IDOR, Cryptography & Oracles, Linux Security, and CTF/Binary Exploitation.
- **Difficulty Tiers**: Easy, Medium, Hard with clear XP rewards and estimated solve times.
- **Server Validation**: Flags, regexes, and verification scripts are executed strictly on the server (`POST /api/challenges/submit`).

### 2. WebSecLab Sandbox (`/labs`)
- **Visual Identity**: Burnt Orange professional security research sub-identity.
- **Simulated HTTP Workbench**: Manipulate HTTP Methods (`GET`, `POST`, `PUT`, `DELETE`), endpoint paths, query parameters, authorization headers, and request bodies.
- **Vulnerability Reflection**: Inspect status codes (`HTTP 200`, `HTTP 401`, `HTTP 403`, `HTTP 500`), evidence reflections, and step completion tokens.

### 3. AI Cyber Mentor (`POST /api/mentor`)
- **6 Capabilities**: Progressive Hints (Levels 1–3), Concept Explanations, Lab Guidance, Remediation Advice, Post-Solve Debriefs, and Next Topic Recommendations.
- **Socratic Education**: Never awards XP, never evaluates flags, and never executes commands.

### 4. Gamification & Leaderboard (`/profile`, `/leaderboard`, `/dashboard`)
- **Ranks**: Script Novice → Byte Explorer → Vulnerability Hunter → Security Specialist → Exploit Analyst → Cyber Sentinel → HackArena Grandmaster.
- **Streaks & Badges**: Tracks daily solve streaks and unlocks badges (Web Hunter, Crypto Cracker, First Blood, Lab Explorer).

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server Components & Route Handlers)
- **Language**: [TypeScript 5.7](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [TailwindCSS 3 font-mono](https://tailwindcss.com/) & Vanilla CSS Design System
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Telemetry**: Deterministic `ProgressEngine` with local state persistence
- **Validation**: [Zod 3.24](https://zod.dev/) Schema Guards & Custom Rate Limiting

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js `v18+` or `v20+`
- npm `v9+` or yarn / pnpm

### Quickstart

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/hackarena.git
   cd hackarena
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables (Optional)**:
   Create a `.env.local` file in the root directory:
   ```env
   # Optional Generative AI Provider Key (Gemini API)
   GEMINI_API_KEY=your_gemini_api_key_here
   AI_MENTOR_MODEL=gemini-1.5-flash
   ```
   *(Note: If no API key is provided, HackArena automatically uses its built-in deterministic Socratic Fallback Engine).*

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open **`http://localhost:3000`** in your browser.

---

## 🧪 Testing & Quality Commands

```bash
# Run ESLint Static Analysis
npm run lint

# Build Production Bundle & Verify Static Routes
npm run build

# Start Production Server
npm run start
```

---

## 🛡️ Security Model & Ethical Use Policy

### Security Rules
- **Server-Side Authority**: Expected flags and validation logic are NEVER shipped to client JavaScript bundles.
- **Zod Schema Protection**: All API endpoints enforce strict input validation and rate-limiting.
- **Secrets Protection**: `.env` and `.env*.local` are explicitly ignored in `.gitignore`.

### Ethical Use Policy
HackArena is strictly designed for **educational and defensive security research**. 
- All lab targets are isolated, fictional simulated environments.
- The platform does NOT perform arbitrary scanning or attack real-world infrastructure.
- Arbitrary command execution is disabled.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

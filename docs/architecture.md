# HackArena Architecture Specification

## Overview

HackArena is built on a clean, modular Next.js 14 App Router architecture designed for high responsiveness, deterministic progress tracking, and zero client-side secret exposure.

```
src/
├── app/                      # Next.js App Router Pages & API Routes
│   ├── api/                  # Server-side Route Handlers (POST /api/challenges/submit, etc.)
│   ├── challenges/           # Challenge Catalogue & Workspace ([id])
│   ├── dashboard/            # Operative Performance Overview & Smart Recommendations
│   ├── labs/                 # WebSecLab Catalogue & Sandbox Workspace ([id])
│   ├── leaderboard/          # Global Operative Rank Leaderboard
│   ├── learn/                # Structured Learning Roadmap & Category Directories
│   └── profile/              # User Telemetry, Solved Items, Badges & Mastery Stats
├── components/               # React UI Components
│   ├── challenges/           # Challenge Workspace & List components
│   ├── labs/                 # WebSecLab Sandbox & HTTP Workbench components
│   ├── layout/               # Shell, Navbar, Footer components
│   ├── leaderboard/          # Leaderboard table components
│   ├── learning/             # Smart Recommendations & AI Mentor Chat Drawer
│   └── profile/              # Profile Stats & Badge displays
├── data/                     # In-Memory Database Repositories
│   ├── badges.ts             # Badge Definitions
│   ├── challenges.ts         # Server Challenge Database (Flags, Validators)
│   ├── labs.ts               # WebSecLab Scenarios & Step Definitions
│   └── roadmap.ts            # Stage Definitions
├── lib/                      # Core Engines & Logic
│   ├── ai/                   # AI Mentor Engine, Gemini Provider, Output Validator
│   ├── challenges/           # Challenge Engine & Flag Validator
│   ├── gamification/         # Gamification Engine & Leaderboard Calculator
│   ├── labs/                 # WebSecLab Engine & HTTP Step Validator
│   ├── learning/             # Smart Learning Engine (Weak Area Detection)
│   ├── progress/             # Progress Engine & Solve Recorder
│   └── security/             # Zod Guards, Rate Limiter, IP Utils
└── types/                    # Core TypeScript Data Interfaces
```

## Data Flow Pipeline

1. **User Action**: Operative submits a flag or interacts with the HTTP workbench.
2. **Client Component**: Invokes standard `fetch('/api/...')` with JSON payload.
3. **API Route Handler**:
   - Checks client rate limit (`RateLimiter`).
   - Validates payload against Zod schema (`AIMentorRequestSchema`, etc.).
4. **Server Engine**:
   - Performs exact or regex pattern flag verification.
   - On success, invokes `ProgressEngine.recordSolve()` to calculate XP and update user state.
5. **JSON Response**: Returns structured API result with `success: true`, message, XP earned, and next step recommendations.
6. **UI State Reaction**: Component renders green/lime `CORRECT` or red `INCORRECT` status cards.

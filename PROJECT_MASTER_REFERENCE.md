# HackArena — Master Project Reference Document

> **Notice for AI Assistants**: This document serves as the authoritative, complete technical reference for the current **HackArena** repository. All paths, identifiers, types, routes, and security mechanisms documented here reflect the exact codebase state.

---

## 1. PROJECT IDENTITY

- **Project Name**: HackArena
- **Project Type**: Full-Stack Next.js 14 Web Application (Cybersecurity Practice & Interactive WebSecLab Platform)
- **Abstract (One-Paragraph)**: HackArena is a LeetCode and CTF-style ethical hacking practice platform featuring interactive WebSecLab sandboxes, real-time server-side flag verification, Socratic AI Cyber Mentor guidance, and telemetry-driven Smart Learning recommendations built on Next.js 14, TypeScript, TailwindCSS, and Supabase.
- **Main Purpose**: Provide hands-on cybersecurity education, vulnerability analysis, and CTF skill building through controlled, simulated environments without requiring heavy virtual machine infrastructure.
- **Target Users**: Ethical hackers, cybersecurity students, software engineers, security researchers, and CTF competitors.

---

## 2. COMPLETE TECHNOLOGY STACK

| Technology / Library | Version | Project Usage | File Locations |
| :--- | :--- | :--- | :--- |
| **Next.js** | `^14.2.24` | React App Router framework, RSC, API route handlers | `src/app/` |
| **React** & **React-DOM** | `^18.3.1` | UI rendering, client hooks, component tree | `src/components/`, `src/app/` |
| **TypeScript** | `^5.7.3` | Strict static typing and interface definitions | `src/types/`, `tsconfig.json` |
| **TailwindCSS** | `^3.4.17` | Utility-first design system and color tokens | `tailwind.config.ts`, `src/app/globals.css` |
| **Lucide React** | `^0.475.0` | Vector iconography | `src/components/` |
| **Framer Motion** | `^11.18.2` | Fluid UI animations and transitions | `src/components/` |
| **Zod** | `^3.24.2` | Runtime request body and schema validation | `src/lib/security/guards.ts` |
| **@supabase/supabase-js** | `^2.112.3` | Supabase database and admin SDK | `src/lib/supabase/admin.ts` |
| **@supabase/ssr** | `^0.12.4` | Browser and server cookie-aware Supabase clients | `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts` |
| **clsx** & **tailwind-merge** | `^2.1.1` / `^2.6.0` | Conditional className merging | `src/lib/` |

---

## 3. COMPLETE PROJECT STRUCTURE

```
HackArena/
├── .env.example                       # Environment variable templates
├── .env.local                         # Local environment variables (Ignored in Git)
├── .gitignore                         # Git ignore configuration
├── docs/                              # Technical Specification Documents
│   ├── architecture.md                # System Architecture Spec
│   ├── challenge-engine.md            # Challenge Engine Spec
│   ├── webseclab.md                   # WebSecLab Sandbox Spec
│   ├── ai-mentor.md                   # AI Cyber Mentor Spec
│   ├── security.md                    # Security Model Spec
│   └── deployment.md                  # Vercel Deployment Spec
├── next.config.mjs                    # Next.js configuration
├── package.json                       # Dependencies & scripts
├── postcss.config.mjs                 # PostCSS configuration
├── README.md                          # Production README
├── tailwind.config.ts                 # Tailwind design system tokens
├── tsconfig.json                      # TypeScript configuration
└── src/
    ├── app/                           # Next.js App Router Pages & API Routes
    │   ├── api/
    │   │   ├── challenges/
    │   │   │   ├── [id]/route.ts      # GET single challenge public details
    │   │   │   ├── submit/route.ts    # POST submit flag for verification
    │   │   │   └── route.ts           # GET list public challenges
    │   │   ├── labs/
    │   │   │   ├── [id]/route.ts      # GET single lab details
    │   │   │   ├── validate/route.ts  # POST validate HTTP workbench step
    │   │   │   └── route.ts           # GET list labs
    │   │   ├── leaderboard/route.ts   # GET global leaderboard
    │   │   ├── learning/recommendations/route.ts # GET smart learning recommendations
    │   │   ├── mentor/route.ts        # POST generate AI mentor guidance
    │   │   └── progress/route.ts      # GET user progress snapshot
    │   ├── challenges/
    │   │   ├── [id]/page.tsx          # Challenge workspace page
    │   │   └── page.tsx               # Challenge catalogue page
    │   ├── dashboard/page.tsx         # Dashboard page
    │   ├── globals.css                # Global CSS tokens & styles
    │   ├── labs/
    │   │   ├── [id]/page.tsx          # WebSecLab sandbox workspace page
    │   │   └── page.tsx               # WebSecLab catalogue page
    │   ├── leaderboard/page.tsx       # Leaderboard page
    │   ├── learn/page.tsx             # Structured learning roadmap page
    │   ├── layout.tsx                 # Root layout component
    │   ├── page.tsx                   # Digital Cyber Arena landing page
    │   └── profile/page.tsx           # User profile & stats page
    ├── components/
    │   ├── challenges/
    │   │   ├── ChallengeList.tsx      # Challenge list filterable grid
    │   │   └── ChallengeWorkspace.tsx # Challenge workspace terminal & submit form
    │   ├── labs/
    │   │   ├── LabList.tsx            # WebSecLab module grid
    │   │   └── LabSandbox.tsx         # Interactive HTTP request/response workbench
    │   ├── layout/
    │   │   ├── Footer.tsx             # Footer component
    │   │   ├── Navbar.tsx             # Navigation header component
    │   │   └── Shell.tsx              # Page container wrapper
    │   ├── leaderboard/
    │   │   └── LeaderboardView.tsx    # Operative rank leaderboard table
    │   ├── learning/
    │   │   ├── MentorChatDrawer.tsx   # Slide-over AI Cyber Mentor drawer
    │   │   ├── ModuleDirectory.tsx    # Module listing component
    │   │   ├── RoadmapDirectory.tsx   # Visual learning roadmap tree
    │   │   └── SmartRecommendationsWidget.tsx # Smart Learning 3-step sequence
    │   ├── profile/
    │   │   └── ProfileStats.tsx       # Profile telemetry, XP & badges display
    │   └── shared/
    │       ├── Badge.tsx              # Custom badge component
    │       ├── Button.tsx             # Custom button component
    │       ├── Card.tsx               # Custom card wrapper
    │       └── StatusIndicator.tsx    # Status pill indicator
    ├── data/                          # In-Memory Repositories
    │   ├── badges.ts                  # Badge definitions
    │   ├── challenges.ts              # Challenge database & secret flags
    │   ├── labs.ts                    # WebSecLab scenarios & step rules
    │   └── roadmap.ts                 # Stage roadmap definitions
    ├── lib/                           # Logic & Engines
    │   ├── ai/
    │   │   ├── ai-mentor-engine.ts    # Main AI Mentor Engine & Socratic fallback
    │   │   ├── gemini-provider.ts     # Google Gemini API REST client
    │   │   ├── output-validator.ts    # AI output sanitizer & flag leak checker
    │   │   └── prompt-templates.ts    # System prompt context builder
    │   ├── challenges/
    │   │   ├── challenge-engine.ts    # Challenge filter & public sanitizer
    │   │   └── challenge-validator.ts # Server-side flag validator
    │   ├── gamification/
    │   │   └── gamification-engine.ts # Ranks, XP calculator, leaderboard generator
    │   ├── labs/
    │   │   ├── lab-engine.ts          # Lab lookup & filter logic
    │   │   └── lab-validator.ts       # HTTP step payload validator
    │   ├── learning/
    │   │   └── smart-learning-engine.ts # Weak area detector & 3-step recommendation builder
    │   ├── progress/
    │   │   └── progress-engine.ts     # Solve recorder & user progress aggregator
    │   ├── security/
    │   │   ├── guards.ts              # Zod schemas & client IP helper
    │   │   └── rate-limiter.ts        # Memory-based IP rate limiter
    │   └── supabase/
    │       ├── admin.ts               # Admin Supabase client (Service Role key)
    │       ├── client.ts              # Browser Supabase client (@supabase/ssr)
    │       └── server.ts              # Server Supabase client (@supabase/ssr)
    └── types/                         # TypeScript Type Declarations
        ├── ai.ts                      # AI Request/Response interfaces
        ├── challenges.ts              # Challenge & Hint interfaces
        ├── gamification.ts            # Badge & Rank interfaces
        ├── index.ts                   # Central barrel re-export file
        ├── labs.ts                    # Lab & Step interfaces
        ├── learning.ts                # Smart Learning interfaces
        ├── progress.ts                # UserProgress & SolvedRecord interfaces
        ├── roadmap.ts                 # Stage Roadmap interfaces
        └── security.ts                # Security & RateLimit interfaces
```

---

## 4. ALL ROUTES

| Route | File Path | Purpose | Access |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Cinematic Digital Cyber Arena Landing Page | Public |
| `/challenges` | `src/app/challenges/page.tsx` | Filterable CTF challenge catalogue | Public |
| `/challenges/[id]` | `src/app/challenges/[id]/page.tsx` | Challenge scenario & flag submission terminal | Public |
| `/labs` | `src/app/labs/page.tsx` | WebSecLab module catalogue | Public |
| `/labs/[id]` | `src/app/labs/[id]/page.tsx` | Interactive HTTP request/response sandbox | Public |
| `/learn` | `src/app/learn/page.tsx` | Structured 5-stage cybersecurity roadmap | Public |
| `/dashboard` | `src/app/dashboard/page.tsx` | Operative dashboard & smart recommendations | Public |
| `/profile` | `src/app/profile/page.tsx` | Operative telemetry, solved count & badges | Public |
| `/leaderboard` | `src/app/leaderboard/page.tsx` | Operative global rank leaderboard | Public |

---

## 5. ALL API ENDPOINTS

### 1. `POST /api/challenges/submit`
- **File**: `src/app/api/challenges/submit/route.ts`
- **Purpose**: Verifies client flag submission against server-side challenge rules.
- **Request Body**: `{ "challengeId": "string", "submission": "string", "userId": "string" }`
- **Response**: `{ "success": boolean, "data": ValidationResult, "message": "string" }`
- **Auth**: Public with rate-limiting guard (`5 req/min`).

### 2. `GET /api/challenges`
- **File**: `src/app/api/challenges/route.ts`
- **Purpose**: Returns array of public challenges with flags stripped out.
- **Query Params**: `category`, `difficulty`, `search`, `tag`
- **Response**: `{ "success": true, "data": Challenge[] }`

### 3. `GET /api/challenges/[id]`
- **File**: `src/app/api/challenges/[id]/route.ts`
- **Purpose**: Returns single public challenge details by ID or slug.
- **Response**: `{ "success": true, "data": Challenge }`

### 4. `GET /api/labs`
- **File**: `src/app/api/labs/route.ts`
- **Purpose**: Returns array of WebSecLab scenarios.
- **Response**: `{ "success": true, "data": Lab[] }`

### 5. `GET /api/labs/[id]`
- **File**: `src/app/api/labs/[id]/route.ts`
- **Purpose**: Returns single WebSecLab details by ID.
- **Response**: `{ "success": true, "data": Lab }`

### 6. `POST /api/labs/validate`
- **File**: `src/app/api/labs/validate/route.ts`
- **Purpose**: Validates HTTP workbench method, URL, and body payload against step completion criteria.
- **Request Body**: `{ "labId": "string", "stepId": "string", "method": "string", "url": "string", "body": "string" }`
- **Response**: `{ "success": boolean, "data": LabResult }`

### 7. `POST /api/mentor`
- **File**: `src/app/api/mentor/route.ts`
- **Purpose**: Generates Socratic AI guidance or deterministic offline guidance.
- **Request Body**: `{ "contextType": "string", "prompt": "string", "userId": "string", ... }`
- **Response**: `{ "success": true, "data": AIResponse }`

### 8. `GET /api/learning/recommendations`
- **File**: `src/app/api/learning/recommendations/route.ts`
- **Purpose**: Generates performance-driven 3-step Smart Learning recommendations.
- **Response**: `{ "success": true, "data": SmartLearningRecommendations }`

### 9. `GET /api/progress`
- **File**: `src/app/api/progress/route.ts`
- **Purpose**: Returns complete user progress snapshot (`UserProgress`).
- **Response**: `{ "success": true, "data": UserProgress }`

### 10. `GET /api/leaderboard`
- **File**: `src/app/api/leaderboard/route.ts`
- **Purpose**: Returns synchronized global operative leaderboard rankings.
- **Response**: `{ "success": true, "data": LeaderboardEntry[] }`

---

## 6. ALL DATABASE IDENTIFIERS & SUPABASE INTEGRATION

### Clients Configured (`src/lib/supabase/`)
- **Browser Client**: `src/lib/supabase/client.ts` (`createBrowserClient` from `@supabase/ssr` using `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
- **Server Client**: `src/lib/supabase/server.ts` (`createServerClient` from `@supabase/ssr` using Next.js `cookies()`).
- **Admin Client**: `src/lib/supabase/admin.ts` (`createClient` from `@supabase/supabase-js` using `SUPABASE_SERVICE_ROLE_KEY`).

### Active In-Memory Repositories (`src/data/` & `src/lib/progress/`)
- `CHALLENGES_DATABASE` (`src/data/challenges.ts`): Contains 5 primary server challenges (`chal_web_xss_reflected`, `chal_web_jwt_none`, `chal_web_sqli_auth`, `chal_crypto_xor_key`, `chal_linux_suid_priv`).
- `LABS_DATABASE` (`src/data/labs.ts`): Contains 4 interactive WebSecLab scenarios (`lab_sqli_union_auth`, `lab_xss_context_escape`, `lab_jwt_none_alg`, `lab_bola_user_vault`).
- `BADGE_DEFINITIONS` (`src/data/badges.ts`): Contains 6 unlockable badge definitions.
- `ROADMAP_DEFINITIONS` (`src/data/roadmap.ts`): Contains 5 sequential stage curriculum definitions.
- `ProgressEngine.dynamicSolvesRegistry`: In-memory thread-safe map recording user solve history.

---

## 7. AUTHENTICATION

- **Engine**: Supabase Auth integration configured via `@supabase/ssr`.
- **Server Sessions**: Read from HTTP cookies using `createServerClient` in `src/lib/supabase/server.ts`.
- **Browser Sessions**: Managed via `createBrowserClient` in `src/lib/supabase/client.ts`.
- **Current Active Operative Fallback**: `"usr_current"` (Operative Rajkumar, Rank #142, Level 6).

---

## 8. CORE MODULES

- **Challenge Engine**: Filters, sanitizes, and evaluates CTF challenge submissions.
- **WebSecLab**: Renders interactive HTTP workbench allowing live HTTP method, endpoint, header, and body manipulation with step verification.
- **AI Cyber Mentor**: Provides Socratic hints and concept explanations without evaluating flags or executing arbitrary code.
- **Smart Learning Engine**: Computes domain mastery scores, identifies high-friction weak areas, and outputs 3-step pedagogical sequences.
- **Progress Engine**: Tracks solves, calculates total XP, rank levels, accuracy %, and unlocked badges.
- **Gamification Engine**: Calculates ranks (`Script Novice` to `HackArena Grandmaster`) and ranks operatives on the global leaderboard.

---

## 9. IMPORTANT CODE IDENTIFIERS

- `ChallengeEngine`: Class for filtering and sanitizing challenge models (`src/lib/challenges/challenge-engine.ts`).
- `ChallengeValidator`: Server class for verifying flag submissions (`src/lib/challenges/challenge-validator.ts`).
- `LabEngine`: Class for looking up and retrieving WebSecLab scenarios (`src/lib/labs/lab-engine.ts`).
- `LabValidator`: Server class for validating HTTP workbench steps (`src/lib/labs/lab-validator.ts`).
- `AIMentorEngine`: Main AI entry point with Socratic fallback generator (`src/lib/ai/ai-mentor-engine.ts`).
- `GenerativeAIProvider`: Service calling Google Gemini REST API or OpenAI (`src/lib/ai/gemini-provider.ts`).
- `OutputValidator`: Sanitizer preventing prompt injection and flag leaks (`src/lib/ai/output-validator.ts`).
- `SmartLearningEngine`: Telemetry recommendation generator (`src/lib/learning/smart-learning-engine.ts`).
- `ProgressEngine`: Central solve recorder and progress aggregator (`src/lib/progress/progress-engine.ts`).
- `GamificationEngine`: Rank calculator and leaderboard provider (`src/lib/gamification/gamification-engine.ts`).
- `RateLimiter`: Memory IP rate limiter (`src/lib/security/rate-limiter.ts`).
- `ChallengeWorkspace`: React component for challenge terminal and submission (`src/components/challenges/ChallengeWorkspace.tsx`).
- `LabSandbox`: React component for interactive HTTP request/response workbench (`src/components/labs/LabSandbox.tsx`).
- `MentorChatDrawer`: React component for slide-over AI Cyber Mentor drawer (`src/components/learning/MentorChatDrawer.tsx`).
- `SmartRecommendationsWidget`: React component for rendering 3-step mastery sequence (`src/components/learning/SmartRecommendationsWidget.tsx`).

---

## 10. SECURITY

1. **Server-Side Secret Stripping**: Secret flags, regex patterns, and validation scripts are stripped in `toPublicChallenge()` before returning challenge objects to the client.
2. **Input Schema Guards (Zod)**: Payload structures for submit, validate, and mentor endpoints are validated with Zod schemas (`src/lib/security/guards.ts`).
3. **IP Rate Limiting**: IP rate limits enforced per endpoint (`RateLimiter`).
4. **Prompt Injection Deflection**: `detectPromptInjection()` checks for injection keywords (*"ignore previous rules"*, *"give me flag"*) and returns Socratic safety notices.
5. **Zero OS Shell Execution**: Platform runs entirely in controlled simulated environments with zero dangerous OS shell execution (`exec`/`eval`).

---

## 11. ENVIRONMENT VARIABLES

| Variable Name | Purpose | Visibility | Required |
| :--- | :--- | :--- | :---: |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL | Public / Client & Server | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Public Anon Key | Public / Client & Server | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Admin Key | Private / Server ONLY | Yes (Admin) |
| `NEXT_PUBLIC_APP_URL` | Base application URL | Public / Client & Server | Optional |
| `NODE_ENV` | Environment mode (`development`/`production`) | Server & Client | Yes |
| `GEMINI_API_KEY` | Google Gemini API Key for live LLM guidance | Private / Server ONLY | Optional |
| `AI_MENTOR_MODEL` | Gemini AI Model identifier (e.g. `gemini-1.5-flash`) | Private / Server ONLY | Optional |

---

## 12. AI INTEGRATION

- **Provider**: Google Gemini REST API (`https://generativelanguage.googleapis.com/v1beta/models/...`) or OpenAI API.
- **Server API Route**: `POST /api/mentor` (Client never sees API keys).
- **Prompt Architecture**: Structured system instructions (`MentorPromptBuilder`) enforcing OWASP/NIST ethical guidelines and Socratic education.
- **Socratic Offline Fallback**: Deterministic fallback engine generates progressive hints and concept explanations if AI key is absent or network fails (`isFallback: true`).

---

## 13. DATA FLOW

```
[Operative Action in UI]
       │
       ▼
[Client Component (Fetch POST)]
       │
       ▼
[API Route Handler (/api/...)] ──► [Zod Guard & RateLimiter Check]
       │
       ▼
[Server Engine (ChallengeValidator / LabValidator / AIMentorEngine)]
       │
       ▼
[ProgressEngine.recordSolve()] ──► [Calculate XP, Ranks & Badges]
       │
       ▼
[JSON API Response] ──► [UI React State Update (CORRECT / INCORRECT)]
```

---

## 14. CURRENT STATUS

- **Fully Implemented**:
  - Next.js App Router Page Layouts & Navigation
  - Challenge Catalogue, Detail Workspaces & Server Validation
  - WebSecLab Module Catalogue & Interactive HTTP Workbench Sandbox
  - AI Cyber Mentor API Route, Socratic Prompts & Offline Fallback Engine
  - Smart Learning Engine Weak Area Detection & 3-Step Recommendations
  - Gamification Ranks, Level Progress Bar, Badges & Global Leaderboard
  - Supabase SSR, Browser, and Server Admin Client Helpers
  - Acid Lime & Burnt Orange Aesthetic Design System
  - Complete Documentation Suite (`README.md` & `docs/`)
- **Partially Implemented**: Dynamic database persistence (currently utilizes stateful `ProgressEngine` in-memory fallback with Supabase clients initialized).
- **Known Limitations**: Standard local development mode uses single-user session `"usr_current"`.

---

## 15. VERIFICATION STATUS

| Audit Category | Command | Result | Status |
| :--- | :--- | :--- | :---: |
| **ESLint Static Analysis** | `npm run lint` | `✔ No ESLint warnings or errors` | **PASSED** |
| **Production Build Audit** | `npm run build` | `✓ Compiled successfully`, `✓ 12/12 static pages`, Exit code 0 | **PASSED** |
| **Development Server** | `npx next dev -p 3000` | Server active at `http://localhost:3000` (HTTP 200 OK) | **PASSED** |

---

## 16. DEPLOYMENT

- **Vercel Integration**: Fully compatible with Vercel zero-config Next.js App Router deployment.
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Vercel Env Vars**: Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `GEMINI_API_KEY` in Vercel project settings.

---

## 17. PROJECT VOCABULARY

- **Operative**: A user/student practicing security on HackArena.
- **Flag**: A verification token formatted as `HACKARENA{...}` submitted to solve a challenge.
- **WebSecLab**: Interactive security laboratory sandbox module with HTTP workbench.
- **Socratic Mentor**: AI tutor that guides understanding without revealing raw answers.
- **Smart Learning Engine**: Telemetry recommendation system generating 3-step mastery sequences.
- **Acid Lime**: Primary HackArena neon brand color (`#a3e635`).
- **Burnt Orange**: WebSecLab research brand color (`#f97316`).

---

## 18. FINAL ABSTRACT

### 2-Line Abstract
HackArena is a Next.js 14 ethical hacking practice platform featuring CTF challenges, interactive WebSecLab HTTP workbenches, and Socratic AI mentoring. It delivers deterministic server-side flag validation, telemetry-driven learning recommendations, and gamified rank progression.

### 5-Line Abstract
HackArena is a full-stack cybersecurity practice platform built on Next.js 14, TypeScript, TailwindCSS, and Supabase. It offers CTF-style challenges alongside hands-on WebSecLab sandboxes where users manipulate HTTP methods, headers, and payloads in controlled environments. Driven by a telemetry-based Smart Learning Engine, it diagnoses operative weak areas and prescribes targeted 3-step mastery sequences. Its AI Cyber Mentor provides server-side Socratic guidance with zero flag leakage and seamless offline fallbacks. The system is hardened against prompt injection, enforces server-side validation, and compiles cleanly with zero lint or build errors.

### Technical Abstract
HackArena utilizes Next.js 14 App Router with React Server Components, client state components, and TypeScript 5.7 strict typing. Server-side route handlers (`/api/challenges/submit`, `/api/labs/validate`, `/api/mentor`) enforce Zod schema validation, IP rate-limiting, and flag confidentiality by stripping verification logic in `toPublicChallenge()`. Database integration leverages `@supabase/ssr` and `@supabase/supabase-js` for browser, server, and administrative contexts. The AI Cyber Mentor connects to Google Gemini via server-side REST requests while providing a deterministic Socratic fallback engine if LLM keys are unconfigured. The codebase passes ESLint (`npm run lint`) and production builds (`npm run build`) with zero errors.

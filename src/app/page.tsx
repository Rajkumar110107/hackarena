"use client";

import React from "react";
import Link from "next/link";
import {
  Shield,
  FlaskConical,
  Users,
  Award,
  Terminal,
  Brain,
  Sparkles,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  Compass,
  Cpu,
  Flame,
  Globe,
  Code,
  Layers,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-arena-bg text-arena-text font-mono overflow-hidden selection:bg-arena-lime selection:text-black">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-40 pointer-events-none" />

      {/* Background Neon Atmosphere Glows (Acid Lime & Burnt Orange) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-arena-lime/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-3/4 right-10 w-[500px] h-[300px] bg-arena-orange/10 blur-[130px] rounded-full pointer-events-none" />

      {/* ==================================================================== */}
      {/* HERO SECTION — DIGITAL CYBER ARENA                                   */}
      {/* ==================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 flex flex-col items-center text-center">
        {/* Live Arena Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-arena-card border border-arena-lime/40 text-xs font-bold text-arena-lime mb-8 shadow-neon-lime-sm">
          <span className="w-2 h-2 rounded-full bg-arena-lime animate-ping" />
          <span className="tracking-wider uppercase">CYBER ARENA ENGINE ONLINE • SEASON 1</span>
        </div>

        {/* Cinematic Main Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider text-arena-lime text-glow-lime select-none uppercase">
          HACKARENA
        </h1>

        {/* Core Hero Headline */}
        <p className="mt-4 text-xl sm:text-2xl md:text-3xl font-extrabold tracking-widest text-arena-text uppercase max-w-4xl">
          CYBERSECURITY PRACTICE THAT FEELS LIKE A COMPETITION.
        </p>

        {/* Subtitle */}
        <p className="mt-4 text-xs sm:text-sm md:text-base text-zinc-400 max-w-2xl leading-relaxed font-sans">
          LeetCode-style offensive and defensive security challenges with real-time flag verification, interactive WebSecLab execution, and Socratic AI mentoring.
        </p>

        {/* Core 4-Pillar Progression Badge Row */}
        <div className="mt-8 flex items-center justify-center gap-2 sm:gap-4 flex-wrap text-xs font-bold font-mono">
          <span className="px-3 py-1.5 rounded-lg bg-arena-panel border border-arena-border text-zinc-300 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-arena-lime" />
            <span>1. LEARN</span>
          </span>
          <ArrowRight className="w-3 h-3 text-zinc-600 hidden sm:inline" />
          <span className="px-3 py-1.5 rounded-lg bg-arena-panel border border-arena-border text-zinc-300 flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 text-arena-orange" />
            <span>2. PRACTICE</span>
          </span>
          <ArrowRight className="w-3 h-3 text-zinc-600 hidden sm:inline" />
          <span className="px-3 py-1.5 rounded-lg bg-arena-panel border border-arena-border text-zinc-300 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-arena-lime" />
            <span>3. SOLVE</span>
          </span>
          <ArrowRight className="w-3 h-3 text-zinc-600 hidden sm:inline" />
          <span className="px-3 py-1.5 rounded-lg bg-arena-panel border border-arena-border text-zinc-300 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-arena-yellow" />
            <span>4. MASTER</span>
          </span>
        </div>

        {/* Dual Primary Call-to-Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link href="/challenges" id="hero-btn-start-challenging">
            <button className="px-7 py-3.5 rounded-xl bg-arena-lime text-black font-mono text-xs sm:text-sm font-extrabold tracking-wide hover:bg-arena-lime-hover shadow-neon-lime transition-all active:scale-95 flex items-center gap-2.5">
              <Terminal className="w-4 h-4" />
              <span>START PRACTICING</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>

          <Link href="/labs" id="hero-btn-explore-labs">
            <button className="px-7 py-3.5 rounded-xl bg-arena-card border border-arena-orange/60 text-arena-text font-mono text-xs sm:text-sm font-bold tracking-wide hover:border-arena-orange hover:text-arena-orange transition-all active:scale-95 flex items-center gap-2.5 shadow-neon-orange-sm">
              <FlaskConical className="w-4 h-4 text-arena-orange" />
              <span>ENTER WEBSECLAB</span>
            </button>
          </Link>
        </div>

        {/* Interactive Cyber Arena Progression Node Graphic */}
        <div className="mt-16 w-full max-w-4xl p-6 rounded-2xl bg-arena-card/80 border border-arena-border/80 relative backdrop-blur overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-arena-border pb-3 mb-6">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase">
              <Cpu className="w-4 h-4 text-arena-lime" />
              <span>ARENA NODE MATRIX • LIVE TOPOLOGY</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>4 NODES UNLOCKED</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-arena-bg border border-arena-lime/50 text-left space-y-2 relative group hover:border-arena-lime transition-colors">
              <div className="flex items-center justify-between text-xs text-arena-lime font-bold">
                <span>NODE 01</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-arena-text">XSS Injection</div>
              <div className="text-[10px] text-zinc-400">WebSecLab Sandbox</div>
              <div className="text-[10px] text-arena-yellow font-bold">+100 XP</div>
            </div>

            <div className="p-4 rounded-xl bg-arena-bg border border-arena-lime/50 text-left space-y-2 relative group hover:border-arena-lime transition-colors">
              <div className="flex items-center justify-between text-xs text-arena-lime font-bold">
                <span>NODE 02</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-arena-text">JWT Algorithm Confusion</div>
              <div className="text-[10px] text-zinc-400">Auth Bypass</div>
              <div className="text-[10px] text-arena-yellow font-bold">+150 XP</div>
            </div>

            <div className="p-4 rounded-xl bg-arena-bg border border-arena-orange/50 text-left space-y-2 relative group hover:border-arena-orange transition-colors">
              <div className="flex items-center justify-between text-xs text-arena-orange font-bold">
                <span>NODE 03</span>
                <Flame className="w-4 h-4 text-arena-orange animate-pulse" />
              </div>
              <div className="text-sm font-bold text-arena-text">BOLA / IDOR Vault</div>
              <div className="text-[10px] text-zinc-400">API Penetration</div>
              <div className="text-[10px] text-arena-yellow font-bold">+200 XP</div>
            </div>

            <div className="p-4 rounded-xl bg-arena-bg border border-arena-border text-left space-y-2 opacity-60">
              <div className="flex items-center justify-between text-xs text-zinc-500 font-bold">
                <span>NODE 04</span>
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-zinc-400">Crypto Oracle</div>
              <div className="text-[10px] text-zinc-600">Padding Oracle</div>
              <div className="text-[10px] text-zinc-500">+300 XP</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4 STAT METRICS ROW                                                   */}
      {/* ==================================================================== */}
      <section className="w-full border-y border-arena-border/80 bg-arena-surface/90 backdrop-blur py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-arena-card border border-arena-border flex items-center gap-4 group hover:border-arena-lime/50 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-arena-bg border border-arena-border flex items-center justify-center text-arena-lime group-hover:shadow-neon-lime-sm transition-all">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-arena-text">250+</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wider">Security Challenges</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-arena-card border border-arena-border flex items-center gap-4 group hover:border-arena-orange/50 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-arena-bg border border-arena-border flex items-center justify-center text-arena-orange group-hover:shadow-neon-orange-sm transition-all">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-arena-text">40+</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wider">WebSecLab Modules</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-arena-card border border-arena-border flex items-center gap-4 group hover:border-arena-lime/50 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-arena-bg border border-arena-border flex items-center justify-center text-arena-lime group-hover:shadow-neon-lime-sm transition-all">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-arena-text">10K+</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wider">Active Operatives</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-arena-card border border-arena-border flex items-center gap-4 group hover:border-arena-yellow/50 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-arena-bg border border-arena-border flex items-center justify-center text-arena-yellow group-hover:shadow-neon-lime-sm transition-all">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold text-arena-text">2.5M+</div>
              <div className="text-xs text-zinc-400 uppercase tracking-wider">XP Awarded</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SUPPORTING SECTION 1: CHALLENGE CATEGORIES                            */}
      {/* ==================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-12">
          <div className="text-xs font-bold text-arena-lime uppercase tracking-widest flex items-center justify-center gap-2">
            <Layers className="w-4 h-4" />
            <span>Offensive & Defensive Domains</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-arena-text uppercase tracking-wide">
            CHALLENGE DOMAINS & CTF CATEGORIES
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto font-sans">
            Master multi-category vulnerability analysis across real-world application architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-lime/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-lime/10 border border-arena-lime/30 flex items-center justify-center text-arena-lime group-hover:shadow-neon-lime-sm">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">Web Application Security</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              XSS, SQL Injection, SSRF, CSRF, and CORS misconfigurations across modern web frameworks.
            </p>
            <div className="text-[11px] text-arena-lime font-bold">120+ Challenges • Easy to Hard</div>
          </div>

          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-orange/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-orange/10 border border-arena-orange/30 flex items-center justify-center text-arena-orange group-hover:shadow-neon-orange-sm">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">Authentication & JWT</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Cryptographic token tampering, algorithm confusion, key recovery, and session hijacking.
            </p>
            <div className="text-[11px] text-arena-orange font-bold">45+ Challenges • Intermediate</div>
          </div>

          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-yellow/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-yellow/10 border border-arena-yellow/30 flex items-center justify-center text-arena-yellow">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">API & BOLA / IDOR</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Broken object level authorization, parameter tampering, and REST API access control bypass.
            </p>
            <div className="text-[11px] text-arena-yellow font-bold">35+ Challenges • Intermediate</div>
          </div>

          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-lime/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-lime/10 border border-arena-lime/30 flex items-center justify-center text-arena-lime">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">Cryptography & Oracles</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              RSA key weakness, ECB mode flaws, hash collisions, and padding oracle attack vectors.
            </p>
            <div className="text-[11px] text-arena-lime font-bold">25+ Challenges • Hard</div>
          </div>

          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-orange/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-orange/10 border border-arena-orange/30 flex items-center justify-center text-arena-orange">
              <Terminal className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">Linux & Privilege Escalation</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              SUID binary exploitation, path manipulation, cron job injection, and system hardening.
            </p>
            <div className="text-[11px] text-arena-orange font-bold">20+ Challenges • Intermediate</div>
          </div>

          <div className="p-6 rounded-2xl bg-arena-card border border-arena-border hover:border-arena-yellow/50 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-lg bg-arena-yellow/10 border border-arena-yellow/30 flex items-center justify-center text-arena-yellow">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-arena-text">CTF & Binary Exploitation</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Buffer overflows, format string vulnerabilities, shellcode crafting, and ROP chains.
            </p>
            <div className="text-[11px] text-arena-yellow font-bold">15+ Challenges • Advanced</div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SUPPORTING SECTION 2: WEBSECLAB & AI MENTOR PREVIEW                  */}
      {/* ==================================================================== */}
      <section className="py-20 bg-arena-surface/80 border-t border-arena-border/80 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* WebSecLab Feature Spotlight */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-950/60 border border-orange-800 text-xs font-bold text-arena-orange">
              <FlaskConical className="w-4 h-4" />
              <span>INTERACTIVE SECURITY LABORATORY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-arena-text uppercase tracking-wide">
              HANDS-ON WEBSECLAB SANDBOX
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
              Step out of static text questions into live, simulated HTTP workbenches. Manipulate headers, inspect status codes, craft custom GET/POST payloads, and observe real-time backend reflections safely.
            </p>
            <div className="space-y-2.5 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-arena-orange" />
                <span>Simulated HTTP Request/Response Workbench</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-arena-orange" />
                <span>Step-by-Step Guided Vulnerability Labs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-arena-orange" />
                <span>Burnt-Orange Professional Research Interface</span>
              </div>
            </div>
            <Link href="/labs" id="home-btn-launch-labs">
              <button className="px-6 py-3 rounded-xl bg-arena-orange text-black font-bold text-xs hover:bg-arena-orange-hover transition-all shadow-neon-orange-sm flex items-center gap-2">
                <span>EXPLORE ALL LABS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          {/* AI Mentor Feature Spotlight */}
          <div className="p-6 rounded-2xl bg-arena-card border border-arena-lime/40 space-y-4 shadow-neon-lime-sm">
            <div className="flex items-center justify-between border-b border-arena-border pb-3">
              <div className="flex items-center gap-2 text-arena-lime font-bold text-sm">
                <Brain className="w-5 h-5" />
                <span>AI CYBER MENTOR</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/60 text-arena-lime border border-emerald-800">
                Socratic Only
              </span>
            </div>
            <div className="p-4 rounded-xl bg-arena-bg border border-arena-border text-xs space-y-2 text-zinc-300">
              <div className="flex items-center gap-1.5 text-arena-lime font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Mentor Socratic Nudge:</span>
              </div>
              <p className="leading-relaxed">
                &quot;Examine how the authentication routine processes the algorithm header claim. Does the server explicitly validate the algorithm against an immutable allowlist, or does it permit algorithm switching?&quot;
              </p>
            </div>
            <div className="text-[11px] text-zinc-400 font-sans leading-relaxed">
              Our AI Mentor strictly follows Socratic educational principles. It will guide your mental model without revealing raw flags or copy-paste exploits.
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* FINAL CALL TO ACTION                                                 */}
      {/* ==================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="p-10 rounded-3xl bg-arena-card border border-arena-lime/50 space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-arena-lime/5 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-3xl sm:text-5xl font-black text-arena-lime text-glow-lime uppercase">
            READY TO ENTER THE ARENA?
          </h2>
          <p className="text-xs sm:text-base text-zinc-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Join thousands of cybersecurity operatives advancing their skills through competitive challenges and interactive WebSecLabs.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/challenges" id="cta-btn-start-now">
              <button className="px-8 py-4 rounded-xl bg-arena-lime text-black font-mono text-sm font-extrabold tracking-wide hover:bg-arena-lime-hover shadow-neon-lime transition-all active:scale-95 flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                <span>START PRACTICING NOW</span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Badge } from "@/types";

export interface BadgeDefinition {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: string;
  readonly tier: Badge["tier"];
  readonly category: Badge["category"];
  readonly xpReward: number;
  readonly criteria: string;
  readonly unlockCondition: string;
  readonly targetCount: number;
}

export const BADGE_DEFINITIONS: readonly BadgeDefinition[] = [
  {
    id: "badge_first_blood",
    code: "FIRST_BLOOD",
    title: "First Blood",
    description: "Submit your very first correct flag on the HackArena platform.",
    iconName: "Flame",
    tier: "bronze",
    category: "general",
    xpReward: 100,
    criteria: "Solve 1 challenge or lab.",
    unlockCondition: "Solve at least 1 challenge or interactive laboratory.",
    targetCount: 1,
  },
  {
    id: "badge_web_hunter",
    code: "WEB_HUNTER",
    title: "Web Hunter",
    description: "Successfully conquer Web Security challenges or WebSecLab modules.",
    iconName: "Globe",
    tier: "bronze",
    category: "web",
    xpReward: 250,
    criteria: "Solve 1+ Web challenges or labs.",
    unlockCondition: "Solve 1 or more Web Security challenges or WebSecLab environments.",
    targetCount: 1,
  },
  {
    id: "badge_recon_rookie",
    code: "RECON_ROOKIE",
    title: "Recon Rookie",
    description: "Master target enumeration, OSINT discovery, and subdomain exposure.",
    iconName: "Compass",
    tier: "bronze",
    category: "recon",
    xpReward: 200,
    criteria: "Solve 1+ Reconnaissance challenges.",
    unlockCondition: "Solve 1 or more Reconnaissance domain challenges.",
    targetCount: 1,
  },
  {
    id: "badge_crypto_cracker",
    code: "CRYPTO_CRACKER",
    title: "Crypto Cracker",
    description: "Break cryptographic ciphers, analyze key entropy, and reverse XOR schedules.",
    iconName: "KeyRound",
    tier: "silver",
    category: "crypto",
    xpReward: 350,
    criteria: "Solve 1+ Cryptography challenges.",
    unlockCondition: "Solve 1 or more Cryptography challenges.",
    targetCount: 1,
  },
  {
    id: "badge_forensics_analyst",
    code: "FORENSICS_ANALYST",
    title: "Forensics Analyst",
    description: "Analyze raw RAM dumps, process injection VADs, and event logs.",
    iconName: "Search",
    tier: "silver",
    category: "forensics",
    xpReward: 350,
    criteria: "Solve 1+ Digital Forensics challenges.",
    unlockCondition: "Solve 1 or more Digital Forensics memory analysis targets.",
    targetCount: 1,
  },
  {
    id: "badge_ctf_warrior",
    code: "CTF_WARRIOR",
    title: "CTF Warrior",
    description: "Execute binary pwn exploits or Linux root privilege escalation vectors.",
    iconName: "Cpu",
    tier: "gold",
    category: "pwn",
    xpReward: 500,
    criteria: "Solve 1+ CTF or Linux Security challenges.",
    unlockCondition: "Solve 1 or more CTF or Linux Security privilege escalation challenges.",
    targetCount: 1,
  },
  {
    id: "badge_sqli_surgeon",
    code: "SQLI_SURGEON",
    title: "SQLi Surgeon",
    description: "Complete the SQL Injection Union & Schema Extraction laboratory track.",
    iconName: "Database",
    tier: "silver",
    category: "web",
    xpReward: 400,
    criteria: "Complete the SQLi Laboratory track.",
    unlockCondition: "Complete the full SQL Injection WebSecLab module.",
    targetCount: 1,
  },
  {
    id: "badge_streak_sentinel",
    code: "STREAK_SENTINEL",
    title: "Streak Sentinel",
    description: "Maintain a 7-day continuous daily hacking and practice streak.",
    iconName: "Zap",
    tier: "gold",
    category: "streak",
    xpReward: 500,
    criteria: "Active solving streak >= 7 days.",
    unlockCondition: "Maintain an active hacking streak of 7 or more consecutive days.",
    targetCount: 7,
  },
  {
    id: "badge_grandmaster",
    code: "ARENA_GRANDMASTER",
    title: "Grandmaster Sentinel",
    description: "Attain the highest echelon of cybersecurity mastery across all domains.",
    iconName: "Crown",
    tier: "legendary",
    category: "mastery",
    xpReward: 2000,
    criteria: "Reach 5000+ total XP.",
    unlockCondition: "Accumulate 5,000 or more verified platform XP.",
    targetCount: 5000,
  },
];

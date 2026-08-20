import { Category } from "@/types";

export interface CategoryMeta {
  readonly id: Category;
  readonly name: string;
  readonly description: string;
  readonly icon: string;
  readonly accentColor: string;
}

export const CATEGORIES_DATA: readonly CategoryMeta[] = [
  {
    id: "web_security",
    name: "Web Security",
    description: "Explore modern web flaws: injection attacks, broken access control, XSS, and authentication bypasses.",
    icon: "Globe",
    accentColor: "lime",
  },
  {
    id: "reconnaissance",
    name: "Reconnaissance",
    description: "Master target enumeration, OSINT discovery, digital footprint mapping, and metadata extraction.",
    icon: "Compass",
    accentColor: "lime",
  },
  {
    id: "cryptography",
    name: "Cryptography",
    description: "Analyze entropy, break weak ciphers, decrypt frequency matrices, and exploit flawed key schedules.",
    icon: "KeyRound",
    accentColor: "yellow",
  },
  {
    id: "network_security",
    name: "Network Security",
    description: "Inspect network protocol captures, diagnose covert tunneling, and dissect packet telemetry.",
    icon: "Network",
    accentColor: "yellow",
  },
  {
    id: "digital_forensics",
    name: "Digital Forensics",
    description: "Analyze disk images, volatile memory dumps, event logs, and steganographic data streams.",
    icon: "Search",
    accentColor: "lime",
  },
  {
    id: "linux_security",
    name: "Linux Security",
    description: "Privilege escalation vectors, SUID binary exploitation, misconfigured cron jobs, and POSIX permissions.",
    icon: "Terminal",
    accentColor: "orange",
  },
  {
    id: "ctf",
    name: "CTF Challenges",
    description: "Competitive capture-the-flag targets spanning binary exploitation, reverse engineering, and multi-stage pwn.",
    icon: "Cpu",
    accentColor: "orange",
  },
];

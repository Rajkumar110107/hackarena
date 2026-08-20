export interface RoadmapTopicDefinition {
  readonly id: string;
  readonly stageNumber: number;
  readonly title: string;
  readonly summary: string;
  readonly explanation: string;
  readonly prerequisites: readonly string[];
  readonly estimatedHours: number;
  readonly relatedChallengeIds: readonly string[];
  readonly relatedLabIds: readonly string[];
}

export const ROADMAP_DEFINITIONS: readonly RoadmapTopicDefinition[] = [
  // 1. Cybersecurity Fundamentals
  {
    id: "cybersecurity_fundamentals",
    stageNumber: 1,
    title: "Cybersecurity Fundamentals",
    summary:
      "Core principles of information assurance, CIA Triad, threat modeling, and defensive security posture.",
    explanation:
      "Understanding cybersecurity begins with the CIA Triad: Confidentiality (ensuring data is readable only by authorized parties), Integrity (protecting information from unauthorized tampering), and Availability (guaranteeing reliable system uptime). Operatives must understand threat actor classifications, attack surfaces, defense-in-depth architecture, and the foundational security mindset before probing live target environments.",
    prerequisites: ["Basic Computer Literacy", "Command-Line Familiarity"],
    estimatedHours: 4,
    relatedChallengeIds: ["chal_jwt_alg_none"],
    relatedLabIds: ["lab_security_headers_csp"],
  },

  // 2. Networking
  {
    id: "networking",
    stageNumber: 2,
    title: "Networking",
    summary:
      "OSI & TCP/IP models, packet routing, DNS protocol analysis, and network packet capture dissection.",
    explanation:
      "Modern network defense requires packet-level comprehension of the 7-layer OSI model and the 4-layer TCP/IP stack. Security analysts must understand how TCP handshakes operate, how DNS query hierarchies resolve names, and how attackers leverage covert DNS tunneling or port knocking to exfiltrate confidential data across corporate boundaries.",
    prerequisites: ["Cybersecurity Fundamentals", "IP Addressing & Subnetting"],
    estimatedHours: 6,
    relatedChallengeIds: ["chal_pcap_dns_exfil"],
    relatedLabIds: ["lab_security_headers_csp"],
  },

  // 3. Reconnaissance
  {
    id: "reconnaissance",
    stageNumber: 3,
    title: "Reconnaissance",
    summary:
      "Passive & active reconnaissance, OSINT gathering, certificate transparency log auditing, and sub-domain enumeration.",
    explanation:
      "Reconnaissance is the initial phase of any offensive or defensive assessment. Passive reconnaissance leverages public data sources (Certificate Transparency logs, DNS records, search engine dorks) without directly probing the target's infrastructure. Active reconnaissance utilizes direct network discovery tools to identify open ports, live staging hosts, and misconfigured assets.",
    prerequisites: ["Networking", "DNS Resolution Mechanics"],
    estimatedHours: 5,
    relatedChallengeIds: ["chal_recon_subdomain_exposure"],
    relatedLabIds: ["lab_idor_api_harvest"],
  },

  // 4. Web Security
  {
    id: "web_security",
    stageNumber: 4,
    title: "Web Security",
    summary:
      "OWASP Top 10 vulnerabilities, SQL injection, Cross-Site Scripting (XSS), IDOR, and Broken Authentication.",
    explanation:
      "Web applications are the most exposed attack surfaces in enterprise environments. Web security covers the discovery and remediation of OWASP Top 10 flaws, including SQL Injection (bypassing authentication and exfiltrating databases via UNION operators), Cross-Site Scripting (executing malicious JavaScript in client browsers), Broken Object Level Authorization (IDOR), and Token-based Authentication Forgery.",
    prerequisites: ["Reconnaissance", "HTTP Protocol & REST API Basics"],
    estimatedHours: 12,
    relatedChallengeIds: ["chal_jwt_alg_none"],
    relatedLabIds: [
      "lab_sqli_union_auth",
      "lab_reflected_xss",
      "lab_jwt_none_alg",
      "lab_idor_api_harvest",
      "lab_api_mass_assignment",
    ],
  },

  // 5. Cryptography
  {
    id: "cryptography",
    stageNumber: 5,
    title: "Cryptography",
    summary:
      "Symmetric and asymmetric encryption, entropy analysis, repeating XOR ciphers, and hash collisions.",
    explanation:
      "Cryptography protects data in transit and at rest. Understanding encryption involves analyzing block ciphers, stream ciphers, and public-key cryptography (RSA, ECC). Operatives learn how to exploit implementation errors, such as repeating-key XOR ciphers using normalized Hamming distance and frequency analysis, ECB mode block alignment, and flawed random number generators.",
    prerequisites: ["Cybersecurity Fundamentals", "Discrete Mathematics Basics"],
    estimatedHours: 8,
    relatedChallengeIds: ["chal_xor_repeating_key"],
    relatedLabIds: ["lab_jwt_none_alg"],
  },

  // 6. Digital Forensics
  {
    id: "digital_forensics",
    stageNumber: 6,
    title: "Digital Forensics",
    summary:
      "Incident response, volatile memory analysis (RAM dumps), process injection detection, and artifact preservation.",
    explanation:
      "Digital forensics and incident response (DFIR) investigate cyber incidents by preserving and analyzing digital evidence. Operatives examine raw memory dumps using forensic frameworks to discover hidden processes, DLL injection, Virtual Address Descriptor (VAD) permissions, unlinked Process Environment Blocks (PEB), and malware persistence mechanisms in kernel space.",
    prerequisites: ["Operating System Internals", "Process Memory Layout"],
    estimatedHours: 10,
    relatedChallengeIds: ["chal_forensics_memory_dump"],
    relatedLabIds: ["lab_idor_api_harvest"],
  },

  // 7. Linux Security
  {
    id: "linux_security",
    stageNumber: 7,
    title: "Linux Security",
    summary:
      "POSIX file permissions, SUID binary exploitation, Unix wildcard injection, and root privilege escalation.",
    explanation:
      "Linux powers cloud infrastructure and security servers. Hardening and exploiting Linux requires mastery of POSIX permission matrices, SUID/SGID bits, Capabilities, and cron scheduling. Operatives study how legacy utilities (like tar or rsync) improperly expand wildcard parameters (`*`), allowing unprivileged local users to spawn root shells via privilege escalation vectors.",
    prerequisites: ["Linux CLI", "POSIX Permissions Model"],
    estimatedHours: 8,
    relatedChallengeIds: ["chal_linux_suid_privesc"],
    relatedLabIds: ["lab_api_mass_assignment"],
  },

  // 8. CTF
  {
    id: "ctf",
    stageNumber: 8,
    title: "CTF (Capture The Flag)",
    summary:
      "Advanced binary exploitation, memory corruption, return-to-win (Ret2Win), and multi-stage pwn.",
    explanation:
      "CTF challenges represent the pinnacle of hands-on offensive mastery. Operatives analyze compiled x86_64 binaries in disassemblers (Ghidra, GDB, IDA), locate buffer overflows in the program stack, craft exact padding to overwrite the Instruction Pointer (RIP), and control execution flow to jump directly into secret win functions without triggering stack alignment exceptions.",
    prerequisites: ["Linux Security", "Assembly & x86_64 Stack Architecture"],
    estimatedHours: 14,
    relatedChallengeIds: ["chal_ctf_pwn_ret2win"],
    relatedLabIds: ["lab_sqli_union_auth"],
  },
];

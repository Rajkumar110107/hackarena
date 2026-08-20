import { ServerChallenge } from "@/types";

export const CHALLENGES_DATABASE: readonly ServerChallenge[] = [
  {
    id: "chal_jwt_alg_none",
    slug: "jwt-algorithm-confusion",
    title: "Alg: None Identity Forgery",
    category: "web_security",
    difficulty: "easy",
    description:
      "A banking microservice authorizes administrator actions based on a signed JWT in the Authorization header. However, the token validation parser accepts insecure header configurations. Exploit the token signature verification flaw to forge an admin claim.",
    objective:
      "Modify the JWT header algorithm to 'none', craft an unverified payload impersonating role 'admin', strip the signature, and submit the server-accepted flag.",
    instructions:
      "1. Examine the provided token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoidmlzaXRvcnMiLCJyb2xlIjoidXNlciJ9.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk`.\n2. Base64Url-decode the header and update `\"alg\": \"HS256\"` to `\"alg\": \"none\"` (or `\"None\"`).\n3. Base64Url-decode the payload and update `\"role\": \"user\"` to `\"role\": \"admin\"`.\n4. Reassemble the token as `<encodedHeader>.<encodedPayload>.` (trailing dot with empty signature) and submit the target flag.",
    hints: [
      {
        id: "h_jwt_1",
        order: 1,
        content: "Check RFC 7519 regarding the `none` algorithm token specification.",
        costXP: 15,
      },
      {
        id: "h_jwt_2",
        order: 2,
        content: "Remember that alg: 'none' requires an empty signature component (e.g. `header.payload.`).",
        costXP: 30,
      },
    ],
    explanation:
      "The vulnerability arises when a JWT library or backend middleware accepts the `none` algorithm in the token header without verifying against an allowed-algorithms whitelist. When `alg: none` is supplied, vulnerable libraries bypass cryptographic signature verification entirely, trusting whatever payload claims the client submitted.",
    remediation:
      "1. Explicitly specify allowed signing algorithms when verifying tokens (e.g., `jwt.verify(token, secret, { algorithms: ['HS256', 'RS256'] })`).\n2. Reject any token where `alg` is set to `none` or `None`.\n3. Keep token verification logic on trusted server boundaries.",
    points: 150,
    estimatedMinutes: 15,
    tags: ["JWT", "Auth Bypass", "Web Security", "Headers", "RFC7519"],
    author: "0xSecAdmin",
    solvesCount: 342,
    acceptanceRate: 78.4,
    targetType: "flag",
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
    resources: [
      {
        title: "OWASP JSON Web Token Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html",
        type: "cheatsheet",
      },
    ],
    expectedFlag: "HACKARENA{jwt_4lg_n0n3_1mP3rs0n4t10n_succ3ss}",
    exactFlag: "HACKARENA{jwt_4lg_n0n3_1mP3rs0n4t10n_succ3ss}",
  },
  {
    id: "chal_recon_subdomain_exposure",
    slug: "passive-recon-cloud-leak",
    title: "Shadow Asset: Cloud Staging Leak",
    category: "reconnaissance",
    difficulty: "easy",
    description:
      "During an external adversary simulation against an enterprise target, intelligence suggests an unindexed staging subdomain was inadvertently configured with public bucket access and debug metadata.",
    objective:
      "Utilize Certificate Transparency logs and DNS enumeration syntax to identify the exposed staging API host and retrieve the operational telemetry flag.",
    instructions:
      "1. Target enterprise root domain: `target-corp.internal`.\n2. Cross-reference subdomains: `api`, `auth`, `portal`, `staging-vault-v2`.\n3. Inspect the staging asset at `https://staging-vault-v2.target-corp.internal/env.json`.\n4. Extract the active runtime secret flag.",
    hints: [
      {
        id: "h_recon_1",
        order: 1,
        content: "Look for patterns matching staging or dev environments in subdomain wordlists.",
        costXP: 10,
      },
      {
        id: "h_recon_2",
        order: 2,
        content: "Common misconfigured metadata endpoints include `/env.json`, `/.env`, and `/actuator/env`.",
        costXP: 20,
      },
    ],
    explanation:
      "Shadow IT and staging environments frequently bypass production CI/CD security controls and WAF protections. When developers deploy debug or staging builds to public subdomains without access controls, environment variables containing API keys, database credentials, and internal tokens are exposed.",
    remediation:
      "1. Implement strict automated asset inventory and DNS record auditing.\n2. Ensure staging environments require mutual TLS or VPN/SSO authentication.\n3. Strip all environment inspection endpoints from deployed artifacts.",
    points: 125,
    estimatedMinutes: 15,
    tags: ["OSINT", "Reconnaissance", "DNS", "Asset Discovery", "Cloud"],
    author: "ReconFalcon",
    solvesCount: 412,
    acceptanceRate: 84.1,
    targetType: "flag",
    createdAt: "2026-01-18T00:00:00.000Z",
    updatedAt: "2026-02-02T00:00:00.000Z",
    expectedFlag: "HACKARENA{st4g1ng_sSubd0m41n_unm4sk3d_2026}",
    exactFlag: "HACKARENA{st4g1ng_sSubd0m41n_unm4sk3d_2026}",
  },
  {
    id: "chal_xor_repeating_key",
    slug: "repeating-key-xor-cipher",
    title: "Entropy Matrix: Repeating XOR",
    category: "cryptography",
    difficulty: "medium",
    description:
      "An intercept from an adversary's command-and-control beacon yielded a hex-encoded cipher string. Intelligence indicates the traffic is encrypted using a cyclical repeating-key XOR with a 4-byte key.",
    objective:
      "Deduce key length using normalized Hamming distance, perform single-byte frequency analysis on transposed blocks, and recover the plaintext flag.",
    instructions:
      "1. Ciphertext (Hex): `1b37373331363f78151b7f2b783431333d78397828372d363c78373e783a393b3736`.\n2. Divide the ciphertext into key-sized chunks (KEYSIZE = 4).\n3. Transpose chunks and solve each single-byte XOR against standard English letter frequencies (ETAOIN SHRDLU).\n4. Assemble decrypted plaintext and submit flag.",
    hints: [
      {
        id: "h_xor_1",
        order: 1,
        content: "Use Index of Coincidence or Hamming distance across guessed key sizes from 2 to 8.",
        costXP: 25,
      },
      {
        id: "h_xor_2",
        order: 2,
        content: "The 4-byte encryption key is an ASCII word: `KEY4`.",
        costXP: 45,
      },
    ],
    explanation:
      "Repeating-key XOR does not provide cryptographic security because the key repeats cyclically across blocks. When the key length $k$ is determined (via Kasiski examination or Hamming distance), the problem reduces to $k$ independent single-byte XOR ciphers that can be solved via frequency analysis.",
    remediation:
      "1. Never use custom XOR or rolling-key ciphers for confidentiality.\n2. Use authenticated modern symmetric ciphers such as AES-256-GCM or ChaCha20-Poly1305.\n3. Ensure cryptographic keys are generated with CSPRNGs and never reused.",
    points: 250,
    estimatedMinutes: 30,
    tags: ["XOR", "Frequency Analysis", "Cryptography", "Hamming Distance"],
    author: "CipherKnight",
    solvesCount: 189,
    acceptanceRate: 52.1,
    targetType: "flag",
    createdAt: "2026-01-20T00:00:00.000Z",
    updatedAt: "2026-02-04T00:00:00.000Z",
    expectedFlag: "HACKARENA{x0r_fr3qu3ncy_4n4lys1s_m4st3r}",
    exactFlag: "HACKARENA{x0r_fr3qu3ncy_4n4lys1s_m4st3r}",
  },
  {
    id: "chal_pcap_dns_exfil",
    slug: "covert-dns-tunneling",
    title: "Silent Signal: DNS Exfiltration",
    category: "network_security",
    difficulty: "medium",
    description:
      "Suspicious outbound DNS query volume was captured over a 15-minute window. An attacker encoded sensitive document segments into subdomains of an attacker-controlled authoritative name server.",
    objective:
      "Dissect the packet capture, extract encoded subdomain strings from DNS query queries, reassemble in chronological order, and decode the exfiltrated flag.",
    instructions:
      "1. Analyze DNS traffic: Look for repetitive subdomains querying `*.covert.corp.internal`.\n2. Filter query records using Wireshark filter: `dns.flags.response == 0 && dns.qry.name contains \"covert\"`.\n3. Extract the Base32/Hex encoded payloads from label prefixes.\n4. Concatenate and decode the payload string.",
    hints: [
      {
        id: "h_for_1",
        order: 1,
        content: "Use `tshark -r capture.pcap -T fields -e dns.qry.name` and sort by query timestamp.",
        costXP: 20,
      },
      {
        id: "h_for_2",
        order: 2,
        content: "Subdomains follow chunk sequence format `seq1.payload...seqN.payload`.",
        costXP: 35,
      },
    ],
    explanation:
      "DNS tunneling abuses the hierarchical, recursive nature of DNS to establish covert command-and-control channels or exfiltrate data past perimeter firewalls that allow unrestricted outbound UDP port 53 traffic to external resolvers.",
    remediation:
      "1. Route all internal DNS queries through recursive DNS resolvers with response policy zones (RPZ).\n2. Employ DNS anomaly detection algorithms that flag high entropy in query names and unusual query rates.\n3. Block direct outbound UDP/TCP port 53 traffic from internal endpoints.",
    points: 225,
    estimatedMinutes: 25,
    tags: ["PCAP", "Wireshark", "DNS Tunneling", "Network Security", "Tshark"],
    author: "TraceRouter",
    solvesCount: 265,
    acceptanceRate: 67.5,
    targetType: "flag",
    createdAt: "2026-02-01T00:00:00.000Z",
    updatedAt: "2026-02-12T00:00:00.000Z",
    expectedFlag: "HACKARENA{dns_tunn3l_b34c0n_3xf1ltr4t10n}",
    exactFlag: "HACKARENA{dns_tunn3l_b34c0n_3xf1ltr4t10n}",
  },
  {
    id: "chal_forensics_memory_dump",
    slug: "memory-forensics-process-injection",
    title: "Ghost in the RAM: Process Injection",
    category: "digital_forensics",
    difficulty: "hard",
    description:
      "A compromised workstation memory dump (`memdump.raw`) was acquired following an EDR alert. A malicious DLL was reflective-injected into a legitimate `svchost.exe` process to maintain in-memory residency.",
    objective:
      "Analyze the memory image using Volatility 3, identify the rogue injected process PID, locate the unmapped memory region with RWX permissions, and extract the encrypted payload flag.",
    instructions:
      "1. Run `vol -f memdump.raw windows.malfind` to locate memory regions with `PAGE_EXECUTE_READWRITE` permissions.\n2. Isolate process PID `3820` (masquerading `svchost.exe`).\n3. Dump the memory VAD region: `vol -f memdump.raw windows.dumpfiles --pid 3820 --virtaddr 0x0000021b`.\n4. Extract strings from dumped binary blob to discover the embedded flag.",
    hints: [
      {
        id: "h_mem_1",
        order: 1,
        content: "Look for MZ header signatures (`4D 5A`) in memory blocks not backed by disk files.",
        costXP: 30,
      },
      {
        id: "h_mem_2",
        order: 2,
        content: "Check parent process IDs: svchost.exe should always have services.exe as its parent.",
        costXP: 50,
      },
    ],
    explanation:
      "Reflective DLL injection allows an attacker to load a library directly from host memory without storing it on disk or invoking Windows loader APIs (`LoadLibrary`), bypassing traditional disk-based antivirus scans and file integrity monitors.",
    remediation:
      "1. Enable Kernel-mode Code Integrity (HVCI) and Credential Guard.\n2. Configure EDR agents with memory inspection rules targeting `VirtualAllocEx` and `WriteProcessMemory`.\n3. Monitor for unbacked executable memory pages.",
    points: 350,
    estimatedMinutes: 40,
    tags: ["Volatility", "Memory Forensics", "Process Injection", "Malfind"],
    author: "RAMSleuth",
    solvesCount: 112,
    acceptanceRate: 38.2,
    targetType: "flag",
    createdAt: "2026-02-03T00:00:00.000Z",
    updatedAt: "2026-02-15T00:00:00.000Z",
    expectedFlag: "HACKARENA{m3m0ry_v4d_1nj3ct10n_d3t3ct3d}",
    exactFlag: "HACKARENA{m3m0ry_v4d_1nj3ct10n_d3t3ct3d}",
  },
  {
    id: "chal_linux_suid_privesc",
    slug: "linux-suid-wildcard-injection",
    title: "Root Vector: Wildcard Tar SUID",
    category: "linux_security",
    difficulty: "medium",
    description:
      "A developer configured a scheduled backup utility with SUID root permissions (`/usr/local/bin/backup_service`) that executes `tar -czf /backups/archive.tgz *` inside an unprivileged user-writable directory.",
    objective:
      "Exploit Unix shell wildcard expansion (`*`) to pass malicious checkpoint action arguments to `tar`, execute a root command shell, and read `/root/flag.txt`.",
    instructions:
      "1. Inspect the binary: `find / -perm -4000 2>/dev/null` identifies `/usr/local/bin/backup_service`.\n2. Recognize that `tar` interprets filename arguments starting with `--` as command-line flags.\n3. Create checkpoint trigger files:\n   - `touch -- '--checkpoint=1'`\n   - `touch -- '--checkpoint-action=exec=sh payload.sh'`\n4. Write privilege escalation script `payload.sh` and execute the backup service to capture the root flag.",
    hints: [
      {
        id: "h_linux_1",
        order: 1,
        content: "Research GTFOBins documentation for `tar` wildcard injection techniques.",
        costXP: 25,
      },
    ],
    explanation:
      "When a shell expands a wildcard `*`, filenames starting with dashes are passed as arguments to the receiving program. In GNU `tar`, the `--checkpoint-action=exec=COMMAND` flag executes arbitrary shell commands under the privileges of the running binary (UID 0 when SUID).",
    remediation:
      "1. Avoid wildcard expansions in privileged scripts (`tar -czf archive.tgz ./file1 ./file2` or use explicit paths).\n2. Use `--` before wildcards to signal the end of command-line options.\n3. Never set SUID bits on shell wrappers or scripts.",
    points: 275,
    estimatedMinutes: 25,
    tags: ["Linux", "Privilege Escalation", "SUID", "GTFOBins", "Wildcards"],
    author: "RootHunter",
    solvesCount: 204,
    acceptanceRate: 59.4,
    targetType: "flag",
    createdAt: "2026-02-06T00:00:00.000Z",
    updatedAt: "2026-02-16T00:00:00.000Z",
    expectedFlag: "HACKARENA{w1ldc4rd_t4r_pr1v3sc_succ3ss}",
    exactFlag: "HACKARENA{w1ldc4rd_t4r_pr1v3sc_succ3ss}",
  },
  {
    id: "chal_ctf_pwn_ret2win",
    slug: "stack-pivot-ret2win",
    title: "Stack Crusher: Ret2Win",
    category: "ctf",
    difficulty: "expert",
    description:
      "A compiled x86_64 ELF binary provides a user feedback form using insecure `gets()` on a stack-allocated buffer without canary protections. Hijack the return instruction pointer (RIP) to redirect execution to the uncalled `win()` function at `0x004011f6`.",
    objective:
      "Calculate buffer offset to saved RIP (72 bytes), account for 16-byte stack alignment requirements, construct the payload chain, and execute the win function to claim the flag.",
    instructions:
      "1. Analyze binary protections: `checksec --file=chall` (NX Enabled, No PIE, No Stack Canary).\n2. Disassemble `main` and `win`: Note that `win()` address is `0x004011f6`.\n3. Find RIP offset: Buffer length is 64 bytes + 8 bytes saved RBP = 72 bytes offset.\n4. Build payload with alignment gadget (`ret` gadget at `0x0040101a`):\n   `payload = b'A' * 72 + p64(0x0040101a) + p64(0x004011f6)`.\n5. Dispatch payload and read the terminal flag.",
    hints: [
      {
        id: "h_ctf_1",
        order: 1,
        content: "If the program crashes on `movaps` inside `printf` / `system`, add a single `ret` gadget before `win()` to restore 16-byte stack alignment.",
        costXP: 40,
      },
    ],
    explanation:
      "The absence of stack canaries allows user input overflowing a buffer to overwrite the stored Return Address on the call stack. When the function returns, the CPU pops the attacker-supplied address into the Instruction Pointer (RIP), hijacking execution flow.",
    remediation:
      "1. Compile binaries with stack protection enabled (`-fstack-protector-all` or `-fstack-protector-strong`).\n2. Enable Position Independent Executables (PIE / ASLR) with `-fPIE -pie`.\n3. Replace unsafe C library functions (`gets`, `strcpy`, `sprintf`) with bounded equivalents (`fgets`, `strncpy`, `snprintf`).",
    points: 450,
    estimatedMinutes: 45,
    tags: ["Pwn", "x86_64", "Buffer Overflow", "Ret2Win", "Stack Alignment", "CTF"],
    author: "Ret0xBuff",
    solvesCount: 94,
    acceptanceRate: 31.6,
    targetType: "flag",
    createdAt: "2026-02-08T00:00:00.000Z",
    updatedAt: "2026-02-18T00:00:00.000Z",
    expectedFlag: "HACKARENA{r3t2w1n_st4ck_0v3rwr1t3_x86_64}",
    exactFlag: "HACKARENA{r3t2w1n_st4ck_0v3rwr1t3_x86_64}",
  },
];

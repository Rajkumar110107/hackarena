import { CHALLENGES_DATABASE } from "@/data/challenges";
import { LABS_DATABASE } from "@/data/labs";
import { CategoryProgress, SolvedItemRecord, UserProgress } from "@/types";
import { GamificationEngine } from "../gamification/gamification-engine";
import { SupabaseClient } from "@supabase/supabase-js";

export class ProgressEngine {
  private static dynamicSolvesRegistry = new Map<string, SolvedItemRecord[]>();

  /**
   * Async server-side persistence method connecting to public.user_progress.
   */
  public static async getUserProgressAsync(
    supabase: SupabaseClient,
    userId: string
  ): Promise<UserProgress> {
    try {
      // 1. Fetch user progress from Supabase public.user_progress
      const { data: dbProgress, error: progressErr } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle();

      // 2. Fetch user profile from public.profiles
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      const username = profile?.username || profile?.display_name || "arena_operative";
      const displayName = profile?.display_name || username;
      const email = profile?.email || "operative@hackarena.dev";
      const bio = profile?.bio || "Ethical Hacker & WebSecLab Explorer.";

      if (!progressErr && dbProgress) {
        const solvedChallenges: SolvedItemRecord[] = Array.isArray(dbProgress.solved_challenges)
          ? dbProgress.solved_challenges
          : [];
        const completedLabs: SolvedItemRecord[] = Array.isArray(dbProgress.completed_labs)
          ? dbProgress.completed_labs
          : [];

        const totalXP = Number(dbProgress.total_xp || 0);
        const currentStreakDays = Number(dbProgress.current_streak_days || 0);
        const longestStreakDays = Number(dbProgress.longest_streak_days || currentStreakDays);

        const totalSolves = solvedChallenges.length + completedLabs.length;
        const totalAttempts =
          solvedChallenges.reduce((acc, s) => acc + Math.max(1, s.attemptsCount || 1), 0) +
          completedLabs.reduce((acc, l) => acc + Math.max(1, l.attemptsCount || 1), 0);
        const accuracy =
          totalAttempts > 0 ? Math.min(100, Math.round((totalSolves / totalAttempts) * 100)) : 100;

        const rankInfo = GamificationEngine.calculateRank(totalXP);

        const badges = GamificationEngine.evaluateBadges({
          solvesCount: solvedChallenges.length,
          webSolvesCount:
            solvedChallenges.filter((s) => s.category === "web_security").length +
            completedLabs.filter((l) =>
              ["xss", "sql_injection", "authentication", "access_control", "api_security", "security_headers"].includes(l.category)
            ).length,
          reconSolvesCount: solvedChallenges.filter((s) => s.category === "reconnaissance").length,
          cryptoSolvesCount: solvedChallenges.filter((s) => s.category === "cryptography").length,
          forensicsSolvesCount: solvedChallenges.filter((s) => s.category === "digital_forensics").length,
          pwnSolvesCount: solvedChallenges.filter((s) => s.category === "ctf" || s.category === "linux_security").length,
          completedLabsCount: completedLabs.length,
          sqliLabsCount: completedLabs.filter((l) => l.category === "sql_injection").length,
          streakDays: currentStreakDays,
          totalXP,
        });

        const categoryProgress = this.calculateCategoryProgress(solvedChallenges, completedLabs);

        return {
          userId,
          username,
          displayName,
          email,
          bio,
          joinDate: profile?.created_at || new Date().toISOString(),
          rankInfo,
          totalXP,
          currentStreakDays,
          longestStreakDays,
          accuracy,
          lastActiveTimestamp: dbProgress.updated_at || new Date().toISOString(),
          solvedChallenges,
          completedLabs,
          badges,
          categoryProgress,
          recentXPEvents: [],
        };
      }
    } catch {
      // Fallback gracefully on query exception
    }

    // Fallback to standard in-memory snapshot
    return this.getUserProgress(userId);
  }

  /**
   * Async server-side solve recorder persisting solves to public.user_progress.
   */
  public static async recordSolveAsync(
    supabase: SupabaseClient,
    userId: string,
    record: SolvedItemRecord
  ): Promise<{ readonly success: boolean; readonly isFirstSolve: boolean; readonly xpAwarded: number }> {
    try {
      const currentProgress = await this.getUserProgressAsync(supabase, userId);
      const isChallenge = record.type === "challenge";

      const existingSolves = isChallenge
        ? currentProgress.solvedChallenges
        : currentProgress.completedLabs;

      const alreadySolved = existingSolves.some((s) => s.id === record.id);
      if (alreadySolved) {
        return {
          success: true,
          isFirstSolve: false,
          xpAwarded: 0,
        };
      }

      // First solve event: append to solved list and recalculate XP
      const solveEvent: SolvedItemRecord = {
        ...record,
        solvedAt: new Date().toISOString(),
      };

      const updatedChallenges = isChallenge
        ? [...currentProgress.solvedChallenges, solveEvent]
        : currentProgress.solvedChallenges;

      const updatedLabs = !isChallenge
        ? [...currentProgress.completedLabs, solveEvent]
        : currentProgress.completedLabs;

      const newTotalXP = currentProgress.totalXP + record.xpEarned;
      const rankInfo = GamificationEngine.calculateRank(newTotalXP);

      const badges = GamificationEngine.evaluateBadges({
        solvesCount: updatedChallenges.length,
        webSolvesCount:
          updatedChallenges.filter((s) => s.category === "web_security").length +
          updatedLabs.filter((l) =>
            ["xss", "sql_injection", "authentication", "access_control", "api_security", "security_headers"].includes(l.category)
          ).length,
        reconSolvesCount: updatedChallenges.filter((s) => s.category === "reconnaissance").length,
        cryptoSolvesCount: updatedChallenges.filter((s) => s.category === "cryptography").length,
        forensicsSolvesCount: updatedChallenges.filter((s) => s.category === "digital_forensics").length,
        pwnSolvesCount: updatedChallenges.filter((s) => s.category === "ctf" || s.category === "linux_security").length,
        completedLabsCount: updatedLabs.length,
        sqliLabsCount: updatedLabs.filter((l) => l.category === "sql_injection").length,
        streakDays: currentProgress.currentStreakDays,
        totalXP: newTotalXP,
      });

      // Upsert to public.user_progress table
      await supabase.from("user_progress").upsert(
        {
          user_id: userId,
          total_xp: newTotalXP,
          level: rankInfo.level,
          current_rank: rankInfo.currentRank,
          current_streak_days: currentProgress.currentStreakDays,
          longest_streak_days: currentProgress.longestStreakDays,
          solved_challenges: updatedChallenges,
          completed_labs: updatedLabs,
          unlocked_badges: badges,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

      return {
        success: true,
        isFirstSolve: true,
        xpAwarded: record.xpEarned,
      };
    } catch {
      // Record in memory if database write fails
      return this.recordSolve(record, userId);
    }
  }

  /**
   * Records a verified solve event in memory (fallback).
   */
  public static recordSolve(
    record: SolvedItemRecord,
    userId = "usr_current"
  ): { readonly success: boolean; readonly isFirstSolve: boolean; readonly xpAwarded: number } {
    let userSolves = this.dynamicSolvesRegistry.get(userId);
    if (!userSolves) {
      userSolves = [];
      this.dynamicSolvesRegistry.set(userId, userSolves);
    }

    const existing = userSolves.find((s) => s.id === record.id);
    if (existing) {
      return {
        success: true,
        isFirstSolve: false,
        xpAwarded: 0,
      };
    }

    userSolves.push({
      ...record,
      solvedAt: new Date().toISOString(),
    });

    return {
      success: true,
      isFirstSolve: true,
      xpAwarded: record.xpEarned,
    };
  }

  /**
   * Synchronous fallback snapshot generator.
   */
  public static getUserProgress(userId = "usr_current"): UserProgress {
    const baseSolvedChallenges: SolvedItemRecord[] = [
      {
        id: "chal_jwt_alg_none",
        type: "challenge",
        title: "Alg: None Identity Forgery",
        category: "web_security",
        xpEarned: 150,
        solvedAt: "2026-02-16T14:20:00.000Z",
        attemptsCount: 2,
      },
      {
        id: "chal_pcap_dns_exfil",
        type: "challenge",
        title: "Silent Signal: DNS Exfiltration",
        category: "network_security",
        xpEarned: 225,
        solvedAt: "2026-02-17T09:15:00.000Z",
        attemptsCount: 1,
      },
      {
        id: "chal_xor_repeating_key",
        type: "challenge",
        title: "Entropy Matrix: Repeating XOR",
        category: "cryptography",
        xpEarned: 250,
        solvedAt: "2026-02-17T18:30:00.000Z",
        attemptsCount: 2,
      },
      {
        id: "chal_recon_subdomain_exposure",
        type: "challenge",
        title: "Shadow Asset: Cloud Staging Leak",
        category: "reconnaissance",
        xpEarned: 125,
        solvedAt: "2026-02-18T08:10:00.000Z",
        attemptsCount: 1,
      },
    ];

    const baseCompletedLabs: SolvedItemRecord[] = [
      {
        id: "lab_sqli_union_auth",
        type: "lab",
        title: "SQLi Union Exploitation & Credential Extraction",
        category: "sql_injection",
        xpEarned: 200,
        solvedAt: "2026-02-18T11:45:00.000Z",
        attemptsCount: 3,
      },
      {
        id: "lab_idor_api_harvest",
        type: "lab",
        title: "Access Control: IDOR Tenant Document Harvesting",
        category: "access_control",
        xpEarned: 200,
        solvedAt: "2026-02-18T16:20:00.000Z",
        attemptsCount: 1,
      },
      {
        id: "lab_reflected_xss",
        type: "lab",
        title: "Reflected XSS: Search Portal Context Escaping",
        category: "xss",
        xpEarned: 175,
        solvedAt: "2026-02-18T20:15:00.000Z",
        attemptsCount: 2,
      },
    ];

    const dynamicSolves = this.dynamicSolvesRegistry.get(userId) || [];
    const solvedChallengeMap = new Map<string, SolvedItemRecord>();
    for (const c of baseSolvedChallenges) solvedChallengeMap.set(c.id, c);
    for (const d of dynamicSolves.filter((s) => s.type === "challenge")) solvedChallengeMap.set(d.id, d);

    const completedLabMap = new Map<string, SolvedItemRecord>();
    for (const l of baseCompletedLabs) completedLabMap.set(l.id, l);
    for (const d of dynamicSolves.filter((s) => s.type === "lab")) completedLabMap.set(d.id, d);

    const solvedChallenges = Array.from(solvedChallengeMap.values());
    const completedLabs = Array.from(completedLabMap.values());

    const totalXP =
      solvedChallenges.reduce((acc, s) => acc + s.xpEarned, 0) +
      completedLabs.reduce((acc, l) => acc + l.xpEarned, 0) +
      150;

    const totalSolves = solvedChallenges.length + completedLabs.length;
    const totalAttempts =
      solvedChallenges.reduce((acc, s) => acc + Math.max(1, s.attemptsCount || 1), 0) +
      completedLabs.reduce((acc, l) => acc + Math.max(1, l.attemptsCount || 1), 0);
    const accuracy =
      totalAttempts > 0 ? Math.min(100, Math.round((totalSolves / totalAttempts) * 100)) : 100;

    const rankInfo = GamificationEngine.calculateRank(totalXP);

    const badges = GamificationEngine.evaluateBadges({
      solvesCount: solvedChallenges.length,
      webSolvesCount:
        solvedChallenges.filter((s) => s.category === "web_security").length +
        completedLabs.filter((l) =>
          ["xss", "sql_injection", "authentication", "access_control", "api_security", "security_headers"].includes(l.category)
        ).length,
      reconSolvesCount: solvedChallenges.filter((s) => s.category === "reconnaissance").length,
      cryptoSolvesCount: solvedChallenges.filter((s) => s.category === "cryptography").length,
      forensicsSolvesCount: solvedChallenges.filter((s) => s.category === "digital_forensics").length,
      pwnSolvesCount: solvedChallenges.filter((s) => s.category === "ctf" || s.category === "linux_security").length,
      completedLabsCount: completedLabs.length,
      sqliLabsCount: completedLabs.filter((l) => l.category === "sql_injection").length,
      streakDays: 7,
      totalXP,
    });

    const categoryProgress = this.calculateCategoryProgress(solvedChallenges, completedLabs);

    return {
      userId,
      username: "arena_operative",
      displayName: "Arena Operative",
      email: "operative@hackarena.dev",
      bio: "Ethical Hacker & WebSecLab Explorer.",
      joinDate: "2026-02-01T00:00:00.000Z",
      rankInfo,
      totalXP,
      currentStreakDays: 7,
      longestStreakDays: 12,
      accuracy,
      lastActiveTimestamp: new Date().toISOString(),
      solvedChallenges,
      completedLabs,
      badges,
      categoryProgress,
      recentXPEvents: [],
    };
  }

  private static calculateCategoryProgress(
    solvedChallenges: readonly SolvedItemRecord[],
    completedLabs: readonly SolvedItemRecord[]
  ): readonly CategoryProgress[] {
    const categories: Array<{ id: string; name: string }> = [
      { id: "web_security", name: "Web Security" },
      { id: "reconnaissance", name: "Reconnaissance" },
      { id: "cryptography", name: "Cryptography" },
      { id: "network_security", name: "Network Security" },
      { id: "digital_forensics", name: "Digital Forensics" },
      { id: "linux_security", name: "Linux Security" },
      { id: "ctf", name: "CTF Challenges" },
      { id: "sql_injection", name: "SQL Injection Labs" },
      { id: "xss", name: "XSS Labs" },
      { id: "authentication", name: "Authentication Labs" },
      { id: "access_control", name: "Access Control Labs" },
      { id: "security_headers", name: "Security Headers Labs" },
      { id: "api_security", name: "API Security Labs" },
    ];

    return categories.map((cat) => {
      const challengeTotal = CHALLENGES_DATABASE.filter((c) => c.category === cat.id).length;
      const labTotal = LABS_DATABASE.filter((l) => l.category === cat.id).length;
      const totalCount = Math.max(1, challengeTotal + labTotal);

      const solvedChal = solvedChallenges.filter((s) => s.category === cat.id);
      const solvedLab = completedLabs.filter((l) => l.category === cat.id);
      const solvedCount = solvedChal.length + solvedLab.length;

      const totalXPEarned =
        solvedChal.reduce((sum, c) => sum + c.xpEarned, 0) +
        solvedLab.reduce((sum, l) => sum + l.xpEarned, 0);

      const percentage = Math.min(100, Math.round((solvedCount / totalCount) * 100));

      return {
        category: cat.id as CategoryProgress["category"],
        solvedCount,
        totalCount,
        totalXPEarned,
        percentage,
      };
    });
  }
}

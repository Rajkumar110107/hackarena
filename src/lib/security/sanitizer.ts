/**
 * Security Sanitization Utilities for HackArena
 * Protects against XSS injection when displaying inputs, normalizes flags,
 * and ensures safe data processing.
 */

export class SecuritySanitizer {
  /**
   * Strips HTML tags and script elements from user-supplied strings.
   */
  public static sanitizeString(input: unknown): string {
    if (typeof input !== "string") {
      return "";
    }
    return input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;")
      .trim();
  }

  /**
   * Normalizes flag submission (removes trailing spaces, newlines, zero-width chars).
   */
  public static normalizeFlag(flag: string): string {
    if (!flag) return "";
    return flag
      .replace(/[\u200B-\u200D\uFEFF]/g, "") // Zero-width spaces
      .trim();
  }

  /**
   * Sanitizes generic record parameters.
   */
  public static sanitizeParams(
    params: Record<string, unknown> | undefined
  ): Record<string, string> {
    if (!params || typeof params !== "object") return {};
    const sanitized: Record<string, string> = {};
    for (const [key, val] of Object.entries(params)) {
      if (typeof val === "string") {
        sanitized[this.sanitizeString(key)] = val.trim();
      } else if (typeof val === "number" || typeof val === "boolean") {
        sanitized[this.sanitizeString(key)] = String(val);
      }
    }
    return sanitized;
  }
}

import { MentorPromptBuilder, SystemPromptContext } from "./prompt-templates";

export interface AIProviderResult {
  readonly text: string;
  readonly model: string;
  readonly provider: "gemini" | "openai";
}

export class GenerativeAIProvider {
  private static readonly DEFAULT_TIMEOUT_MS = 8000;

  /**
   * Evaluates if a live external Generative AI provider key is configured.
   */
  public static isConfigured(): boolean {
    const key =
      process.env.GEMINI_API_KEY ||
      process.env.AI_MENTOR_API_KEY ||
      process.env.OPENAI_API_KEY;
    return Boolean(key && key.trim().length > 0 && !key.includes("placeholder"));
  }

  /**
   * Dispatches the structured prompt to the active external Generative AI provider.
   */
  public static async generateGuidance(ctx: SystemPromptContext): Promise<AIProviderResult> {
    const geminiKey = process.env.GEMINI_API_KEY || process.env.AI_MENTOR_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (geminiKey && !geminiKey.includes("placeholder")) {
      return this.callGeminiApi(geminiKey, ctx);
    }

    if (openaiKey && !openaiKey.includes("placeholder")) {
      return this.callOpenAIApi(openaiKey, ctx);
    }

    throw new Error("NO_API_KEY_CONFIGURED");
  }

  /**
   * Calls Google Gemini REST API.
   */
  private static async callGeminiApi(
    apiKey: string,
    ctx: SystemPromptContext
  ): Promise<AIProviderResult> {
    const model = process.env.AI_MENTOR_MODEL || "gemini-1.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`;

    const systemInstruction = MentorPromptBuilder.getSystemInstruction();
    const userPrompt = MentorPromptBuilder.buildUserPrompt(ctx);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.DEFAULT_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: userPrompt }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 1024,
            topP: 0.95,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(`GEMINI_API_ERROR_${response.status}: ${errorText.slice(0, 150)}`);
      }

      const json = await response.json();
      const candidate = json.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!candidate || typeof candidate !== "string") {
        throw new Error("GEMINI_EMPTY_RESPONSE");
      }

      return {
        text: candidate,
        model,
        provider: "gemini",
      };
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  /**
   * Calls OpenAI / OpenAI-compatible API.
   */
  private static async callOpenAIApi(
    apiKey: string,
    ctx: SystemPromptContext
  ): Promise<AIProviderResult> {
    const model = process.env.AI_MENTOR_MODEL || "gpt-4o-mini";
    const url = "https://api.openai.com/v1/chat/completions";

    const systemInstruction = MentorPromptBuilder.getSystemInstruction();
    const userPrompt = MentorPromptBuilder.buildUserPrompt(ctx);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.DEFAULT_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.4,
          max_tokens: 1024,
        }),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        throw new Error(`OPENAI_API_ERROR_${response.status}`);
      }

      const json = await response.json();
      const content = json.choices?.[0]?.message?.content;

      if (!content || typeof content !== "string") {
        throw new Error("OPENAI_EMPTY_RESPONSE");
      }

      return {
        text: content,
        model,
        provider: "openai",
      };
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }
}

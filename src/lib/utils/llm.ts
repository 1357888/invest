const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

function getApiKey(): string {
  const key = process.env.GROQ_API_KEY;
  if (!key || key === "YOUR_GROQ_API_KEY_HERE") {
    throw new Error("GROQ_API_KEY is not set in .env.local — get one free at https://console.groq.com/keys");
  }
  return key.trim();
}

/** Wait for a given number of milliseconds */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Call Groq (Llama 3.3 70B) with automatic retry on rate-limit errors.
 * Uses OpenAI-compatible API — no extra dependencies needed.
 */
export async function callLLM(
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number = 2000
): Promise<string> {
  for (const [attempt, maxRetries] of Array.from({ length: 6 }).map((_, i) => [i, 5])) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

    try {
      const res = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getApiKey()}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt + "\n\nIMPORTANT: Return ONLY valid JSON. No markdown, no extra text, no comments. Just the raw JSON object." },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.3,
          max_tokens: maxTokens,
          response_format: { type: "json_object" },
        }),
      });
      clearTimeout(timeoutId);

      if (res.status === 429) {
        if (attempt < maxRetries) {
          const retryAfter = res.headers.get("retry-after");
          // Cap delay at 10 seconds (10000ms) to prevent massive freezes
          const parsedDelay = retryAfter ? parseFloat(retryAfter) : 8;
          const delayMs = Math.min(
            parsedDelay > 100 ? parsedDelay : parsedDelay * 1000, // Handle both seconds & ms
            10000
          );
          console.log(`[LLM] Rate limited. Waiting ${(delayMs / 1000).toFixed(1)}s...`);
          await sleep(delayMs);
          continue;
        }
        throw new Error("Rate limit exceeded. Please wait a moment and try again.");
      }

      if (!res.ok) {
        const errorBody = await res.text();
        throw new Error(`Groq API error (${res.status}): ${errorBody}`);
      }

      const data = await res.json();
      return data.choices[0].message.content;
    } catch (error: unknown) {
      clearTimeout(timeoutId);
      if (attempt < maxRetries && (error as Error).message?.includes("429")) {
        await sleep(10000);
        continue;
      }
      throw error;
    }
  }

  throw new Error("Max retries exceeded for LLM call");
}

export function parseJSON<T>(text: string): T {
  // Strip markdown code fences if present
  let cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();

  // Try parsing directly first
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // Fall through to extraction
  }

  // Try to extract JSON object from the text
  const startIdx = cleaned.indexOf("{");
  const endIdx = cleaned.lastIndexOf("}");
  if (startIdx !== -1 && endIdx > startIdx) {
    cleaned = cleaned.substring(startIdx, endIdx + 1);
    try {
      return JSON.parse(cleaned) as T;
    } catch {
      // Fall through
    }
  }

  // Fix common issues: trailing commas before } or ]
  cleaned = cleaned
    .replace(/,\s*}/g, "}")
    .replace(/,\s*]/g, "]");

  // Fix unescaped newlines inside strings
  cleaned = cleaned.replace(/(?<=:\s*"[^"]*)\n([^"]*")/g, "\\n$1");

  return JSON.parse(cleaned) as T;
}

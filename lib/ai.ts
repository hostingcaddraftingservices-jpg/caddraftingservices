import "server-only";
import type { z } from "zod";
import { StoreError } from "@/lib/cms/store";

/* Google Gemini. Free key: aistudio.google.com/apikey. Set GEMINI_API_KEY in .env.local and in Vercel.
   On the free plan Google may use the texts to improve its products, so enquiries of customers are never sent. */

const key = process.env.GEMINI_API_KEY ?? "";
/** Models of the free plan. When one is busy or its free limit is reached, the next one is asked. */
const models = [...new Set([process.env.GEMINI_MODEL || "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"])];
/** Vercel stops the function after 60 seconds, so all attempts together stay below that. */
const TIME = 52_000;
const host = process.env.GEMINI_URL || "https://generativelanguage.googleapis.com/v1beta";
export const aiReady = Boolean(key);

export async function askAI<T>(prompt: string, answer: z.ZodType<T>): Promise<T> {
  if (!key) throw new StoreError("Add GEMINI_API_KEY to turn on the AI tools.", 503);
  let problem = "The AI did not answer. Try again.";
  const end = Date.now() + TIME;
  // Two rounds with a short break: a busy model is often free again after a few seconds.
  const skip = new Set<string>();
  for (const [i, model] of [...models, ...models].entries()) {
    if (skip.has(model)) continue;
    if (i === models.length) await new Promise((done) => setTimeout(done, 3000));
    const left = end - Date.now();
    if (left < 4000) break;
    let response: Response;
    try {
      response = await fetch(`${host}/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } }),
        signal: AbortSignal.timeout(Math.min(25_000, left)),
        cache: "no-store",
      });
    } catch {
      problem = "The AI took too long to answer. Try again.";
      continue;
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const reason = String(data?.error?.message ?? response.status).slice(0, 200);
      console.error(`[ai] ${model}: ${response.status} ${reason}`);
      // Only a busy server is worth a second try.
      if (response.status < 500) skip.add(model);
      if (response.status === 429) problem = "The free AI limit is reached. Wait a minute, or try again tomorrow.";
      else if (response.status === 503) problem = "Google's AI is very busy right now. Try again in a few minutes.";
      else if (response.status === 401 || response.status === 403 || /api key/i.test(reason)) throw new StoreError("The GEMINI_API_KEY is not accepted. Check the key.", 502);
      else problem = `The AI reported a problem: ${reason}`;
      continue;
    }
    const text = (data?.candidates?.[0]?.content?.parts ?? []).filter((p: { thought?: boolean }) => !p.thought).map((p: { text?: string }) => p.text ?? "").join("");
    try {
      return answer.parse(JSON.parse(text.replace(/^\s*```(?:json)?|```\s*$/g, "")));
    } catch {
      problem = "The answer of the AI could not be read. Try again.";
    }
  }
  throw new StoreError(problem, 502);
}
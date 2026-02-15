import Groq from "groq-sdk";
import { rahulPersona } from "../data/rahulPersona";
import { rahulKnowledge } from "../data/rahulKnowledge";
import { constructSystemPrompt } from "../prompts/digitalRahulSystem";
import { getMoodContext } from "../moodEngine";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

if (!apiKey) {
  console.error("🚨 CRITICAL ERROR: VITE_GROQ_API_KEY is missing.");
}

const groq = new Groq({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true
});

interface Message {
  role: "user" | "assistant" | "system" | "model";
  content: string;
}

/**
 * STREAM-SAFE Humanizer Layer
 * IMPORTANT:
 * - Does NOT aggressively trim or compress whitespace
 * - Prevents glued words during token streaming
 * - Removes only clear AI-isms
 */
/**
 * SAFE Humanizer — STREAM COMPATIBLE
 * Key Rule: NEVER modify spacing of partial tokens
 */
function humanizeChunk(text: string): string {
  if (!text) return text;

  // ONLY remove clear AI-isms (no spacing edits)
  return text
    .replace(/As an AI[^.]*\./gi, "")
    .replace(/As a language model[^.]*\./gi, "")
    .replace(/In conclusion[,:\-]*/gi, "")
    .replace(/Overall[,:\-]*/gi, "")
    .replace(/It is important to note that/gi, "");
}

/**
 * Human-like streaming WITHOUT corrupting tokens
 */
async function* streamWithPacing(stream: AsyncIterable<any>) {
  let buffer = ""; // Accumulate safely

  for await (const chunk of stream) {
    const raw = chunk.choices?.[0]?.delta?.content || "";
    if (!raw) continue;

    // DO NOT aggressively clean partial tokens
    const cleaned = humanizeChunk(raw);

    buffer += cleaned;

    // Natural typing delay (keeps realism)
    await new Promise((res) => setTimeout(res, 12 + Math.random() * 18));

    // Yield raw-safe chunk (no spacing mutation)
    yield cleaned;
  }
}


export const rahulService = {
  async *sendMessageStream(message: string, history: Message[] = []) {
    // 1. Role normalization (clean context, no role drift)
    const formattedHistory = history.map((msg) => ({
      role:
        msg.role === "assistant" || msg.role === "model"
          ? "assistant"
          : msg.role === "system"
          ? "system"
          : "user",
      content: msg.content,
    }));

    // 2. Use ACTUAL mood engine (not hardcoded time logic)
    const moodContext = getMoodContext(message);

    // 3. Construct dynamic personality system prompt
    const baseSystemPrompt = constructSystemPrompt(
      rahulPersona,
      rahulKnowledge,
      message
    );

    const dynamicSystemPrompt = `${baseSystemPrompt}

========================
REAL-TIME CONTEXT (MOOD)
========================
${moodContext}

RESPONSE RULES:
- Default: 2–4 lines
- Natural chat tone (not essay)
- Human > Perfect grammar
- No over-explaining unless asked
`;

    // 4. Stateless but personality-consistent message stack
    const messages = [
      { role: "system" as const, content: dynamicSystemPrompt },
      ...formattedHistory,
      { role: "user" as const, content: message },
    ];

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages,
        model: "llama-3.3-70b-versatile",

        /**
         * FINAL PERSONA-CLONE TUNING (VERY IMPORTANT)
         * Lower temperature = less cringe, less hallucination,
         * more stable "Rahul" personality
         */
        temperature: 0.35,      // ↓ Critical for realism (was 0.5)
        top_p: 0.7,             // More grounded vocabulary
        max_tokens: 110,        // Prevent essay mode
        presence_penalty: 0.15, // Slight conversational variation
        frequency_penalty: 0.15,
        stream: true,
      });

      // 5. Stream with pacing + safe humanizer
      yield* streamWithPacing(chatCompletion);
    } catch (error: any) {
      console.error("GROQ API ERROR:", error);

      if (error?.status === 401) {
        yield "Hmm something’s off with the API key.";
      } else if (error?.status === 429) {
        yield "Rate limit hit. Chill for a bit and try again.";
      } else {
        yield "Hmm… something glitched. It is what it is.";
      }
    }
  },
};

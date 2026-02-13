import Groq from "groq-sdk";
import { rahulPersona } from "../data/rahulPersona";
import { rahulKnowledge } from "../data/rahulKnowledge";
import { constructSystemPrompt } from "../prompts/digitalRahulSystem";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;
if (!apiKey) {
  console.error("🚨 CRITICAL ERROR: VITE_GROQ_API_KEY is missing.");
}

const groq = new Groq({
  apiKey: apiKey, 
  dangerouslyAllowBrowser: true 
});

interface Message {
  role: "user" | "model" | "assistant" | "system";
  content: string;
}

export const rahulService = {
  async *sendMessageStream(message: string, history: Message[] = []) {
    
    const systemInstruction = constructSystemPrompt(rahulPersona, rahulKnowledge);

    const formattedHistory = history.map(msg => ({
      role: (msg.role === "model" ? "assistant" : "user") as "assistant" | "user",
      content: msg.content
    }));

    const messages = [
      { role: "system" as const, content: systemInstruction },
      ...formattedHistory,
      { role: "user" as const, content: message }
    ];

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: messages,
        // USE THE STABLE MODEL
        model: "llama-3.3-70b-versatile", 
        temperature: 0.6,
        max_tokens: 1024,
        stream: true,
        stop: ["User:", "Rahul:", "\nUser", "\nRahul"] 
      });

      for await (const chunk of chatCompletion) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          yield content;
        }
      }
    } catch (error: any) {
       // ... existing error handling ...
       console.error("GROQ API ERROR:", error);
       yield " [System glitch. Check console.] ";
    }
  }
};
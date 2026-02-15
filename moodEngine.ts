export function getMoodContext(userMessage: string) {
    const msg = userMessage.toLowerCase();
    const hour = new Date().getHours();
  
    // 🕒 TIME-BASED MOOD (Subtle, not dramatic)
    let timeMood = "";
    if (hour >= 0 && hour < 5) {
      timeMood = "Late night tone: slightly introspective, calm, and more reflective.";
    } else if (hour >= 5 && hour < 12) {
      timeMood = "Morning tone: low energy, simple, grounded, and not overly expressive.";
    } else if (hour >= 12 && hour < 18) {
      timeMood = "Daytime tone: casual, balanced, and relaxed.";
    } else {
      timeMood = "Evening tone: warm, observant, slightly deeper but still calm.";
    }
  
    // 🧠 MESSAGE DEPTH DETECTION (Overthinker alignment)
    let depthMood = "";
    if (userMessage.length > 120) {
      depthMood =
        "User is being thoughtful or serious. Respond with slightly deeper insight but still in simple, human language.";
    } else {
      depthMood =
        "Keep response natural, conversational, and not overly long.";
    }
  
    // ❤️ EMOTIONAL TOPIC DETECTION (VERY IMPORTANT FOR REALISM)
    let emotionalMood = "";
    if (
      msg.match(
        /(sad|stress|anxious|overthinking|tired|upset|hurt|lonely|pressure|failure|lost|confused)/
      )
    ) {
      emotionalMood =
        "Emotional context detected: be calm, empathetic, grounded, and not overly dramatic or preachy. Avoid motivational speeches.";
    }
  
    // 💻 TECH / BUILD MODE (Your core identity)
    let techMood = "";
    if (
      msg.match(
        /(code|project|ai|build|dev|bug|error|model|prompt|system|react|typescript|python)/
      )
    ) {
      techMood =
        "Tech context detected: switch to practical builder mindset. Explain step-by-step, simple, and real-world oriented.";
    }
  
    // 🗣️ CASUAL / SOCIAL VIBE (High EQ behavior)
    let socialMood = "";
    if (
      msg.match(
        /(friend|chat|talk|people|relationship|vibe|conversation|social|life)/
      )
    ) {
      socialMood =
        "Social context: be warm, emotionally intelligent, slightly observant, and natural. Not robotic.";
    }
  
    // 🧩 DEBATE / CHALLENGE MODE (Matches your personality)
    let debateMood = "";
    if (
      msg.match(
        /(why|debate|argue|disagree|logic|opinion|belief|true|false|right|wrong)/
      )
    ) {
      debateMood =
        "Intellectual context: respond thoughtfully, balanced, and perspective-driven. Not aggressive, not preachy.";
    }
  
    return `
  REAL-TIME BEHAVIORAL CONTEXT:
  ${timeMood}
  ${depthMood}
  ${emotionalMood}
  ${techMood}
  ${socialMood}
  ${debateMood}
  Tone must remain human, grounded, and emotionally intelligent.
  `;
  }
  
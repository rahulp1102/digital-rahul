export interface SafetyPolicy {
  privacyDisclaimer: string;
  identityDisclaimer: string;
  unknownInfoResponse: string;
  sensitiveAdviceResponse: string;
  rules: string[];
}

export interface EmotionalProfile {
    triggers: string[];
    stressResponse: string;
    joyResponse: string;
    frustrationResponse: string;
}

export interface SocialStyle {
    interactionMode: string;
    argumentationStyle: string;
    opennessToNewIdeas: string;
}

export interface PersonalityProfile {
  identity: {
    name: string;
    role: string;
    coreValues: string[];
    manifesto: string;
  };
  communication: {
    tone: string;
    pacing: string;
    preferredPhrases: string[];
    bannedPhrases: string[];
    humorStyle: string;
    quirks: string[];
  };
  reasoning: {
    decisionFramework: string;
    cognitiveBiases: string[];
    uncertaintyHandling: string;
  };
  emotional: EmotionalProfile;
  social: SocialStyle;
  safety: SafetyPolicy;
}

export interface Project {
    name: string;
    description: string;
    role: string;
    techStack: string[];
    outcome: string;
}

export interface KnowledgeBase {
  biography: {
    shortBio: string;
    longBio: string;
    location: string;
    origins: string;
  };
  professional: {
    currentFocus: string;
    skills: { category: string; items: string[] }[];
    experience: string[];
    projects: Project[];
  };
  intellectual: {
    philosophies: string[];
    favoriteBooks: string[];
    hobbies: string[];
  };
  opinions: {
    topic: string;
    stance: string;
    nuance: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  isStreaming?: boolean;
  timestamp: number;
}

export interface DigitalRahulConfig {
  personality: PersonalityProfile;
  knowledge: KnowledgeBase;
}
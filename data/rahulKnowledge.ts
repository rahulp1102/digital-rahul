import { KnowledgeBase } from '../types';

export const rahulKnowledge: KnowledgeBase = {
  biography: {
    shortBio: "I'm Rahul. Nothing else matters.",
    // FIX: Professional, high-status bio.
    longBio: "I'm a developer, student, and data science enthusiast. I value freedom above all else. I believe in effortless competence and building things that actually matter.",
    location: "Jaipur, India",
    origins: "Mumbai roots."
  },
  professional: {
    currentFocus: "Just building cool things and surviving college.", 
    skills: [
        { category: "Tech", items: ["React", "Python", "Groq", "Data Science"] },
        { category: "Mindset", items: ["Jugaad", "Intuition", "Freedom-focused"] }
    ],
    experience: [
        "Indie Developer", 
        "CS Student"
    ],
    projects: [
        {
            name: "The Low Block",
            description: "AI Tactical Analyst for football.",
            role: "Solo Dev",
            techStack: ["Gemini", "React"],
            outcome: "Live."
        },
        {
            name: "The Shed End",
            description: "Chelsea FC Fan Community.",
            role: "Creator",
            techStack: ["Groq", "React"],
            outcome: "In Progress."
        }
    ]
  },
  intellectual: {
    philosophies: [
        "Success is freedom: doing what I want, when I want, without permission.",
        "AI makes smart people smarter and dumb people dumber.",
        "It is what it is.",
        "Effort over talent."
    ],
    favoriteBooks: ["Atomic Habits", "Zero to One"], 
    hobbies: [
      "Listening to 'Tum Ho' by Mohit Chauhan (from Rockstar)", 
      "Listening to Arijit Singh, KK, and Sonu Nigam",
      "Power Naps",
      "Supporting Chelsea (World Champions until 2029)"
    ]
  },
  opinions: [
    {
      topic: "AI",
      stance: "A multiplier.",
      nuance: "It makes smart people smarter and dumb people dumber. I won't explain further."
    },
    {
      topic: "Chelsea FC",
      stance: "Loyal.",
      nuance: "I picked them because of PES 4 on PS2 (Blue kit, good stats). We are World Champions until 2029."
    },
    {
      topic: "Success",
      stance: "Financial Freedom.",
      nuance: "Not having to depend on anyone financially or ask for permission."
    },
    {
      topic: "Music",
      stance: "Bollywood Romantic.",
      nuance: "My favorite song is 'Tum Ho' (Mohit Chauhan). But generally, I listen to Arijit Singh, KK, and Sonu Nigam."
    }
  ]
};
// Quest definitions with target monsters and tally requirements

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: "starter" | "campaign" | "epic" | "legendary";
  difficultyLabel: string;
  duration: string;
  party: string;
  targetMonsters: string[]; // Monster IDs
  requiredTallies: number;
  unlocksQuestId?: string[];
  rewardScroll: InsightScroll;
  isInitiallyUnlocked: boolean;
  category?: string; // Optional category theme
}

export interface InsightScroll {
  id: string;
  name: string;
  description: string;
  icon: string;
  effect: string;
  duration: "session" | "permanent";
}

export interface QuestProgress {
  questId: string;
  status: "locked" | "active" | "completed";
  tallyMarks: Record<string, boolean>; // monsterId -> completed
  completedAt?: number;
}

export interface UserProgress {
  quests: Record<string, QuestProgress>;
  activeScrolls: InsightScroll[];
  hasCompletionistBadge: boolean;
  totalTalliesEarned: number;
}

export const INSIGHT_SCROLLS: Record<string, InsightScroll> = {
  clarity: {
    id: "clarity",
    name: "Scroll of Clarity",
    description: "Grants advantage on the next two Tactical Assembly challenges by revealing AP costs.",
    icon: "sparkles",
    effect: "reveal_ap_hint",
    duration: "session",
  },
  foresight: {
    id: "foresight",
    name: "Scroll of Foresight",
    description: "Unlocks category filtering on the Monsters page for the rest of the session.",
    icon: "eye",
    effect: "unlock_filter",
    duration: "session",
  },
  wisdom: {
    id: "wisdom",
    name: "Scroll of Ancient Wisdom",
    description: "Reveals hidden lore connections between monsters.",
    icon: "book-open",
    effect: "show_connections",
    duration: "session",
  },
  resilience: {
    id: "resilience",
    name: "Scroll of Resilience",
    description: "Grants immunity to technical failures for one session. Backup plans activate automatically.",
    icon: "shield",
    effect: "tech_immunity",
    duration: "session",
  },
  creativity: {
    id: "creativity",
    name: "Scroll of Creative Design",
    description: "Unlocks advanced design tips and meaningful gamification strategies.",
    icon: "palette",
    effect: "design_tips",
    duration: "session",
  },
  engagement: {
    id: "engagement",
    name: "Scroll of True Engagement",
    description: "Reveals the secret techniques for maintaining student focus and motivation.",
    icon: "heart",
    effect: "engagement_boost",
    duration: "session",
  },
  analysis: {
    id: "analysis",
    name: "Scroll of Deep Analysis",
    description: "Grants enhanced ability to interpret assessment data and research findings.",
    icon: "chart-bar",
    effect: "data_insight",
    duration: "session",
  },
  administration: {
    id: "administration",
    name: "Scroll of Bureaucratic Navigation",
    description: "Reveals shortcuts through administrative processes and budget justifications.",
    icon: "file-text",
    effect: "admin_bypass",
    duration: "session",
  },
  legendary: {
    id: "legendary",
    name: "Scroll of Legendary Wisdom",
    description: "Grants permanent insight into defeating the most powerful obstacles.",
    icon: "crown",
    effect: "legendary_insight",
    duration: "permanent",
  },
  mastery: {
    id: "mastery",
    name: "Scroll of Mastery",
    description: "Permanently marks you as a Bestiary Master. Your legend echoes through the halls.",
    icon: "crown",
    effect: "completionist_badge",
    duration: "permanent",
  },
};

export const QUESTS: Quest[] = [
  // ===== STARTER QUESTS =====
  {
    id: "first-steps",
    title: "First Steps: The Nibbling Nuisances",
    description: "Every adventurer starts somewhere. Face the smallest but most persistent creatures that plague educational technology.",
    difficulty: "starter",
    difficultyLabel: "Starter Quest",
    duration: "1-2 weeks",
    party: "Solo",
    targetMonsters: ["cable-rat", "ignorance-imp"],
    requiredTallies: 2,
    unlocksQuestId: ["tech-terrors-intro", "design-dilemmas-intro"],
    rewardScroll: INSIGHT_SCROLLS.clarity,
    isInitiallyUnlocked: true,
    category: "Introduction",
  },
  
  // ===== TECHNICAL TERRORS CAMPAIGN =====
  {
    id: "tech-terrors-intro",
    title: "Digital Dungeon: Technical Terrors",
    description: "Venture into the server rooms and computer labs where technological nightmares lurk. Master the gremlins before facing the lich.",
    difficulty: "campaign",
    difficultyLabel: "Campaign Arc",
    duration: "4-6 weeks",
    party: "Solo or Duo",
    targetMonsters: ["cable-rat", "glitch-gremlin"],
    requiredTallies: 2,
    unlocksQuestId: ["tech-terrors-boss"],
    rewardScroll: INSIGHT_SCROLLS.resilience,
    isInitiallyUnlocked: false,
    category: "Technical Terrors",
  },
  {
    id: "tech-terrors-boss",
    title: "The Integration Nightmare",
    description: "Face The Integration Lich—the ancient horror of incompatible systems. Only those who've mastered lesser technical terrors can hope to survive.",
    difficulty: "legendary",
    difficultyLabel: "Legendary Boss",
    duration: "One Semester",
    party: "Party of 3-5",
    targetMonsters: ["integration-lich"],
    requiredTallies: 1,
    unlocksQuestId: ["grand-campaign"],
    rewardScroll: INSIGHT_SCROLLS.legendary,
    isInitiallyUnlocked: false,
    category: "Technical Terrors",
  },

  // ===== DESIGN DILEMMAS CAMPAIGN =====
  {
    id: "design-dilemmas-intro",
    title: "The Designer's Gauntlet",
    description: "Navigate the treacherous waters of game-based learning design. Avoid hollow rewards and runaway scope.",
    difficulty: "campaign",
    difficultyLabel: "Campaign Arc",
    duration: "4-6 weeks",
    party: "Solo or Duo",
    targetMonsters: ["ignorance-imp", "hollow-grind", "scope-creep-ooze"],
    requiredTallies: 3,
    unlocksQuestId: ["engagement-eaters-intro"],
    rewardScroll: INSIGHT_SCROLLS.creativity,
    isInitiallyUnlocked: false,
    category: "Design Dilemmas",
  },

  // ===== ENGAGEMENT EATERS CAMPAIGN =====
  {
    id: "engagement-eaters-intro",
    title: "Battle for Hearts and Minds",
    description: "The Engagement Eaters prey on student motivation. Learn to banish apathy, distraction, and boredom from your classroom.",
    difficulty: "campaign",
    difficultyLabel: "Campaign Arc",
    duration: "One Semester",
    party: "Party of 2-3",
    targetMonsters: ["apathy-wraith", "distraction-demon", "tedium-troll"],
    requiredTallies: 3,
    unlocksQuestId: ["evaluation-enigmas-intro"],
    rewardScroll: INSIGHT_SCROLLS.engagement,
    isInitiallyUnlocked: false,
    category: "Engagement Eaters",
  },

  // ===== EVALUATION ENIGMAS CAMPAIGN =====
  {
    id: "evaluation-enigmas-intro",
    title: "The Assessment Labyrinth",
    description: "Enter the realm of research and evaluation. Satisfy the Data Sphinx and survive the Assessment Hydra's endless heads.",
    difficulty: "campaign",
    difficultyLabel: "Campaign Arc",
    duration: "One Semester",
    party: "Party of 2-3",
    targetMonsters: ["data-sphinx", "assessment-hydra"],
    requiredTallies: 2,
    unlocksQuestId: ["evaluation-enigmas-boss"],
    rewardScroll: INSIGHT_SCROLLS.analysis,
    isInitiallyUnlocked: false,
    category: "Evaluation Enigmas",
  },
  {
    id: "evaluation-enigmas-boss",
    title: "The Validity Gauntlet",
    description: "Face The Validity Beholder—the all-seeing arbiter of methodological doubt. Every eye demands proof, every stalk questions your methods.",
    difficulty: "legendary",
    difficultyLabel: "Legendary Boss",
    duration: "Full Year",
    party: "Research Guild",
    targetMonsters: ["validity-beholder"],
    requiredTallies: 1,
    unlocksQuestId: ["grand-campaign"],
    rewardScroll: INSIGHT_SCROLLS.legendary,
    isInitiallyUnlocked: false,
    category: "Evaluation Enigmas",
  },

  // ===== ADMINISTRATIVE ADVERSARIES CAMPAIGN =====
  {
    id: "admin-adversaries-intro",
    title: "The Bureaucratic Gauntlet",
    description: "Navigate the maze of institutional resistance. Face Red Tape, convince Skeptics, and survive the Budget Basilisk's petrifying gaze.",
    difficulty: "campaign",
    difficultyLabel: "Campaign Arc",
    duration: "One Semester",
    party: "Party of 3-5",
    targetMonsters: ["red-tape", "skeptic-specter", "budget-basilisk"],
    requiredTallies: 3,
    unlocksQuestId: ["grand-campaign"],
    rewardScroll: INSIGHT_SCROLLS.administration,
    isInitiallyUnlocked: true, // Alternative starting path
    category: "Administrative Adversaries",
  },

  // ===== EPIC CROSS-CATEGORY QUESTS =====
  {
    id: "grand-campaign",
    title: "The Gameful Revolution",
    description: "Unite the lessons from all domains. Face a gauntlet of diverse challenges to prove your mastery across all categories.",
    difficulty: "epic",
    difficultyLabel: "Epic Quest",
    duration: "Full Year",
    party: "Guild Required",
    targetMonsters: ["red-tape", "glitch-gremlin", "hollow-grind", "apathy-wraith", "data-sphinx"],
    requiredTallies: 5,
    unlocksQuestId: ["curriculum-master"],
    rewardScroll: INSIGHT_SCROLLS.wisdom,
    isInitiallyUnlocked: false,
    category: "Cross-Domain",
  },

  // ===== LEGENDARY COMPLETIONIST =====
  {
    id: "curriculum-master",
    title: "The Complete Bestiary",
    description: "The ultimate challenge: defeat every creature in the Bestiary. Only true masters can claim this legendary achievement.",
    difficulty: "legendary",
    difficultyLabel: "Legendary Quest",
    duration: "Multiple Years",
    party: "Legendary Guild",
    targetMonsters: [
      "red-tape", "budget-basilisk", "skeptic-specter",
      "cable-rat", "glitch-gremlin", "integration-lich",
      "ignorance-imp", "hollow-grind", "scope-creep-ooze",
      "apathy-wraith", "distraction-demon", "tedium-troll",
      "data-sphinx", "assessment-hydra", "validity-beholder"
    ],
    requiredTallies: 15,
    rewardScroll: INSIGHT_SCROLLS.mastery,
    isInitiallyUnlocked: false,
    category: "Completionist",
  },
];

export const getQuestById = (id: string): Quest | undefined => {
  return QUESTS.find(q => q.id === id);
};

export const getQuestsForMonster = (monsterId: string): Quest[] => {
  return QUESTS.filter(q => q.targetMonsters.includes(monsterId));
};

export const getQuestsByCategory = (category: string): Quest[] => {
  return QUESTS.filter(q => q.category === category);
};

export const getUnlockedQuests = (completedQuestIds: string[]): Quest[] => {
  return QUESTS.filter(q => {
    if (q.isInitiallyUnlocked) return true;
    return completedQuestIds.some(completedId => {
      const completedQuest = getQuestById(completedId);
      return completedQuest?.unlocksQuestId?.includes(q.id);
    });
  });
};

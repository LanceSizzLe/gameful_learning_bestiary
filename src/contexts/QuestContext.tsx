import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Quest, QuestProgress, UserProgress, InsightScroll, QUESTS, getQuestById } from "@/data/questData";
import { useToast } from "@/hooks/use-toast";

interface QuestContextType {
  userProgress: UserProgress;
  getQuestProgress: (questId: string) => QuestProgress;
  getQuestStatus: (questId: string) => "locked" | "active" | "completed";
  getTallyCount: (questId: string) => number;
  hasTallyForMonster: (questId: string, monsterId: string) => boolean;
  awardTallyMark: (monsterId: string) => void;
  getActiveQuestsForMonster: (monsterId: string) => Quest[];
  hasActiveScroll: (scrollId: string) => boolean;
  useScrollCharge: (scrollId: string) => void;
  resetProgress: () => void;
}

const QuestContext = createContext<QuestContextType | undefined>(undefined);

const STORAGE_KEY = "bestiary-quest-progress";

const getInitialProgress = (): UserProgress => {
  const stored = localStorage.getItem(STORAGE_KEY);
  
  // Always start fresh with proper defaults
  const defaultProgress: UserProgress = {
    quests: {},
    activeScrolls: [],
    hasCompletionistBadge: false,
    totalTalliesEarned: 0,
  };
  
  // Set up initial quest states from QUESTS data
  QUESTS.forEach(quest => {
    defaultProgress.quests[quest.id] = {
      questId: quest.id,
      status: quest.isInitiallyUnlocked ? "active" : "locked",
      tallyMarks: {},
    };
  });
  
  // If we have stored progress, merge it carefully
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as UserProgress;
      
      // Merge stored progress while ensuring new quests get proper initial states
      QUESTS.forEach(quest => {
        const storedQuest = parsed.quests?.[quest.id];
        if (storedQuest) {
          // Keep stored progress, but ensure initially unlocked quests are at least active
          if (quest.isInitiallyUnlocked && storedQuest.status === "locked") {
            storedQuest.status = "active";
          }
          defaultProgress.quests[quest.id] = storedQuest;
        }
      });
      
      // Preserve other user progress
      defaultProgress.activeScrolls = parsed.activeScrolls || [];
      defaultProgress.hasCompletionistBadge = parsed.hasCompletionistBadge || false;
      defaultProgress.totalTalliesEarned = parsed.totalTalliesEarned || 0;
      
    } catch {
      // Invalid JSON, use defaults
    }
  }
  
  return defaultProgress;
};

export const QuestProvider = ({ children }: { children: ReactNode }) => {
  const [userProgress, setUserProgress] = useState<UserProgress>(getInitialProgress);
  const { toast } = useToast();

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userProgress));
  }, [userProgress]);

  const getQuestProgress = (questId: string): QuestProgress => {
    return userProgress.quests[questId] || {
      questId,
      status: "locked",
      tallyMarks: {},
    };
  };

  const getQuestStatus = (questId: string): "locked" | "active" | "completed" => {
    return getQuestProgress(questId).status;
  };

  const getTallyCount = (questId: string): number => {
    const progress = getQuestProgress(questId);
    return Object.values(progress.tallyMarks).filter(Boolean).length;
  };

  const hasTallyForMonster = (questId: string, monsterId: string): boolean => {
    const progress = getQuestProgress(questId);
    return progress.tallyMarks[monsterId] === true;
  };

  const awardTallyMark = (monsterId: string) => {
    setUserProgress(prev => {
      const newProgress = { ...prev };
      const affectedQuests: string[] = [];
      const newlyCompletedQuests: Quest[] = [];
      
      // Find all active quests that include this monster
      QUESTS.forEach(quest => {
        const questProgress = newProgress.quests[quest.id];
        if (
          questProgress?.status === "active" &&
          quest.targetMonsters.includes(monsterId) &&
          !questProgress.tallyMarks[monsterId]
        ) {
          // Award tally mark
          questProgress.tallyMarks[monsterId] = true;
          affectedQuests.push(quest.title);
          
          // Check if quest is now completed
          const tallyCount = Object.values(questProgress.tallyMarks).filter(Boolean).length;
          if (tallyCount >= quest.requiredTallies) {
            questProgress.status = "completed";
            questProgress.completedAt = Date.now();
            newlyCompletedQuests.push(quest);
            
            // Unlock next quest(s)
            if (quest.unlocksQuestId) {
              quest.unlocksQuestId.forEach(nextQuestId => {
                if (newProgress.quests[nextQuestId]) {
                  newProgress.quests[nextQuestId].status = "active";
                }
              });
            }
            
            // Award scroll
            if (!newProgress.activeScrolls.find(s => s.id === quest.rewardScroll.id)) {
              newProgress.activeScrolls.push({
                ...quest.rewardScroll,
                // Add charges for clarity scroll
                ...(quest.rewardScroll.id === "clarity" ? { charges: 2 } : {}),
              } as InsightScroll);
            }
            
            // Check for completionist badge
            if (quest.id === "curriculum-master") {
              newProgress.hasCompletionistBadge = true;
            }
          }
        }
      });
      
      newProgress.totalTalliesEarned += 1;
      
      return newProgress;
    });
  };

  const getActiveQuestsForMonster = (monsterId: string): Quest[] => {
    return QUESTS.filter(quest => {
      const progress = getQuestProgress(quest.id);
      return (
        progress.status === "active" &&
        quest.targetMonsters.includes(monsterId)
      );
    });
  };

  const hasActiveScroll = (scrollId: string): boolean => {
    return userProgress.activeScrolls.some(s => s.id === scrollId);
  };

  const useScrollCharge = (scrollId: string) => {
    setUserProgress(prev => {
      const scroll = prev.activeScrolls.find(s => s.id === scrollId) as InsightScroll & { charges?: number };
      if (scroll && scroll.charges !== undefined) {
        scroll.charges -= 1;
        if (scroll.charges <= 0) {
          return {
            ...prev,
            activeScrolls: prev.activeScrolls.filter(s => s.id !== scrollId),
          };
        }
      }
      return { ...prev };
    });
  };

  const resetProgress = () => {
    const defaultProgress = getInitialProgress();
    // Reset to default
    QUESTS.forEach(quest => {
      defaultProgress.quests[quest.id] = {
        questId: quest.id,
        status: quest.isInitiallyUnlocked ? "active" : "locked",
        tallyMarks: {},
      };
    });
    defaultProgress.activeScrolls = [];
    defaultProgress.hasCompletionistBadge = false;
    defaultProgress.totalTalliesEarned = 0;
    setUserProgress(defaultProgress);
  };

  return (
    <QuestContext.Provider
      value={{
        userProgress,
        getQuestProgress,
        getQuestStatus,
        getTallyCount,
        hasTallyForMonster,
        awardTallyMark,
        getActiveQuestsForMonster,
        hasActiveScroll,
        useScrollCharge,
        resetProgress,
      }}
    >
      {children}
    </QuestContext.Provider>
  );
};

export const useQuest = () => {
  const context = useContext(QuestContext);
  if (!context) {
    throw new Error("useQuest must be used within QuestProvider");
  }
  return context;
};

import { useState } from "react";
import { Sword, Castle, Flame, Clock, User, Users, Lock, Check, ChevronDown, ChevronUp, Crown, Sparkles, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuest } from "@/contexts/QuestContext";
import { QUESTS, Quest, getQuestById } from "@/data/questData";
import { BESTIARY_DATA } from "@/data/bestiaryData";
import { useToast } from "@/hooks/use-toast";

const difficultyIcons: Record<string, React.ElementType> = {
  starter: Sword,
  campaign: Castle,
  epic: Flame,
  legendary: Crown,
};

const difficultyColors: Record<string, { bg: string; text: string; border: string }> = {
  starter: { bg: "bg-success/20", text: "text-success", border: "border-success/50" },
  campaign: { bg: "bg-warning/20", text: "text-warning", border: "border-warning/50" },
  epic: { bg: "bg-danger/20", text: "text-danger", border: "border-danger/50" },
  legendary: { bg: "bg-primary/20", text: "text-primary", border: "border-primary/50" },
};

const statusColors: Record<string, { bg: string; text: string }> = {
  locked: { bg: "bg-background-tertiary", text: "text-foreground-secondary" },
  active: { bg: "bg-primary/20", text: "text-primary" },
  completed: { bg: "bg-success/20", text: "text-success" },
};

export const QuestsView = () => {
  const { 
    getQuestStatus, 
    getTallyCount, 
    hasTallyForMonster, 
    userProgress,
    resetProgress 
  } = useQuest();
  const { toast } = useToast();
  const [expandedQuest, setExpandedQuest] = useState<string | null>(null);

  const handleToggleExpand = (questId: string) => {
    setExpandedQuest(prev => prev === questId ? null : questId);
  };

  const handleResetProgress = () => {
    if (confirm("Are you sure you want to reset all quest progress? This cannot be undone.")) {
      resetProgress();
      toast({
        title: "Progress Reset",
        description: "All quest progress has been cleared.",
      });
    }
  };

  const getMonsterName = (monsterId: string): string => {
    const monster = BESTIARY_DATA.monsters.find(m => m.id === monsterId);
    return monster?.name || monsterId;
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="font-serif text-4xl font-bold mb-2 flex items-center gap-3">
            <ScrollText className="w-8 h-8 text-primary" />
            Quest Log
          </h2>
          <p className="text-lg text-foreground-secondary">
            Track your progress through guided campaigns
          </p>
        </div>
        
        {/* Stats */}
        <div className="flex items-center gap-4">
          {userProgress.hasCompletionistBadge && (
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/50 rounded-full">
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">BESTIARY MASTER</span>
            </div>
          )}
          <div className="text-right">
            <p className="text-2xl font-bold font-mono">{userProgress.totalTalliesEarned}</p>
            <p className="text-xs text-foreground-secondary uppercase tracking-wide">Total Tallies</p>
          </div>
        </div>
      </div>

      {/* Active Scrolls */}
      {userProgress.activeScrolls.length > 0 && (
        <div className="mb-8 p-4 bg-background-secondary border border-primary/30 rounded-xl">
          <h3 className="text-xs font-bold uppercase tracking-wide text-primary mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Active Insight Scrolls
          </h3>
          <div className="flex flex-wrap gap-2">
            {userProgress.activeScrolls.map(scroll => (
              <div
                key={scroll.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-background-tertiary border border-border rounded-full text-sm"
              >
                <Sparkles className="w-3 h-3 text-primary" />
                <span>{scroll.name}</span>
                {(scroll as any).charges && (
                  <span className="text-xs text-foreground-secondary">
                    ({(scroll as any).charges} uses)
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quest Cards */}
      <div className="space-y-4">
        {QUESTS.map((quest) => {
          const status = getQuestStatus(quest.id);
          const tallyCount = getTallyCount(quest.id);
          const progress = (tallyCount / quest.requiredTallies) * 100;
          const QuestIcon = difficultyIcons[quest.difficulty] || Sword;
          const colors = difficultyColors[quest.difficulty];
          const isExpanded = expandedQuest === quest.id;
          const isLocked = status === "locked";

          return (
            <div
              key={quest.id}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                isLocked 
                  ? "bg-background-secondary/50 border-border opacity-60" 
                  : status === "completed"
                    ? "bg-success/5 border-success/30"
                    : "bg-background-secondary border-border hover:border-primary/50"
              }`}
            >
              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center shrink-0`}>
                    {isLocked ? (
                      <Lock className="w-5 h-5 text-foreground-secondary" />
                    ) : (
                      <QuestIcon className={`w-5 h-5 ${colors.text}`} />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {/* Status Badge */}
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${statusColors[status].bg} ${statusColors[status].text}`}>
                        {status === "completed" && <Check className="w-3 h-3" />}
                        {status}
                      </span>
                      {/* Difficulty Badge */}
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${colors.bg} ${colors.text}`}>
                        {quest.difficultyLabel}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="font-serif text-xl font-bold mb-1">{quest.title}</h3>
                    
                    {/* Description */}
                    <p className="text-foreground-secondary text-sm leading-relaxed mb-3">
                      {quest.description}
                    </p>
                    
                    {/* Progress Bar */}
                    {!isLocked && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-foreground-secondary">
                            Progress
                          </span>
                          <span className="text-xs font-mono font-bold text-primary">
                            {tallyCount}/{quest.requiredTallies} Marks
                          </span>
                        </div>
                        <div className="h-2 bg-background-tertiary rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              status === "completed"
                                ? "bg-gradient-to-r from-success to-emerald-400"
                                : "bg-gradient-to-r from-primary to-secondary"
                            }`}
                            style={{ width: `${Math.min(100, progress)}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-foreground-secondary text-xs">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {quest.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        {quest.party.includes("Party") || quest.party.includes("Guild") ? (
                          <Users className="w-3 h-3" />
                        ) : (
                          <User className="w-3 h-3" />
                        )}
                        {quest.party}
                      </span>
                    </div>
                  </div>
                  
                  {/* Expand Button */}
                  {!isLocked && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleExpand(quest.id)}
                      className="shrink-0"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
              
              {/* Expanded Content - Target Monsters */}
              {isExpanded && !isLocked && (
                <div className="px-6 pb-6 pt-2 border-t border-border">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-foreground-secondary mb-3">
                    Target Monsters
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {quest.targetMonsters.map(monsterId => {
                      const hasTally = hasTallyForMonster(quest.id, monsterId);
                      return (
                        <div
                          key={monsterId}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                            hasTally
                              ? "bg-success/10 border-success/30"
                              : "bg-background-tertiary border-border"
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            hasTally
                              ? "border-success bg-success"
                              : "border-border"
                          }`}>
                            {hasTally && <Check className="w-3 h-3 text-success-foreground" />}
                          </div>
                          <span className={`text-sm ${hasTally ? "text-success font-medium" : "text-foreground-secondary"}`}>
                            {getMonsterName(monsterId)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Reward */}
                  <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Quest Reward
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">{quest.rewardScroll.name}</span>
                      <span className="text-foreground-secondary"> — {quest.rewardScroll.description}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Reset Button */}
      <div className="mt-12 flex justify-center">
        <Button
          variant="outline"
          size="lg"
          onClick={handleResetProgress}
          className="group relative border-danger/30 text-danger hover:bg-danger/10 hover:border-danger/50 hover:text-danger transition-all duration-300"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset All Progress
          </span>
        </Button>
      </div>
    </div>
  );
};

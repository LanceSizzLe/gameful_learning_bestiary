import { useState, useEffect } from "react";
import { X, Zap, Check, RotateCcw, Sparkles, Target, Clock, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Monster } from "@/data/bestiaryData";
import { useQuest } from "@/contexts/QuestContext";
import { useToast } from "@/hooks/use-toast";

interface TacticalAssemblyProps {
  monster: Monster;
  onClose: () => void;
  onComplete: () => void;
}

interface StrategyCard {
  id: string;
  name: string;
  apCost: number;
  selected: boolean;
  revealed: boolean;
}

const MAX_AP = 10;

export const TacticalAssembly = ({ monster, onClose, onComplete }: TacticalAssemblyProps) => {
  const { hasActiveScroll, useScrollCharge, getActiveQuestsForMonster } = useQuest();
  const { toast } = useToast();
  
  const [strategies, setStrategies] = useState<StrategyCard[]>([]);
  const [usedAP, setUsedAP] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hintsRemaining, setHintsRemaining] = useState(hasActiveScroll("clarity") ? 2 : 0);

  // Initialize strategies from monster data
  useEffect(() => {
    if (monster.defeatStrategies) {
      const initialStrategies = monster.defeatStrategies.map((strat, i) => ({
        id: `strat-${i}`,
        name: strat.name,
        apCost: getAPCost(strat.difficulty, strat.effectiveness),
        selected: false,
        revealed: false,
      }));
      setStrategies(initialStrategies);
    }
  }, [monster]);

  const getAPCost = (difficulty: string, effectiveness: string): number => {
    // Calculate AP cost based on difficulty and effectiveness
    let base = 2;
    if (difficulty === "Easy") base = 1;
    if (difficulty === "Moderate") base = 2;
    if (difficulty === "Hard") base = 3;
    
    if (effectiveness === "High") base += 1;
    if (effectiveness === "Moderate") base += 0;
    if (effectiveness === "Low") base -= 1;
    
    return Math.max(1, Math.min(5, base));
  };

  const handleStrategyToggle = (stratId: string) => {
    if (isComplete) return;
    
    setStrategies(prev => {
      const strat = prev.find(s => s.id === stratId);
      if (!strat) return prev;
      
      const newSelected = !strat.selected;
      const apChange = newSelected ? strat.apCost : -strat.apCost;
      const newUsedAP = usedAP + apChange;
      
      if (newUsedAP > MAX_AP) {
        toast({
          title: "Not enough AP!",
          description: `This strategy costs ${strat.apCost} AP. You only have ${MAX_AP - usedAP} remaining.`,
          variant: "destructive",
        });
        return prev;
      }
      
      setUsedAP(newUsedAP);
      
      return prev.map(s => 
        s.id === stratId ? { ...s, selected: newSelected } : s
      );
    });
  };

  const handleUseHint = () => {
    if (hintsRemaining <= 0) return;
    
    const unrevealed = strategies.filter(s => !s.revealed);
    if (unrevealed.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * unrevealed.length);
    const toReveal = unrevealed[randomIndex];
    
    setStrategies(prev =>
      prev.map(s => s.id === toReveal.id ? { ...s, revealed: true } : s)
    );
    
    setHintsRemaining(prev => prev - 1);
    useScrollCharge("clarity");
    
    toast({
      title: "Scroll of Clarity Used!",
      description: `AP cost revealed for "${toReveal.name}"`,
    });
  };

  const handleSubmit = () => {
    const selectedStrategies = strategies.filter(s => s.selected);
    
    if (selectedStrategies.length === 0) {
      toast({
        title: "Select at least one strategy",
        description: "Choose strategies to defeat this monster.",
        variant: "destructive",
      });
      return;
    }
    
    // Success condition: use at least 7 AP worth of strategies
    const minRequired = 7;
    if (usedAP >= minRequired) {
      setIsComplete(true);
      toast({
        title: "Victory!",
        description: "You've assembled an effective tactical plan!",
      });
    } else {
      toast({
        title: "Insufficient Strategy",
        description: `You need at least ${minRequired} AP worth of strategies. Currently: ${usedAP} AP`,
        variant: "destructive",
      });
    }
  };

  const handleClaimReward = () => {
    onComplete();
    onClose();
  };

  const handleReset = () => {
    setStrategies(prev => prev.map(s => ({ ...s, selected: false })));
    setUsedAP(0);
    setIsComplete(false);
  };

  const activeQuests = getActiveQuestsForMonster(monster.id);

  return (
    <div className="fixed inset-0 z-[2100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-background border border-primary/30 rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent px-6 py-4 border-b border-primary/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-primary" />
              <div>
                <h2 className="font-serif text-xl font-bold">Tactical Assembly</h2>
                <p className="text-sm text-foreground-secondary">
                  Defeat {monster.name} • 10 AP Challenge
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-background-hover transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* AP Bar */}
        <div className="px-6 py-3 bg-background-secondary border-b border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-warning" />
              Action Points
            </span>
            <span className="font-mono text-sm font-bold">
              {usedAP} / {MAX_AP} AP
            </span>
          </div>
          <div className="h-3 bg-background-tertiary rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${(usedAP / MAX_AP) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Strategies Grid */}
        <div className="p-6 max-h-[50vh] overflow-y-auto">
          {!isComplete ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-foreground-secondary">
                  Select strategies to build your tactical plan
                </p>
                {hintsRemaining > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUseHint}
                    className="text-xs"
                  >
                    <Sparkles className="w-3 h-3 mr-1" />
                    Use Hint ({hintsRemaining})
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {strategies.map(strat => (
                  <button
                    key={strat.id}
                    onClick={() => handleStrategyToggle(strat.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                      strat.selected
                        ? "bg-primary/20 border-primary shadow-lg shadow-primary/10"
                        : "bg-background-tertiary border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-sm">{strat.name}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        {(strat.revealed || strat.selected) && (
                          <span className="text-xs font-mono bg-background px-2 py-0.5 rounded">
                            {strat.apCost} AP
                          </span>
                        )}
                        {strat.selected && (
                          <Check className="w-4 h-4 text-primary" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-success/20 border-2 border-success flex items-center justify-center animate-scale-in">
                <Trophy className="w-10 h-10 text-success" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Victory!</h3>
              <p className="text-foreground-secondary mb-4">
                You've successfully assembled a tactical plan to defeat {monster.name}!
              </p>
              
              {activeQuests.length > 0 && (
                <div className="bg-background-tertiary rounded-xl p-4 mb-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2">
                    Tally Mark Awarded for:
                  </p>
                  <ul className="space-y-1">
                    {activeQuests.map(q => (
                      <li key={q.id} className="text-sm flex items-center gap-2">
                        <Check className="w-4 h-4 text-success" />
                        {q.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-background-secondary flex items-center justify-between gap-4">
          {!isComplete ? (
            <>
              <Button variant="ghost" onClick={handleReset} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              <Button onClick={handleSubmit} className="gap-2">
                <Target className="w-4 h-4" />
                Execute Plan
              </Button>
            </>
          ) : (
            <Button onClick={handleClaimReward} className="w-full gap-2">
              <Sparkles className="w-4 h-4" />
              Claim Tally Mark
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

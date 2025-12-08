import { useState } from "react";
import { Sword, Loader2, RotateCcw, ChevronRight, Sparkles, Trophy, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { toast } from "sonner";

interface Choice {
  id: string;
  text: string;
  approach: string;
}

interface HistoryItem {
  narrative: string;
  choiceMade: string;
  outcome?: string;
}

interface ScenarioState {
  title?: string;
  narrative: string;
  choices: Choice[];
  monster?: string;
  outcome?: string;
  insight?: string;
  reflection?: string;
  xpGained?: string;
  isConclusion?: boolean;
}

const DISCIPLINES = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Biology",
  "Chemistry",
  "History",
  "Literature",
  "Art & Design",
  "Music",
  "Physical Education",
  "Business",
  "Psychology",
  "Engineering",
  "Language Learning",
  "General Education",
];

export const EncounterSimulator = () => {
  const [discipline, setDiscipline] = useState("");
  const [scenario, setScenario] = useState<ScenarioState | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [choiceCount, setChoiceCount] = useState(0);

  const startEncounter = async () => {
    if (!discipline) {
      toast.error("Please select a discipline first");
      return;
    }

    setIsLoading(true);
    setScenario(null);
    setHistory([]);
    setChoiceCount(0);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/encounter-simulator`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            action: "start",
            discipline,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to start encounter");
      }

      const data = await response.json();
      setScenario(data);
    } catch (error) {
      console.error("Error starting encounter:", error);
      toast.error(error instanceof Error ? error.message : "Failed to start encounter");
    } finally {
      setIsLoading(false);
    }
  };

  const makeChoice = async (choice: Choice) => {
    if (!scenario) return;

    setIsLoading(true);

    // Add current scenario to history
    const newHistory = [...history, {
      narrative: scenario.narrative,
      choiceMade: choice.text,
      outcome: scenario.outcome,
    }];
    setHistory(newHistory);
    setChoiceCount(choiceCount + 1);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/encounter-simulator`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            action: "continue",
            history: newHistory,
            choice: choice.text,
            discipline,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to continue encounter");
      }

      const data = await response.json();
      setScenario(data);
    } catch (error) {
      console.error("Error continuing encounter:", error);
      toast.error(error instanceof Error ? error.message : "Failed to continue encounter");
    } finally {
      setIsLoading(false);
    }
  };

  const resetEncounter = () => {
    setScenario(null);
    setHistory([]);
    setChoiceCount(0);
  };

  return (
    <div className="space-y-6">
      {/* Discipline Selection - Only show if no active scenario */}
      {!scenario && (
        <SpotlightCard
          className="bg-background-secondary border border-border rounded-2xl p-6"
          spotlightSize={300}
        >
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sword className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold">Encounter Simulator</h3>
                <p className="text-sm text-foreground-secondary">
                  Practice responding to classroom challenges in an interactive adventure
                </p>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                Select Your Teaching Discipline
              </label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full h-11 px-4 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none"
              >
                <option value="">Choose a discipline...</option>
                {DISCIPLINES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <Button
              onClick={startEncounter}
              disabled={!discipline || isLoading}
              className="w-full h-12 text-base font-semibold"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating Scenario...
                </>
              ) : (
                <>
                  <Sword className="w-5 h-5 mr-2" />
                  Begin Encounter
                </>
              )}
            </Button>

            <div className="text-xs text-foreground-tertiary text-center">
              Each encounter presents 3-4 decision points with pedagogical insights
            </div>
          </div>
          <div className="spotlight-shine" />
        </SpotlightCard>
      )}

      {/* Active Scenario */}
      {scenario && (
        <div className="space-y-6">
          {/* Header with Reset */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {scenario.title && (
                <h3 className="font-serif text-2xl font-bold">{scenario.title}</h3>
              )}
              {scenario.monster && (
                <span className="px-3 py-1 bg-destructive/20 text-destructive text-xs font-bold rounded-full">
                  vs {scenario.monster}
                </span>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={resetEncounter}>
              <RotateCcw className="w-4 h-4 mr-2" />
              New Encounter
            </Button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  i < choiceCount
                    ? "bg-primary"
                    : i === choiceCount
                    ? "bg-primary/50"
                    : "bg-border"
                }`}
              />
            ))}
            <span className="text-xs text-foreground-tertiary ml-2">
              Scene {choiceCount + 1}
            </span>
          </div>

          {/* Narrative Card */}
          <SpotlightCard
            className="bg-background-secondary border border-border rounded-2xl p-6"
            spotlightSize={400}
          >
            <div className="relative z-10">
              {/* Narrative */}
              <div className="prose prose-invert max-w-none mb-6">
                <p className="text-foreground-secondary leading-relaxed text-base whitespace-pre-wrap">
                  {scenario.narrative}
                </p>
              </div>

              {/* Insight (if present) */}
              {scenario.insight && (
                <div className="flex items-start gap-3 p-4 bg-primary/10 border border-primary/20 rounded-xl mb-6">
                  <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-wide">Pedagogical Insight</span>
                    <p className="text-sm text-foreground-secondary mt-1">{scenario.insight}</p>
                  </div>
                </div>
              )}

              {/* Conclusion Content */}
              {scenario.isConclusion && (
                <div className="space-y-4 mb-6">
                  {scenario.reflection && (
                    <div className="flex items-start gap-3 p-4 bg-secondary/10 border border-secondary/20 rounded-xl">
                      <BookOpen className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-secondary uppercase tracking-wide">Reflection Questions</span>
                        <p className="text-sm text-foreground-secondary mt-1">{scenario.reflection}</p>
                      </div>
                    </div>
                  )}
                  {scenario.xpGained && (
                    <div className="flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl">
                      <Trophy className="w-6 h-6 text-primary" />
                      <span className="font-bold text-foreground">{scenario.xpGained}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Choices */}
              {!scenario.isConclusion && scenario.choices && scenario.choices.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold text-foreground-tertiary uppercase tracking-wide">
                    What do you do?
                  </span>
                  {scenario.choices.map((choice) => (
                    <button
                      key={choice.id}
                      onClick={() => makeChoice(choice)}
                      disabled={isLoading}
                      className="w-full text-left p-4 bg-background hover:bg-background-elevated border border-border hover:border-primary rounded-xl transition-all group disabled:opacity-50"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {choice.text}
                          </p>
                          <p className="text-xs text-foreground-tertiary mt-1">
                            Approach: {choice.approach}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-foreground-tertiary group-hover:text-primary transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Conclusion Actions */}
              {scenario.isConclusion && (
                <div className="flex gap-3">
                  <Button onClick={resetEncounter} className="flex-1">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Try Another Scenario
                  </Button>
                </div>
              )}

              {/* Loading Overlay */}
              {isLoading && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center rounded-xl">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    <span className="font-medium">Processing your choice...</span>
                  </div>
                </div>
              )}
            </div>
            <div className="spotlight-shine" />
          </SpotlightCard>

          {/* History Timeline (collapsed) */}
          {history.length > 0 && (
            <details className="group">
              <summary className="cursor-pointer text-sm font-medium text-foreground-secondary hover:text-foreground transition-colors">
                View encounter history ({history.length} scenes)
              </summary>
              <div className="mt-4 space-y-3 pl-4 border-l-2 border-border">
                {history.map((item, i) => (
                  <div key={i} className="text-sm">
                    <p className="text-foreground-tertiary line-clamp-2">{item.narrative}</p>
                    <p className="text-primary font-medium mt-1">→ {item.choiceMade}</p>
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  );
};

import { useState } from "react";
import { Wand2, Sparkles, BookOpen, Users, GraduationCap, AlertTriangle, Loader2, Sword } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { toast } from "sonner";
import { EncounterSimulator } from "./EncounterSimulator";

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
  "Other",
];

const CLASS_SIZES = [
  "Small (1-15)",
  "Medium (16-30)",
  "Large (31-60)",
  "Massive (60+)",
];

const EXPERIENCE_LEVELS = [
  "Novice (0-2 years)",
  "Journeyman (3-5 years)",
  "Veteran (6-10 years)",
  "Master (10+ years)",
];

const CHALLENGE_TYPES = [
  "Student Engagement",
  "Assessment Design",
  "Time Management",
  "Technology Integration",
  "Differentiated Learning",
  "Classroom Management",
  "Curriculum Development",
  "Remote/Hybrid Teaching",
  "Student Motivation",
  "Administrative Burden",
];

type TabType = "generator" | "simulator";

export const DungeonMasterView = () => {
  const [activeTab, setActiveTab] = useState<TabType>("generator");
  const [discipline, setDiscipline] = useState("");
  const [classSize, setClassSize] = useState("");
  const [experience, setExperience] = useState("");
  const [challengeType, setChallengeType] = useState("");
  const [specificContext, setSpecificContext] = useState("");
  const [encounter, setEncounter] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const canGenerate = discipline && classSize && experience && challengeType;

  const generateEncounter = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    setEncounter("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/dungeon-master`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            discipline,
            classSize,
            experience,
            challengeType,
            specificContext,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate encounter");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let newlineIndex;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);

          if (!line || line.startsWith(":")) continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6);
          if (jsonStr === "[DONE]") continue;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              setEncounter((prev) => prev + content);
            }
          } catch {
            // Partial JSON, continue
          }
        }
      }
    } catch (error) {
      console.error("Error generating encounter:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate encounter");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-8">
        <h2 className="font-serif text-4xl font-bold mb-2 flex items-center gap-3">
          <Wand2 className="w-8 h-8 text-primary" />
          AI Dungeon Master
        </h2>
        <p className="text-lg text-foreground-secondary">
          Generate personalized encounter scenarios or practice with interactive simulations
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8 p-1 bg-background-secondary border border-border rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("generator")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
            activeTab === "generator"
              ? "bg-primary text-primary-foreground shadow-md"
              : "text-foreground-secondary hover:text-foreground hover:bg-background"
          }`}
        >
          <Wand2 className="w-4 h-4" />
          Encounter Generator
        </button>
        <button
          onClick={() => setActiveTab("simulator")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
            activeTab === "simulator"
              ? "bg-primary text-primary-foreground shadow-md"
              : "text-foreground-secondary hover:text-foreground hover:bg-background"
          }`}
        >
          <Sword className="w-4 h-4" />
          Encounter Simulator
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "generator" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <SpotlightCard
            className="bg-background-secondary border border-border rounded-2xl p-6"
            spotlightSize={300}
          >
            <div className="relative z-10 space-y-6">
              <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Your Teaching Context
              </h3>

              {/* Discipline */}
              <div>
                <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                  Discipline / Subject Area
                </label>
                <select
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="w-full h-11 px-4 bg-background border border-border rounded-xl text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="">Select your discipline...</option>
                  {DISCIPLINES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Class Size */}
              <div>
                <label className="text-sm font-semibold text-foreground-secondary mb-2 block flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Class Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {CLASS_SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setClassSize(size)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        classSize === size
                          ? "bg-primary text-primary-foreground"
                          : "bg-background border border-border hover:border-primary"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <label className="text-sm font-semibold text-foreground-secondary mb-2 block flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Teaching Experience
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_LEVELS.map((exp) => (
                    <button
                      key={exp}
                      onClick={() => setExperience(exp)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        experience === exp
                          ? "bg-primary text-primary-foreground"
                          : "bg-background border border-border hover:border-primary"
                      }`}
                    >
                      {exp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Challenge Type */}
              <div>
                <label className="text-sm font-semibold text-foreground-secondary mb-2 block flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Primary Challenge
                </label>
                <div className="flex flex-wrap gap-2">
                  {CHALLENGE_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => setChallengeType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        challengeType === type
                          ? "bg-primary text-primary-foreground"
                          : "bg-background border border-border hover:border-primary"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Context */}
              <div>
                <label className="text-sm font-semibold text-foreground-secondary mb-2 block">
                  Additional Context (Optional)
                </label>
                <Textarea
                  value={specificContext}
                  onChange={(e) => setSpecificContext(e.target.value)}
                  placeholder="Describe your specific situation, constraints, or goals..."
                  className="min-h-[100px] bg-background border-border rounded-xl resize-none"
                />
              </div>

              {/* Generate Button */}
              <Button
                onClick={generateEncounter}
                disabled={!canGenerate || isGenerating}
                className="w-full h-12 text-base font-semibold"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Conjuring Encounter...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Encounter
                  </>
                )}
              </Button>
            </div>
            <div className="spotlight-shine" />
          </SpotlightCard>

          {/* Output */}
          <SpotlightCard
            className="bg-background-secondary border border-border rounded-2xl p-6"
            spotlightSize={300}
          >
            <div className="relative z-10">
              <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-primary" />
                Your Encounter
              </h3>

              {encounter ? (
                <div className="prose prose-invert max-w-none">
                  <div className="whitespace-pre-wrap text-foreground-secondary leading-relaxed">
                    {encounter.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return (
                          <strong key={i} className="text-foreground font-bold">
                            {part.slice(2, -2)}
                          </strong>
                        );
                      }
                      return <span key={i}>{part}</span>;
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-background-tertiary flex items-center justify-center mb-4">
                    <Wand2 className="w-8 h-8 text-foreground-tertiary" />
                  </div>
                  <p className="text-foreground-tertiary max-w-sm">
                    Fill in your teaching context and click "Generate Encounter" to receive a personalized scenario
                  </p>
                </div>
              )}
            </div>
            <div className="spotlight-shine" />
          </SpotlightCard>
        </div>
      ) : (
        <EncounterSimulator />
      )}
    </div>
  );
};

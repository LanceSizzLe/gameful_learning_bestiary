import { ChevronRight, Dice5, GraduationCap, Shield, Compass, Wand2, Users, Sparkles } from "lucide-react";
import { FeatureCard } from "./FeatureCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ControllerSwordIcon } from "@/components/icons/ControllerSwordIcon";

interface HomeViewProps {
  onViewChange: (view: string) => void;
}

export const HomeView = ({ onViewChange }: HomeViewProps) => {
  const navigate = useNavigate();
  
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <div className="text-center mb-20">
        <ControllerSwordIcon className="w-16 h-20 mx-auto mb-4" />
        <div className="inline-block px-4 py-2 bg-background-tertiary border border-border-medium rounded-full text-xs font-bold uppercase tracking-widest text-foreground-secondary mb-6">
          D&D 5E COMPATIBLE
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Educational Challenges<br />
          <span className="gradient-text">Reimagined as Monsters</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg text-foreground-secondary leading-relaxed mb-8">
          Transform pedagogical obstacles into epic D&D encounters. Each creature represents a real barrier to game-based learning—with stat blocks, strategies, and solutions.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            onClick={() => onViewChange("bestiary")}
            className="h-14 px-8 rounded-full font-semibold text-base bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-glow hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore Monsters
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button
            onClick={() => onViewChange("dungeon-master")}
            variant="outline"
            className="h-14 px-8 rounded-full font-semibold text-base border-border-medium hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
          >
            <Wand2 className="w-5 h-5 mr-2" />
            AI Dungeon Master
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
        {[
          { value: "24", label: "Unique Monsters" },
          { value: "13", label: "Character Classes" },
          { value: "10", label: "Quest Arcs" },
          { value: "∞", label: "AI Scenarios" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-background-secondary/80 backdrop-blur-sm border border-border rounded-2xl p-6 text-center transition-all duration-300 hover:border-primary hover:shadow-md hover:-translate-y-1"
          >
            <div className="font-display text-4xl font-extrabold gradient-text mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-foreground-secondary font-semibold">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* About Section - Full Width */}
      <div 
        onClick={() => navigate("/about")}
        className="group cursor-pointer mb-8"
      >
        <div className="bg-gradient-to-r from-background-secondary/80 via-background-secondary/50 to-background-secondary/80 border border-border rounded-3xl transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 overflow-hidden">
          <div className="p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Compass className="w-10 h-10 text-primary" />
            </div>
            
            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">The Adventure</span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 leading-tight">
                Why Frame Obstacles as <span className="gradient-text">Monsters?</span>
              </h2>
              <p className="text-foreground-secondary leading-relaxed max-w-2xl">
                When we name our challenges, we can strategize against them. The Gameful Learning Bestiary transforms 
                abstract anxieties into concrete encounters—each with weaknesses to exploit and victory conditions to achieve.
              </p>
            </div>
            
            {/* CTA */}
            <div className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300 shrink-0">
              Discover the Metaphor
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* AI DM & Classes Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {/* AI Dungeon Master */}
        <div 
          onClick={() => onViewChange("dungeon-master")}
          className="group cursor-pointer"
        >
          <div className="h-full bg-gradient-to-br from-primary/10 via-background-secondary/50 to-secondary/10 border border-primary/30 rounded-3xl transition-all duration-300 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10">
            <div className="p-6 md:p-8 flex flex-col h-full">
              {/* Icon + Label */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-lg">
                  <Wand2 className="w-7 h-7 text-primary-foreground" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  AI-Powered
                </span>
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 leading-tight">
                  Your Personal <span className="gradient-text">Dungeon Master</span>
                </h2>
                
                <p className="text-foreground-secondary leading-relaxed text-sm">
                  Generate personalized encounter scenarios tailored to your teaching discipline, class size, and specific challenges.
                </p>
              </div>
              
              <div className="inline-flex items-center gap-2 text-primary font-semibold mt-4 group-hover:gap-3 transition-all duration-300">
                Generate Encounter
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Classes Section */}
        <div 
          onClick={() => onViewChange("classes")}
          className="group cursor-pointer"
        >
          <div className="h-full bg-background-secondary/50 border border-border rounded-3xl transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
            <div className="p-6 md:p-8 flex flex-col h-full">
              {/* Icon + Label */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Stakeholder Roles</span>
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 leading-tight">
                  Discover Your <span className="gradient-text">Adventurer Class</span>
                </h2>
                
                <p className="text-foreground-secondary leading-relaxed text-sm">
                  Whether you're a Teacher, Admin, Designer, or Researcher—find your role in the battle against educational barriers.
                </p>
              </div>
              
              <div className="inline-flex items-center gap-2 text-primary font-semibold mt-4 group-hover:gap-3 transition-all duration-300">
                Explore Classes
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          icon={Dice5}
          title="Battle-Ready Stats"
          subtitle="D&D 5E Compatible"
          description="Complete stat blocks with abilities, actions, and challenge ratings ready for your tabletop sessions."
        />
        <FeatureCard
          icon={GraduationCap}
          title="Research-Backed"
          subtitle="Evidence-Based"
          description="Each monster correlates to actual educational research and documented practitioner experiences."
        />
        <FeatureCard
          icon={Shield}
          title="Defeat Strategies"
          subtitle="Battle-Tested"
          description="Actionable interventions to overcome real-world pedagogical challenges in your classroom."
        />
      </div>
    </div>
  );
};
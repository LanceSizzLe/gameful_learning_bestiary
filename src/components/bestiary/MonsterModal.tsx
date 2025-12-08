import { useState, useEffect } from "react";
import { 
  X, Quote, Sword, Shield, Heart, Brain, Eye, Zap, 
  Footprints, Languages, Target, Sparkles, BookOpen,
  Building2, FlaskConical, BarChart3, FileText, 
  Users, Settings, Gamepad2, Hand, Search, RefreshCcw,
  GraduationCap, Scroll, MapPin, Ghost, Crown, Clock,
  Gem, Link2, Flame, Snowflake, AlertTriangle, Check, ScrollText, Skull
} from "lucide-react";
import type { Monster } from "@/data/bestiaryData";
import { BESTIARY_DATA } from "@/data/bestiaryData";
import { Button } from "@/components/ui/button";
import { useQuest } from "@/contexts/QuestContext";
import { useClass } from "@/contexts/ClassContext";
import { TacticalAssembly } from "./TacticalAssembly";
import { useToast } from "@/hooks/use-toast";
import { ParallaxMonsterCard } from "./ParallaxMonsterCard";
import { ViewToggle } from "./ViewToggle";
import { EvidenceView } from "./EvidenceView";
import { cn } from "@/lib/utils";
import { getMonsterRelationForClass } from "@/data/classMonsterRelations";
import { DND_CLASSES } from "@/data/classData";

interface MonsterModalProps {
  monster: Monster | null;
  onClose: () => void;
}

const strategyIcons: Record<string, React.ElementType> = {
  "building": Building2,
  "flask-conical": FlaskConical,
  "chart-bar": BarChart3,
  "file-text": FileText,
  "eye": Eye,
  "target": Target,
  "heart": Heart,
  "list-checks": Scroll,
  "refresh-ccw": RefreshCcw,
  "graduation-cap": GraduationCap,
  "users": Users,
  "shield": Shield,
  "settings": Settings,
  "gamepad-2": Gamepad2,
  "search": Search,
  "recycle": RefreshCcw,
  "hand": Hand,
};

const abilityIcons: Record<string, React.ElementType> = {
  str: Sword,
  dex: Zap,
  con: Shield,
  int: Brain,
  wis: Eye,
  cha: Sparkles,
};

const abilityLabels: Record<string, string> = {
  str: "STR",
  dex: "DEX",
  con: "CON",
  int: "INT",
  wis: "WIS",
  cha: "CHA",
};

export const MonsterModal = ({ monster, onClose }: MonsterModalProps) => {
  const [showTacticalAssembly, setShowTacticalAssembly] = useState(false);
  const [isRealWorldView, setIsRealWorldView] = useState(false);
  const { getActiveQuestsForMonster, awardTallyMark, hasTallyForMonster } = useQuest();
  const { selectedClassId, selectedClass } = useClass();
  const { toast } = useToast();

  useEffect(() => {
    if (monster) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [monster]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !showTacticalAssembly) onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose, showTacticalAssembly]);

  if (!monster) return null;

  const theme = BESTIARY_DATA.themes[monster.theme];
  const category = BESTIARY_DATA.categories[monster.category];
  const activeQuests = getActiveQuestsForMonster(monster.id);
  const classRelation = selectedClassId ? getMonsterRelationForClass(selectedClassId, monster.id) : null;

  const handleTacticalComplete = () => {
    awardTallyMark(monster.id);
    toast({
      title: "Tally Mark Acquired!",
      description: `You've earned a strategy tally for ${monster.name}!`,
    });
  };

  return (
    <>
    <div className="fixed inset-0 z-[9999] flex items-start lg:items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal Content - Two column layout on large screens */}
      <div className="relative w-full max-w-6xl my-4 sm:my-8 flex flex-col lg:flex-row gap-4 lg:gap-6 lg:items-stretch">
        
        {/* Left Column - Parallax Card (hidden on mobile, shown on lg+) */}
        <div className="hidden lg:block lg:w-[380px] xl:w-[420px] lg:shrink-0">
          <ParallaxMonsterCard monster={monster} className="h-full" />
        </div>
        
        {/* Right Column - Details */}
        <div className="flex-1 min-w-0 bg-background border border-border-medium rounded-2xl shadow-2xl overflow-hidden animate-modal-slide flex flex-col">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border-medium bg-background-elevated flex items-center justify-center z-20 transition-all duration-200 hover:bg-primary hover:border-primary hover:text-primary-foreground hover:rotate-90"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          
          {/* Scrollable content */}
          <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 max-h-[85vh] lg:max-h-[80vh] scrollbar-thin space-y-5 sm:space-y-6">
          
          {/* 1. Name, Tagline, and View Toggle */}
          <header className="pr-10 sm:pr-12">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-1">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                {monster.name}
              </h1>
              <ViewToggle 
                isRealWorld={isRealWorldView} 
                onToggle={() => setIsRealWorldView(!isRealWorldView)} 
              />
            </div>
            <p className="text-base sm:text-lg text-foreground-secondary italic mt-1">
              {monster.tagline}
            </p>
          </header>

          {/* 2. Category and Theme Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span 
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide border"
              style={{ 
                backgroundColor: `${category?.color}20`,
                borderColor: category?.color,
                color: category?.color 
              }}
            >
              <Building2 className="w-3 h-3" />
              <span className="truncate max-w-[120px] sm:max-w-none">{monster.category}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium uppercase tracking-wide bg-background-tertiary text-foreground-secondary border border-border">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="truncate max-w-[80px] sm:max-w-none">{theme?.label || monster.theme}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide bg-gradient-to-r from-danger to-pink-500 text-white">
              <Target className="w-3 h-3" />
              CR {monster.cr}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium uppercase tracking-wide bg-primary/10 text-primary border border-primary/30">
              {monster.affinity.charAt(0).toUpperCase() + monster.affinity.slice(1)}
            </span>
          </div>

          {/* Content based on view toggle */}
          {isRealWorldView ? (
            <EvidenceView monster={monster} />
          ) : (
            <>
          {/* 3. Summary and Environment */}
          <section className="space-y-2">
            <p className="text-foreground text-sm sm:text-base leading-relaxed">{monster.summary}</p>
            <p className="text-foreground-secondary text-xs sm:text-sm flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{monster.environment}</span>
            </p>
          </section>

          {/* 4. Visual Identity Section */}
          {monster.appearance && (
            <section className="space-y-3">
              <p className="text-foreground leading-relaxed">
                {monster.appearance.description}
              </p>
              {monster.appearance.keyFeatures && monster.appearance.keyFeatures.length > 0 && (
                <ul className="space-y-1.5 pl-4">
                  {monster.appearance.keyFeatures.map((feature, i) => (
                    <li key={i} className="text-foreground-secondary text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              <div className="h-px bg-gradient-to-r from-primary/50 via-primary/20 to-transparent mt-4" />
            </section>
          )}

          {/* 5. Lore Section */}
          {monster.lore && (
            <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-amber-500/20">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Lore & Origins
                </h2>
              </div>
              
              <div className="p-3 sm:p-5 space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border">
                    <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400/80 mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Origin
                    </h3>
                    <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.lore.origin}</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border">
                    <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400/80 mb-2 flex items-center gap-1.5">
                      <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Behaviour
                    </h3>
                    <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.lore.behaviour}</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border">
                    <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400/80 mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Habitat
                    </h3>
                    <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.lore.habitat}</p>
                  </div>
                </div>
                
                {monster.lore.legends && monster.lore.legends.length > 0 && (
                  <div className="border-t border-border pt-3 sm:pt-4">
                    <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400/80 mb-2 sm:mb-3 flex items-center gap-1.5">
                      <ScrollText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Legends & Tales
                    </h3>
                    <div className="space-y-2 sm:space-y-3">
                      {monster.lore.legends.map((legend, i) => (
                        <blockquote key={i} className="text-foreground-secondary text-xs sm:text-sm italic bg-background/30 border-l-2 sm:border-l-3 border-amber-500/50 pl-3 sm:pl-4 pr-2 sm:pr-3 py-2 rounded-r-lg leading-relaxed">
                          {legend}
                        </blockquote>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 6. Stat Block */}
          {monster.stats && (
            <section className="bg-background-secondary border border-border-medium rounded-xl overflow-hidden">
              {/* Stat Block Header */}
              <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-primary/30">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <Scroll className="w-4 h-4 sm:w-5 sm:h-5" />
                  Stat Block
                </h2>
              </div>
              
              <div className="p-3 sm:p-4 space-y-3 sm:space-y-4 font-mono text-xs sm:text-sm">
                {/* Size, Type, Alignment */}
                <div className="text-foreground">
                  <span className="text-primary font-bold">{monster.stats.size} {monster.stats.type}</span>
                  <span className="text-foreground-secondary ml-2">• {monster.stats.alignment}</span>
                </div>
                
                <div className="h-px bg-primary/30" />
                
                {/* AC, HP, Speed */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="text-foreground-secondary">AC</span>
                    <span className="text-foreground font-bold">{monster.stats.ac}</span>
                    {monster.stats.acNote && <span className="text-foreground-secondary text-xs">({monster.stats.acNote})</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-danger" />
                    <span className="text-foreground-secondary">HP</span>
                    <span className="text-foreground font-bold">{monster.stats.hp}</span>
                    <span className="text-foreground-secondary text-xs">({monster.stats.hpDice})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Footprints className="w-4 h-4 text-primary" />
                    <span className="text-foreground-secondary">Speed</span>
                    <span className="text-foreground font-bold">
                      {monster.stats.speed.walk}
                      {monster.stats.speed.fly && `, fly ${monster.stats.speed.fly}`}
                      {monster.stats.speed.climb && `, climb ${monster.stats.speed.climb}`}
                    </span>
                  </div>
                </div>
                
                <div className="h-px bg-primary/30" />
                
                {/* Ability Scores Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {(['str', 'dex', 'con', 'int', 'wis', 'cha'] as const).map((ability) => {
                    const Icon = abilityIcons[ability];
                    const score = monster.stats!.abilities[ability];
                    return (
                      <div key={ability} className="bg-background-tertiary border border-border rounded-lg p-2 text-center">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mx-auto mb-1" />
                        <div className="text-[9px] sm:text-[10px] font-bold uppercase text-foreground-secondary">{abilityLabels[ability]}</div>
                        <div className="text-base sm:text-lg font-bold text-foreground">{score.score}</div>
                        <div className="text-[10px] sm:text-xs text-foreground-secondary">
                          ({score.modifier >= 0 ? '+' : ''}{score.modifier})
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="h-px bg-primary/30" />
                
                {/* Senses, Languages, Skills */}
                <div className="space-y-2 text-sm">
                  {monster.stats.skills && (
                    <div className="flex gap-2">
                      <span className="text-primary font-bold min-w-[80px]">Skills</span>
                      <span className="text-foreground-secondary">
                        {Object.entries(monster.stats.skills).map(([k, v]) => `${k.charAt(0).toUpperCase() + k.slice(1)} +${v}`).join(', ')}
                      </span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Eye className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground-secondary">{monster.stats.senses}</span>
                  </div>
                  <div className="flex gap-2">
                    <Languages className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground-secondary">{monster.stats.languages}</span>
                  </div>
                  <div className="flex gap-2">
                    <Target className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground font-bold">Challenge {monster.cr}</span>
                  </div>
                </div>
                
                {/* Special Traits */}
                {monster.stats.specialTraits && monster.stats.specialTraits.length > 0 && (
                  <>
                    <div className="h-px bg-primary/30" />
                    <div className="space-y-2">
                      {monster.stats.specialTraits.map((trait, i) => (
                        <p key={i} className="text-sm">
                          <span className="text-foreground font-bold italic">{trait.name}.</span>{' '}
                          <span className="text-foreground-secondary">{trait.description}</span>
                        </p>
                      ))}
                    </div>
                  </>
                )}
                
                {/* Actions */}
                {monster.stats.actions && monster.stats.actions.length > 0 && (
                  <>
                    <div className="bg-gradient-to-r from-primary/20 to-transparent -mx-4 px-4 py-1.5 border-y border-primary/30">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Actions</h3>
                    </div>
                    <div className="space-y-2">
                      {monster.stats.actions.map((action, i) => (
                        <p key={i} className="text-sm">
                          <span className="text-foreground font-bold italic">{action.name}.</span>{' '}
                          {action.type && <span className="text-foreground-secondary italic">{action.type}: </span>}
                          <span className="text-foreground-secondary">{action.description || action.effect}</span>
                        </p>
                      ))}
                    </div>
                  </>
                )}
                
                {/* Reactions */}
                {monster.stats.reactions && monster.stats.reactions.length > 0 && (
                  <>
                    <div className="bg-gradient-to-r from-primary/20 to-transparent -mx-4 px-4 py-1.5 border-y border-primary/30">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Reactions</h3>
                    </div>
                    <div className="space-y-2">
                      {monster.stats.reactions.map((reaction, i) => (
                        <p key={i} className="text-sm">
                          <span className="text-foreground font-bold italic">{reaction.name}.</span>{' '}
                          {reaction.trigger && <span className="text-foreground-secondary italic">Trigger: {reaction.trigger}. </span>}
                          <span className="text-foreground-secondary">{reaction.effect}</span>
                        </p>
                      ))}
                    </div>
                  </>
                )}
                
                {/* Legendary indicator */}
                {monster.stats.legendary && (
                  <>
                    <div className="bg-gradient-to-r from-warning/20 to-transparent -mx-4 px-4 py-1.5 border-y border-warning/30">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-warning flex items-center gap-2">
                        <Crown className="w-4 h-4" />
                        Legendary Creature
                      </h3>
                    </div>
                  </>
                )}
              </div>
            </section>
          )}

          {/* 7. Tactics */}
          {monster.tactics && (
            <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-danger/20 via-danger/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-danger/20">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-danger flex items-center gap-2">
                  <Sword className="w-4 h-4 sm:w-5 sm:h-5" />
                  Combat Tactics
                </h2>
              </div>
              
              <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {monster.tactics.combat && (
                    <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border">
                      <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-danger/80 mb-2 flex items-center gap-1.5">
                        <Sword className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Combat
                      </h3>
                      <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.tactics.combat}</p>
                    </div>
                  )}
                  {monster.tactics.social && (
                    <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border">
                      <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-danger/80 mb-2 flex items-center gap-1.5">
                        <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Social
                      </h3>
                      <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.tactics.social}</p>
                    </div>
                  )}
                  {monster.tactics.lair && (
                    <div className="bg-background/50 rounded-lg p-3 sm:p-4 border border-border md:col-span-2">
                      <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-danger/80 mb-2 flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Lair
                      </h3>
                      <p className="text-foreground text-xs sm:text-sm leading-relaxed">{monster.tactics.lair}</p>
                    </div>
                  )}
                </div>
                
                {monster.tactics.weaknesses && monster.tactics.weaknesses.length > 0 && (
                  <div className="border-t border-border pt-3 sm:pt-4">
                    <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-success mb-2 sm:mb-3 flex items-center gap-1.5">
                      <Target className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Exploitable Weaknesses
                    </h3>
                    <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                      {monster.tactics.weaknesses.map((weakness, i) => (
                        <li key={i} className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 bg-success/10 text-success rounded-lg border border-success/30 font-medium">
                          {weakness}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 8. Defeat Strategies */}
          {monster.defeatStrategies && monster.defeatStrategies.length > 0 && (
            <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-success/20 via-success/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-success/20">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-success flex items-center gap-2">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                  Defeat Strategies
                </h2>
              </div>
              
              <div className="p-3 sm:p-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {monster.defeatStrategies.map((strategy, i) => {
                    const StratIcon = strategyIcons[strategy.icon] || Target;
                    return (
                      <div 
                        key={i} 
                        className="bg-background/50 border border-border rounded-xl p-3 sm:p-4 hover:border-success/50 hover:bg-success/5 transition-all duration-200"
                      >
                        <div className="flex items-start gap-2.5 sm:gap-3 mb-3">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-success/20 to-success/5 border border-success/30 flex items-center justify-center shrink-0">
                            <StratIcon className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-foreground text-sm sm:text-base">{strategy.name}</h4>
                            <p className="text-foreground-secondary text-xs sm:text-sm mt-1 leading-relaxed">{strategy.description}</p>
                          </div>
                        </div>
                        
                        {strategy.tactics && strategy.tactics.length > 0 && (
                          <ul className="space-y-1.5 mb-3 sm:mb-4 pl-1">
                            {strategy.tactics.slice(0, 3).map((t, j) => (
                              <li key={j} className="text-foreground-secondary text-xs sm:text-sm flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 sm:mt-2 shrink-0" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                        
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2 border-t border-border">
                          <span className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 bg-warning/10 text-warning rounded-lg border border-warning/30 font-medium inline-flex items-center gap-1">
                            <AlertTriangle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            {strategy.difficulty}
                          </span>
                          <span className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 bg-success/10 text-success rounded-lg border border-success/30 font-medium inline-flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            {strategy.effectiveness}
                          </span>
                          <span className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 bg-info/10 text-info rounded-lg border border-info/30 font-medium inline-flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            {strategy.timeframe}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Class-Specific Strategy Section */}
          {classRelation && selectedClass && (
            <section className="bg-gradient-to-br from-primary/5 via-background-secondary/50 to-secondary/5 border-2 border-primary/30 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-primary/20">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  {selectedClass.name} Strategy
                </h2>
              </div>
              
              <div className="p-4 sm:p-5 space-y-4">
                {/* Threat Level */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-foreground-secondary">Threat Level:</span>
                  <span className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase",
                    classRelation.threatLevel === "low" && "bg-success/20 text-success border border-success/30",
                    classRelation.threatLevel === "medium" && "bg-warning/20 text-warning border border-warning/30",
                    classRelation.threatLevel === "high" && "bg-danger/20 text-danger border border-danger/30",
                    classRelation.threatLevel === "extreme" && "bg-red-900/30 text-red-400 border border-red-500/30"
                  )}>
                    {classRelation.threatLevel === "extreme" && <Skull className="w-3 h-3" />}
                    {classRelation.threatLevel === "high" && <AlertTriangle className="w-3 h-3" />}
                    {classRelation.threatLevel}
                  </span>
                  {classRelation.isVulnerable && (
                    <span className="text-xs px-2 py-0.5 rounded bg-danger/20 text-danger border border-danger/30 font-bold">
                      Class Weakness
                    </span>
                  )}
                  {classRelation.isStrong && (
                    <span className="text-xs px-2 py-0.5 rounded bg-success/20 text-success border border-success/30 font-bold">
                      Class Strength
                    </span>
                  )}
                </div>
                
                {/* Vulnerability/Strength Reason */}
                {classRelation.vulnerabilityReason && (
                  <div className="bg-danger/5 border border-danger/20 rounded-lg p-3">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-danger mb-1.5 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Why {selectedClass.name}s Struggle
                    </h4>
                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {classRelation.vulnerabilityReason}
                    </p>
                  </div>
                )}
                
                {classRelation.strengthReason && (
                  <div className="bg-success/5 border border-success/20 rounded-lg p-3">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-success mb-1.5 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      Why {selectedClass.name}s Excel
                    </h4>
                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {classRelation.strengthReason}
                    </p>
                  </div>
                )}
                
                {/* Class-Specific Strategy Tip */}
                {classRelation.strategyTip && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-primary mb-1.5 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      {selectedClass.name} Battle Tip
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {classRelation.strategyTip}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 9. Connections, Variants, Treasures */}
          {(monster.connections || monster.variants || monster.treasures) && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Connections */}
              {monster.connections && (
                <div className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-500/20 via-violet-500/10 to-transparent px-3 sm:px-4 py-2 sm:py-2.5 border-b border-violet-500/20 group relative cursor-help">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-violet-400 flex items-center gap-2">
                      <Link2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="truncate">Connections</span>
                    </h2>
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                      Monster Connections & Relationships
                    </span>
                  </div>
                  <div className="p-3 sm:p-4 space-y-3">
                    {monster.connections.alliedWith && monster.connections.alliedWith.length > 0 && (
                      <div>
                        <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground-secondary mb-1.5">Allies</h3>
                        <div className="flex flex-wrap gap-1.5">
                          {monster.connections.alliedWith.map((ally, i) => (
                            <span 
                              key={i} 
                              className="text-xs px-2 py-1 bg-violet-500/10 text-violet-300 rounded-lg border border-violet-500/30 cursor-help group relative"
                            >
                              <span className="block max-w-[100px] truncate">{ally}</span>
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                                {ally}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {monster.connections.strengthenedBy && monster.connections.strengthenedBy.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-danger mb-1.5 flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          Strengthened By
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {monster.connections.strengthenedBy.map((str, i) => (
                            <span 
                              key={i} 
                              className="text-xs px-2 py-1 bg-danger/10 text-danger rounded-lg border border-danger/30 cursor-help group relative"
                            >
                              <span className="block max-w-[100px] truncate">{str}</span>
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                                {str}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {monster.connections.weakenedBy && monster.connections.weakenedBy.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-info mb-1.5 flex items-center gap-1">
                          <Snowflake className="w-3 h-3" />
                          Weakened By
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {monster.connections.weakenedBy.map((weak, i) => (
                            <span 
                              key={i} 
                              className="text-xs px-2 py-1 bg-info/10 text-info rounded-lg border border-info/30 cursor-help group relative"
                            >
                              <span className="block max-w-[100px] truncate">{weak}</span>
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                                {weak}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {monster.connections.lore && (
                      <p className="text-foreground-secondary text-xs italic pt-2 border-t border-border">{monster.connections.lore}</p>
                    )}
                  </div>
                </div>
              )}
              
              {/* Variants */}
              {monster.variants && monster.variants.length > 0 && (
                <div className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500/20 via-cyan-500/10 to-transparent px-3 sm:px-4 py-2 sm:py-2.5 border-b border-cyan-500/20 group relative cursor-help">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                      <Ghost className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="truncate">Variants</span>
                    </h2>
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                      Alternative Forms & Subspecies
                    </span>
                  </div>
                  <div className="p-3 sm:p-4 space-y-3">
                    {monster.variants.map((variant, i) => (
                      <div key={i} className="bg-background/50 rounded-lg p-2.5 sm:p-3 border border-border group relative">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span 
                            className="font-bold text-foreground text-xs sm:text-sm max-w-[130px] truncate cursor-help"
                          >
                            {variant.name}
                          </span>
                          <span className="text-[10px] sm:text-xs px-2 py-0.5 bg-danger/20 text-danger rounded-full font-bold whitespace-nowrap">CR {variant.cr}</span>
                        </div>
                        <p className="text-foreground-secondary text-[11px] sm:text-xs leading-relaxed">{variant.changes}</p>
                        {/* Full name tooltip - always visible on hover */}
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                          {variant.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Treasures */}
              {monster.treasures && monster.treasures.length > 0 && (
                <div className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-yellow-500/20 via-yellow-500/10 to-transparent px-3 sm:px-4 py-2 sm:py-2.5 border-b border-yellow-500/20 group relative cursor-help">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-yellow-400 flex items-center gap-2">
                      <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="truncate">Treasures</span>
                    </h2>
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                      Loot & Artefacts Dropped
                    </span>
                  </div>
                  <div className="p-3 sm:p-4 space-y-3">
                    {monster.treasures.map((treasure, i) => (
                      <div key={i} className="bg-background/50 rounded-lg p-2.5 sm:p-3 border border-border group relative">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span 
                            className="font-bold text-foreground text-xs sm:text-sm max-w-[130px] truncate cursor-help"
                          >
                            {treasure.name}
                          </span>
                          <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${
                            treasure.rarity === 'Legendary' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                            treasure.rarity === 'Very Rare' ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' :
                            treasure.rarity === 'Rare' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                            treasure.rarity === 'Uncommon' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                            'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                          }`}>
                            {treasure.rarity}
                          </span>
                        </div>
                        <p className="text-foreground-secondary text-[11px] sm:text-xs leading-relaxed">{treasure.description}</p>
                        {/* Full name tooltip - always visible on hover */}
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background-elevated border border-border-medium rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100] text-xs text-foreground whitespace-nowrap pointer-events-none">
                          {treasure.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Active Quests Panel */}
          {activeQuests.length > 0 && (
            <section className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent px-5 py-3 border-b border-primary/30">
                <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <ScrollText className="w-5 h-5" />
                  Active Quests
                </h2>
              </div>
              <div className="p-4 space-y-3">
                {activeQuests.map(quest => {
                  const hasTally = hasTallyForMonster(quest.id, monster.id);
                  return (
                    <div 
                      key={quest.id}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        hasTally 
                          ? "bg-success/10 border-success/30" 
                          : "bg-background border-border"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          hasTally ? "border-success bg-success" : "border-border"
                        }`}>
                          {hasTally && <Check className="w-3 h-3 text-success-foreground" />}
                        </div>
                        <span className="font-medium text-sm">{quest.title}</span>
                      </div>
                      {hasTally && (
                        <span className="text-xs text-success font-medium">Tally Acquired</span>
                      )}
                    </div>
                  );
                })}
              
                {/* Tactical Assembly Button */}
                {!activeQuests.every(q => hasTallyForMonster(q.id, monster.id)) && (
                  <Button
                    onClick={() => setShowTacticalAssembly(true)}
                    className="w-full gap-2 mt-2"
                  >
                    <Target className="w-4 h-4" />
                    Begin Tactical Assembly (10 AP Challenge)
                  </Button>
                )}
              </div>
            </section>
          )}

          {/* 10. Quotes */}
          {monster.quotes && monster.quotes.length > 0 && (
            <section className="bg-background-secondary/30 border border-border rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-foreground-secondary/10 via-foreground-secondary/5 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-border">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground-secondary flex items-center gap-2">
                  <Quote className="w-4 h-4 sm:w-5 sm:h-5" />
                  Signature Phrases
                </h2>
              </div>
              <div className="p-3 sm:p-4">
                <div className="grid gap-2 sm:gap-3 sm:grid-cols-2">
                  {monster.quotes.map((quote, i) => (
                    <blockquote 
                      key={i} 
                      className="relative bg-background/50 border border-border rounded-xl p-3 sm:p-4 pl-9 sm:pl-11 hover:border-primary/30 transition-colors"
                    >
                      <Quote className="absolute left-2.5 sm:left-3 top-2.5 sm:top-3 w-4 h-4 sm:w-5 sm:h-5 text-primary opacity-60" />
                      <p className="text-foreground italic text-xs sm:text-sm leading-relaxed">
                        "{quote}"
                      </p>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>
          )}
            </>
          )}
          
          </div>
        </div>
      </div>
    </div>
    
    {/* Tactical Assembly Modal */}
    {showTacticalAssembly && (
      <TacticalAssembly
        monster={monster}
        onClose={() => setShowTacticalAssembly(false)}
        onComplete={handleTacticalComplete}
      />
    )}
    </>
  );
};

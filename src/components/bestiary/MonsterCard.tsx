import { ChevronRight, Building2, Palette, EyeOff, Settings, BarChart3, AlertTriangle, Shield, Skull } from "lucide-react";
import type { Monster } from "@/data/bestiaryData";
import { BESTIARY_DATA } from "@/data/bestiaryData";
import { useTilt } from "@/hooks/use-tilt";
import { getMonsterImage } from "@/data/monsterImages";
import { getDifficultyByValue } from "@/data/difficultyConfig";
import { getAffinityByValue } from "@/data/affinityConfig";
import { useClass } from "@/contexts/ClassContext";
import { getMonsterRelationForClass } from "@/data/classMonsterRelations";

interface MonsterCardProps {
  monster: Monster;
  onClick: () => void;
}

const categoryIcons: Record<string, React.ElementType> = {
  "Administrative Adversaries": Building2,
  "Design Dilemmas": Palette,
  "Engagement Eaters": EyeOff,
  "Technical Terrors": Settings,
  "Evaluation Enigmas": BarChart3,
};

const threatConfig: Record<string, { 
  bg: string; 
  text: string; 
  border: string; 
  icon: React.ElementType;
  glow: string;
  ribbonBg: string;
}> = {
  low: { 
    bg: "bg-success/20", 
    text: "text-success", 
    border: "border-success/50", 
    icon: Shield,
    glow: "0 0 20px rgba(34, 197, 94, 0.4), inset 0 0 20px rgba(34, 197, 94, 0.1)",
    ribbonBg: "from-success to-emerald-600"
  },
  medium: { 
    bg: "bg-warning/20", 
    text: "text-warning", 
    border: "border-warning/50", 
    icon: AlertTriangle,
    glow: "0 0 20px rgba(234, 179, 8, 0.4), inset 0 0 20px rgba(234, 179, 8, 0.1)",
    ribbonBg: "from-warning to-amber-600"
  },
  high: { 
    bg: "bg-danger/20", 
    text: "text-danger", 
    border: "border-danger/50", 
    icon: AlertTriangle,
    glow: "0 0 25px rgba(239, 68, 68, 0.5), inset 0 0 20px rgba(239, 68, 68, 0.1)",
    ribbonBg: "from-danger to-red-700"
  },
  extreme: { 
    bg: "bg-red-900/30", 
    text: "text-red-400", 
    border: "border-red-500/50", 
    icon: Skull,
    glow: "0 0 30px rgba(220, 38, 38, 0.6), 0 0 60px rgba(220, 38, 38, 0.3), inset 0 0 30px rgba(220, 38, 38, 0.15)",
    ribbonBg: "from-red-600 to-red-900"
  },
};

export const MonsterCard = ({ monster, onClick }: MonsterCardProps) => {
  const Icon = categoryIcons[monster.category] || Building2;
  const theme = BESTIARY_DATA.themes[monster.theme];
  const { ref, tiltStyle, handleMouseMove, handleMouseLeave } = useTilt(8);
  const monsterImage = getMonsterImage(monster.id);
  const difficulty = getDifficultyByValue(monster.difficulty);
  const affinity = getAffinityByValue(monster.affinity);
  const DifficultyIcon = difficulty.Icon;
  const { selectedClassId, selectedClass } = useClass();
  
  // Get class-specific threat info
  const classRelation = selectedClassId ? getMonsterRelationForClass(selectedClassId, monster.id) : null;

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + "...";
  };

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const isLegendary = monster.difficulty === "legendary";
  const threatLevel = classRelation?.threatLevel;
  const threat = threatLevel ? threatConfig[threatLevel] : null;

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...tiltStyle,
        '--affinity-glow': affinity.glowColor,
        '--threat-glow': threat?.glow || 'none',
        contain: 'layout style paint',
      } as React.CSSProperties}
      className={`group relative bg-background-secondary border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 will-change-transform ${
        isLegendary ? 'legendary-card' : ''
      } ${
        classRelation 
          ? `border-transparent shadow-[var(--threat-glow)]` 
          : 'border-border hover:border-transparent hover:shadow-[0_0_30px_var(--affinity-glow)]'
      }`}
    >
      {/* Threat Level Corner Ribbon */}
      {classRelation && threat && (
        <div className="absolute top-0 right-0 z-20 overflow-hidden w-24 h-24 pointer-events-none">
          <div 
            className={`absolute top-4 -right-8 w-32 text-center py-1 transform rotate-45 bg-gradient-to-r ${threat.ribbonBg} shadow-lg`}
          >
            <span className="text-[10px] font-black uppercase tracking-wider text-white drop-shadow-md flex items-center justify-center gap-1">
              {(() => {
                const ThreatIcon = threat.icon;
                return <ThreatIcon className="w-3 h-3" />;
              })()}
              {threatLevel}
            </span>
          </div>
        </div>
      )}

      {/* Vulnerability/Strength indicator - left edge */}
      {classRelation && (classRelation.isVulnerable || classRelation.isStrong) && (
        <div 
          className={`absolute left-0 top-0 bottom-0 w-1 z-10 ${
            classRelation.isVulnerable ? 'bg-gradient-to-b from-danger via-red-500 to-danger animate-pulse' : ''
          } ${
            classRelation.isStrong ? 'bg-gradient-to-b from-success via-emerald-400 to-success' : ''
          }`}
        />
      )}

      {/* Tarot-style image area */}
      <div className="aspect-[7/10] bg-gradient-to-br from-background-tertiary to-background-secondary flex items-center justify-center relative overflow-hidden">
        {monsterImage ? (
          <img 
            src={monsterImage} 
            alt={monster.name}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          <>
            {/* Decorative border frame */}
            <div className="absolute inset-3 border border-primary/20 rounded-lg pointer-events-none" />
            <div className="absolute inset-4 border border-primary/10 rounded-lg pointer-events-none" />
            
            {/* Background pattern */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 30%, hsl(var(--primary) / 0.3) 0%, transparent 50%),
                                  repeating-linear-gradient(45deg, transparent, transparent 20px, hsl(var(--border)) 20px, hsl(var(--border)) 21px)`
              }}
            />
            
            {/* Icon fallback */}
            <Icon className="w-20 h-20 text-primary/70 relative z-10 drop-shadow-lg" strokeWidth={1.5} />
          </>
        )}
        
        {/* Difficulty indicator - top left */}
        <div 
          className={`absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br ${difficulty.gradient} shadow-lg`}
          style={{ boxShadow: `0 0 10px ${difficulty.glowColor}` }}
        >
          <DifficultyIcon className="w-4 h-4 text-white drop-shadow-md" />
        </div>

        {/* CR badge on card */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-sm text-white shadow-lg">
          CR {monster.cr}
        </div>
        
        {/* Class strength/weakness badge at bottom */}
        {classRelation && (classRelation.isVulnerable || classRelation.isStrong) && (
          <div className="absolute bottom-3 left-3 right-3 flex justify-center">
            {classRelation.isVulnerable && (
              <div className="px-3 py-1.5 rounded-full bg-danger/90 backdrop-blur-sm shadow-lg shadow-danger/30 flex items-center gap-1.5 animate-pulse">
                <Skull className="w-3.5 h-3.5 text-white" />
                <span className="text-[10px] font-black uppercase tracking-wider text-white">
                  {selectedClass?.name} Weakness
                </span>
              </div>
            )}
            {classRelation.isStrong && (
              <div className="px-3 py-1.5 rounded-full bg-success/90 backdrop-blur-sm shadow-lg shadow-success/30 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-white" />
                <span className="text-[10px] font-black uppercase tracking-wider text-white">
                  {selectedClass?.name} Strength
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Body */}
      <div className="p-4">
        <h3 className="font-serif text-xl font-bold mb-1 line-clamp-1">{monster.name}</h3>
        <p className="text-foreground-secondary text-xs italic mb-3 line-clamp-2">{monster.tagline}</p>
        
        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span 
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-gradient-to-r ${affinity.gradient} text-white`}
          >
            {capitalizeFirst(monster.affinity)}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-background-tertiary text-foreground-secondary border border-border">
            {theme?.label || monster.theme}
          </span>
        </div>
        
        {/* Summary */}
        <p className="text-foreground-secondary text-xs leading-relaxed mb-3 line-clamp-3">
          {truncateText(monster.summary, 100)}
        </p>
        
        {/* Read more */}
        <div className="inline-flex items-center gap-1 text-primary font-semibold text-xs group/link">
          View Details
          <ChevronRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
        </div>
      </div>
    </div>
  );
};

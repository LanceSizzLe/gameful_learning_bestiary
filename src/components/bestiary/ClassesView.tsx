import { useState } from "react";
import { 
  WandSparkles, Cog, Music, Leaf, Activity, Compass, 
  Shield, Book, Search, Handshake, Sparkles, Flame, Code,
  ChevronDown, ChevronUp, Users, Check
} from "lucide-react";
import { DND_CLASSES, STAKEHOLDER_ROLES, ROLE_CATEGORIES, DnDClass, StakeholderRole } from "@/data/classData";
import { useClass } from "@/contexts/ClassContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const classIcons: Record<string, React.ElementType> = {
  "wand-sparkles": WandSparkles,
  "cog": Cog,
  "music": Music,
  "leaf": Leaf,
  "activity": Activity,
  "compass": Compass,
  "shield": Shield,
  "book": Book,
  "search": Search,
  "handshake": Handshake,
  "sparkles": Sparkles,
  "flame": Flame,
  "code": Code,
};

export const ClassesView = () => {
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'classes' | 'roles'>('classes');
  const { selectedClassId, setSelectedClass } = useClass();
  const { toast } = useToast();

  const handleToggleExpand = (classId: string) => {
    setExpandedClasses(prev => {
      const next = new Set(prev);
      if (next.has(classId)) {
        next.delete(classId);
      } else {
        next.add(classId);
      }
      return next;
    });
  };

  const handleSelectClass = (classId: string, className: string) => {
    if (selectedClassId === classId) {
      setSelectedClass(null);
      toast({
        title: "Class Deselected",
        description: "You're no longer viewing as a specific class.",
      });
    } else {
      setSelectedClass(classId);
      toast({
        title: `Class Selected: ${className}`,
        description: "Monster threat ratings and strategies will now be personalized to your class.",
      });
    }
  };

  const getRolesForClass = (classId: string): StakeholderRole[] => {
    return STAKEHOLDER_ROLES.filter(role => role.classId === classId);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-2 flex items-center gap-3">
            <Users className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            Adventurer Classes
          </h2>
          <p className="text-base sm:text-lg text-foreground-secondary">
            Game development stakeholders mapped to D&D archetypes
          </p>
        </div>
        
        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-background-secondary border border-border rounded-lg p-1">
          <button
            onClick={() => setViewMode('classes')}
            className={cn(
              "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
              viewMode === 'classes' 
                ? "bg-primary text-primary-foreground" 
                : "text-foreground-secondary hover:text-foreground"
            )}
          >
            By Class
          </button>
          <button
            onClick={() => setViewMode('roles')}
            className={cn(
              "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
              viewMode === 'roles' 
                ? "bg-primary text-primary-foreground" 
                : "text-foreground-secondary hover:text-foreground"
            )}
          >
            By Role
          </button>
        </div>
      </div>

      {viewMode === 'classes' ? (
        /* Classes Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(DND_CLASSES).map((dndClass) => {
            const ClassIcon = classIcons[dndClass.icon] || Sparkles;
            const roles = getRolesForClass(dndClass.id);
            const isExpanded = expandedClasses.has(dndClass.id);
            const isSelected = selectedClassId === dndClass.id;

            return (
              <div
                key={dndClass.id}
                className={cn(
                  "border rounded-2xl overflow-hidden bg-background-secondary transition-all duration-300",
                  isSelected 
                    ? "border-primary shadow-lg shadow-primary/10" 
                    : "border-border-medium hover:border-primary/30"
                )}
              >
                {/* Class Header */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Icon */}
                    <div 
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 border"
                      style={{ 
                        backgroundColor: `${dndClass.colour}20`,
                        borderColor: `${dndClass.colour}50`
                      }}
                    >
                      <ClassIcon 
                        className="w-6 h-6 sm:w-7 sm:h-7" 
                        style={{ color: dndClass.colour }}
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 
                          className="font-serif text-xl sm:text-2xl font-bold"
                          style={{ color: dndClass.colour }}
                        >
                          {dndClass.name}
                        </h3>
                        <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-background-tertiary text-foreground-secondary border border-border font-mono">
                          {dndClass.hitDie}
                        </span>
                      </div>
                      
                      <p className="text-foreground-secondary text-sm leading-relaxed mb-2">
                        {dndClass.description}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs text-foreground-secondary">
                        <span className="flex items-center gap-1">
                          <span className="font-bold text-foreground">Primary:</span>
                          {dndClass.primaryAbility}
                        </span>
                        <span 
                          className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                          style={{ 
                            backgroundColor: `${dndClass.colour}20`,
                            color: dndClass.colour
                          }}
                        >
                          {roles.length} Role{roles.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                    
                    {/* Expand Button */}
                    <button
                      onClick={() => handleToggleExpand(dndClass.id)}
                      className="shrink-0 w-8 h-8 rounded-lg bg-background-tertiary border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 transition-all"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                
                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-border space-y-4">
                    {/* Flavour Text */}
                    <blockquote 
                      className="text-sm italic border-l-3 pl-4 py-2"
                      style={{ 
                        borderColor: dndClass.colour,
                        color: `${dndClass.colour}CC`
                      }}
                    >
                      {dndClass.flavourText}
                    </blockquote>
                    
                    {/* Strengths & Challenges */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-success/5 border border-success/20 rounded-xl p-3">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-success mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {dndClass.strengths.map((s, i) => (
                            <li key={i} className="text-xs text-foreground-secondary flex items-start gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-success mt-1.5 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-warning/5 border border-warning/20 rounded-xl p-3">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-warning mb-2">Challenges</h4>
                        <ul className="space-y-1">
                          {dndClass.challenges.map((c, i) => (
                            <li key={i} className="text-xs text-foreground-secondary flex items-start gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-warning mt-1.5 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Associated Roles */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-foreground-secondary mb-2">
                        Associated Stakeholder Roles
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {roles.map(role => (
                          <div
                            key={role.id}
                            className="group relative"
                          >
                            <span 
                              className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border cursor-help"
                              style={{ 
                                backgroundColor: `${dndClass.colour}10`,
                                borderColor: `${dndClass.colour}30`,
                                color: dndClass.colour
                              }}
                            >
                              {role.title}
                            </span>
                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-background border border-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 w-64 text-xs text-foreground-secondary pointer-events-none">
                              {role.rationale}
                              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-background" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Select Class Button */}
                    <div className="pt-2 border-t border-border">
                      <Button
                        onClick={() => handleSelectClass(dndClass.id, dndClass.name)}
                        variant={isSelected ? "default" : "outline"}
                        className={cn(
                          "w-full gap-2",
                          isSelected && "bg-primary hover:bg-primary/90"
                        )}
                        style={!isSelected ? { borderColor: `${dndClass.colour}50`, color: dndClass.colour } : {}}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4" />
                            Currently Selected
                          </>
                        ) : (
                          <>
                            Play as {dndClass.name}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Roles by Category View */
        <div className="space-y-6">
          {Object.entries(ROLE_CATEGORIES).map(([categoryId, category]) => {
            const rolesInCategory = STAKEHOLDER_ROLES.filter(r => r.category === categoryId);
            
            return (
              <div key={categoryId} className="bg-background-secondary border border-border-medium rounded-2xl overflow-hidden">
                <div 
                  className="px-4 sm:px-5 py-3 border-b"
                  style={{ 
                    backgroundColor: `${category.colour}10`,
                    borderColor: `${category.colour}30`
                  }}
                >
                  <h3 
                    className="text-sm sm:text-base font-bold uppercase tracking-wide flex items-center gap-2"
                    style={{ color: category.colour }}
                  >
                    {category.label}
                  </h3>
                </div>
                
                <div className="p-3 sm:p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {rolesInCategory.map(role => {
                      const dndClass = DND_CLASSES[role.classId];
                      const ClassIcon = classIcons[dndClass?.icon || 'sparkles'] || Sparkles;
                      
                      return (
                        <div
                          key={role.id}
                          className="bg-background/50 border border-border rounded-xl p-3 hover:border-primary/30 transition-all group"
                        >
                          <div className="flex items-start gap-3">
                            <div 
                              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                              style={{ 
                                backgroundColor: `${dndClass?.colour}15`,
                                borderColor: `${dndClass?.colour}30`
                              }}
                            >
                              <ClassIcon 
                                className="w-4 h-4" 
                                style={{ color: dndClass?.colour }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-foreground text-sm mb-0.5">{role.title}</h4>
                              <span 
                                className="text-xs font-medium"
                                style={{ color: dndClass?.colour }}
                              >
                                {dndClass?.name}
                              </span>
                              <p className="text-foreground-secondary text-xs mt-1.5 leading-relaxed">
                                {role.rationale}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

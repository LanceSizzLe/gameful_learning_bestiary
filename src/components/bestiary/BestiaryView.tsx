import { useState, useMemo } from "react";
import { Search, Skull, Building2, Palette, EyeOff, Settings, BarChart3, LayoutGrid } from "lucide-react";
import { MonsterCard } from "./MonsterCard";
import { MonsterModal } from "./MonsterModal";
import { BESTIARY_DATA, type Monster } from "@/data/bestiaryData";
import { Input } from "@/components/ui/input";
import { difficultyConfig } from "@/data/difficultyConfig";
import { affinityConfig } from "@/data/affinityConfig";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const categoryIcons: Record<string, React.ElementType> = {
  "Administrative Adversaries": Building2,
  "Design Dilemmas": Palette,
  "Engagement Eaters": EyeOff,
  "Technical Terrors": Settings,
  "Evaluation Enigmas": BarChart3,
};

export const BestiaryView = () => {
  const [search, setSearch] = useState("");
  const [affinityIndex, setAffinityIndex] = useState(0);
  const [difficultyIndex, setDifficultyIndex] = useState(0);
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null);

  const affinity = affinityConfig[affinityIndex].value;
  const difficulty = difficultyConfig[difficultyIndex].value;

  const filteredMonsters = useMemo(() => {
    return BESTIARY_DATA.monsters
      .filter((monster) => {
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase();
          const matchesSearch =
            monster.name.toLowerCase().includes(searchLower) ||
            monster.summary.toLowerCase().includes(searchLower) ||
            monster.tagline.toLowerCase().includes(searchLower);
          if (!matchesSearch) return false;
        }

        // Affinity filter
        if (affinity !== "all" && monster.affinity !== affinity) {
          return false;
        }

        // Difficulty filter
        if (difficulty !== "all" && monster.difficulty !== difficulty) {
          return false;
        }

        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [search, affinity, difficulty]);

  const categorizedMonsters = useMemo(() => {
    const result: Record<string, Monster[]> = {};
    BESTIARY_DATA.monsters.forEach((monster) => {
      if (!result[monster.category]) {
        result[monster.category] = [];
      }
      result[monster.category].push(monster);
    });
    return result;
  }, []);

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-8">
        <h2 className="font-serif text-4xl font-bold mb-2 flex items-center gap-3">
          <Skull className="w-8 h-8 text-primary" />
          Monster Catalogue
        </h2>
        <p className="text-lg text-foreground-secondary">
          Browse all creatures in the bestiary
        </p>
      </div>

      {/* Unified Filter Panel */}
      <SpotlightCard 
        className="bg-background-secondary border border-border-medium rounded-2xl p-5 mb-8"
        spotlightSize={300}
      >
        <div className="relative z-10">
          {/* Search Row */}
          <div className="relative mb-5">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-tertiary pointer-events-none" />
            <Input
              type="text"
              placeholder="Search monsters by name, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 pl-12 pr-4 bg-background border-border rounded-xl text-foreground placeholder:text-foreground-tertiary focus:border-primary w-full"
            />
          </div>

          {/* Divider */}
          <div className="h-px bg-border-medium mb-5" />

          {/* Difficulty Filter - Always visible */}
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary mb-3 block">Difficulty</span>
            <div className="flex flex-wrap gap-2">
              {difficultyConfig.map((level, index) => {
                const isActive = difficultyIndex === index;
                const Icon = level.Icon;
                
                return (
                  <button
                    key={level.value}
                    onClick={() => setDifficultyIndex(index)}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 overflow-hidden relative
                      ${isActive 
                        ? 'shadow-md' 
                        : 'bg-background hover:bg-background-tertiary border border-border'
                      }
                    `}
                    style={isActive ? { boxShadow: `0 4px 12px ${level.glowColor}` } : {}}
                  >
                    {isActive && (
                      <span 
                        className={`absolute inset-0 bg-gradient-to-r ${level.gradient} bg-[length:200%_100%] animate-gradient`}
                      />
                    )}
                    <Icon className={`relative z-10 w-4 h-4 ${isActive ? 'text-white' : 'text-foreground-tertiary'}`} />
                    <span className={`relative z-10 text-sm font-medium ${isActive ? 'text-white' : 'text-foreground-secondary'}`}>
                      {index === 0 ? 'All' : level.value.charAt(0).toUpperCase() + level.value.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-border-medium mb-5" />

          {/* Affinity Filter */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary mb-3 block">Affinity</span>
            <div className="flex flex-wrap gap-2">
              {affinityConfig.map((level, index) => {
                const isActive = affinityIndex === index;
                const Icon = level.Icon;
                
                return (
                  <button
                    key={level.value}
                    onClick={() => setAffinityIndex(index)}
                    className={`
                      flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all duration-200 overflow-hidden relative
                      ${isActive 
                        ? 'shadow-md' 
                        : 'bg-background hover:bg-background-tertiary border border-border'
                      }
                    `}
                    style={isActive ? { boxShadow: `0 4px 12px ${level.glowColor}` } : {}}
                  >
                    {isActive && (
                      <span 
                        className={`absolute inset-0 bg-gradient-to-r ${level.gradient} bg-[length:200%_100%] animate-gradient`}
                      />
                    )}
                    <Icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-foreground-tertiary'}`} />
                    <span className={`relative z-10 text-xs font-medium ${isActive ? 'text-white' : 'text-foreground-secondary'}`}>
                      {level.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="spotlight-shine" />
      </SpotlightCard>

      {/* Monster Grid - adjusted for tarot-sized cards */}
      {filteredMonsters.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMonsters.map((monster) => (
            <MonsterCard
              key={monster.id}
              monster={monster}
              onClick={() => setSelectedMonster(monster)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-foreground-secondary">
          <h3 className="text-xl font-bold mb-2">No monsters found</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      )}

      {/* Categories Section */}
      <div className="mt-16">
        <div className="mb-8">
          <h2 className="font-serif text-4xl font-bold mb-2 flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-primary" />
            Monster Categories
          </h2>
          <p className="text-lg text-foreground-secondary">
            Explore creatures by their domain of influence
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {Object.entries(BESTIARY_DATA.categories).map(([catName, catData]) => {
            const Icon = categoryIcons[catName] || Building2;
            const monsters = categorizedMonsters[catName] || [];

            return (
              <SpotlightCard
                key={catName}
                className="bg-background-secondary border border-border rounded-2xl p-8 transition-all duration-300 hover:shadow-lg"
                spotlightSize={350}
              >
                <div className="relative z-10">
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-border-medium">
                    <Icon className="w-12 h-12 text-primary" strokeWidth={1.5} />
                    <div>
                      <h3 className="font-serif text-2xl font-bold">{catName}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground-secondary mb-6">{catData.description}</p>

                  {/* Monster Mini Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {monsters.map((monster) => (
                      <div
                        key={monster.id}
                        onClick={() => setSelectedMonster(monster)}
                        className="bg-background-tertiary border border-border rounded-xl p-4 cursor-pointer transition-all duration-150 hover:border-primary hover:translate-x-1"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <strong className="font-serif font-bold">{monster.name}</strong>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gradient-to-r from-danger to-pink-500 text-white">
                            CR {monster.cr}
                          </span>
                        </div>
                        <p className="text-foreground-secondary text-sm italic">
                          {monster.tagline}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="spotlight-shine" />
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <MonsterModal
        monster={selectedMonster}
        onClose={() => setSelectedMonster(null)}
      />
    </div>
  );
};

import { Layers, Bug, Cat, Skull, Crown, type LucideIcon } from "lucide-react";

export interface DifficultyLevel {
  value: string;
  label: string;
  Icon: LucideIcon;
  gradient: string;
  glowColor: string;
}

export const difficultyConfig: DifficultyLevel[] = [
  { 
    value: "all", 
    label: "All Difficulties", 
    Icon: Layers,
    gradient: "from-slate-400 via-slate-300 to-slate-500",
    glowColor: "rgba(148, 163, 184, 0.5)"
  },
  { 
    value: "easy", 
    label: "Easy (CR 1-4)", 
    Icon: Bug,
    gradient: "from-emerald-400 via-green-300 to-teal-400",
    glowColor: "rgba(52, 211, 153, 0.6)"
  },
  { 
    value: "medium", 
    label: "Medium (CR 5-10)", 
    Icon: Cat,
    gradient: "from-amber-400 via-yellow-300 to-orange-400",
    glowColor: "rgba(251, 191, 36, 0.6)"
  },
  { 
    value: "hard", 
    label: "Hard (CR 11-16)", 
    Icon: Skull,
    gradient: "from-red-500 via-rose-400 to-pink-500",
    glowColor: "rgba(239, 68, 68, 0.6)"
  },
  { 
    value: "legendary", 
    label: "Legendary (CR 17+)", 
    Icon: Crown,
    gradient: "from-purple-500 via-violet-400 to-fuchsia-500",
    glowColor: "rgba(168, 85, 247, 0.6)"
  },
];

export const getDifficultyByValue = (value: string): DifficultyLevel => {
  return difficultyConfig.find(d => d.value === value) || difficultyConfig[0];
};

import { Layers, Building2, Monitor, Brain, Users, Clock, Lightbulb, Target, BarChart3, Palette, type LucideIcon } from "lucide-react";

export interface AffinityLevel {
  value: string;
  label: string;
  Icon: LucideIcon;
  gradient: string;
  glowColor: string;
}

export const affinityConfig: AffinityLevel[] = [
  { 
    value: "all", 
    label: "All", 
    Icon: Layers,
    gradient: "from-slate-400 via-slate-300 to-slate-500",
    glowColor: "rgba(148, 163, 184, 0.5)"
  },
  { 
    value: "bureaucracy", 
    label: "Bureaucracy", 
    Icon: Building2,
    gradient: "from-stone-500 via-stone-400 to-amber-600",
    glowColor: "rgba(120, 113, 108, 0.6)"
  },
  { 
    value: "resource", 
    label: "Resource", 
    Icon: Target,
    gradient: "from-emerald-500 via-green-400 to-lime-500",
    glowColor: "rgba(34, 197, 94, 0.6)"
  },
  { 
    value: "attitudinal", 
    label: "Attitudinal", 
    Icon: Users,
    gradient: "from-orange-400 via-amber-400 to-yellow-500",
    glowColor: "rgba(251, 146, 60, 0.6)"
  },
  { 
    value: "technology", 
    label: "Technology", 
    Icon: Monitor,
    gradient: "from-cyan-400 via-blue-400 to-indigo-500",
    glowColor: "rgba(34, 211, 238, 0.6)"
  },
  { 
    value: "design", 
    label: "Design", 
    Icon: Palette,
    gradient: "from-violet-400 via-purple-400 to-fuchsia-500",
    glowColor: "rgba(167, 139, 250, 0.6)"
  },
  { 
    value: "planning", 
    label: "Planning", 
    Icon: Clock,
    gradient: "from-sky-400 via-blue-400 to-indigo-400",
    glowColor: "rgba(56, 189, 248, 0.6)"
  },
  { 
    value: "knowledge", 
    label: "Knowledge", 
    Icon: Lightbulb,
    gradient: "from-yellow-400 via-amber-300 to-orange-400",
    glowColor: "rgba(250, 204, 21, 0.6)"
  },
  { 
    value: "psychological", 
    label: "Psychological", 
    Icon: Brain,
    gradient: "from-pink-400 via-rose-400 to-red-500",
    glowColor: "rgba(244, 114, 182, 0.6)"
  },
  { 
    value: "analytical", 
    label: "Analytical", 
    Icon: BarChart3,
    gradient: "from-teal-400 via-emerald-400 to-green-500",
    glowColor: "rgba(45, 212, 191, 0.6)"
  },
];

export const getAffinityByValue = (value: string): AffinityLevel => {
  return affinityConfig.find(a => a.value === value) || affinityConfig[0];
};

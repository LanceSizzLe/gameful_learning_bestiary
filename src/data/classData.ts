// DnD Class System for Game Development Stakeholders
// Maps real-world game dev roles to fantasy archetypes

export interface DnDClass {
  id: string;
  name: string;
  icon: string;
  colour: string;
  description: string;
  primaryAbility: string;
  hitDie: string;
  flavourText: string;
  strengths: string[];
  challenges: string[];
}

export interface StakeholderRole {
  id: string;
  title: string;
  classId: string;
  rationale: string;
  category: 'development' | 'art' | 'design' | 'production' | 'qa' | 'business' | 'research' | 'external';
}

export const DND_CLASSES: Record<string, DnDClass> = {
  wizard: {
    id: "wizard",
    name: "Wizard",
    icon: "wand-sparkles",
    colour: "#8B5CF6",
    description: "Masters of arcane knowledge who study systems, algorithms, and the fundamental laws of code.",
    primaryAbility: "Intelligence",
    hitDie: "d6",
    flavourText: "Through careful study and meticulous preparation, Wizards bend reality to their will—one function at a time.",
    strengths: ["Deep technical knowledge", "Problem-solving", "System architecture", "Debugging complex issues"],
    challenges: ["Low survivability when systems collapse", "Overreliance on documentation", "Analysis paralysis"],
  },
  artificer: {
    id: "artificer",
    name: "Artificer",
    icon: "cog",
    colour: "#F59E0B",
    description: "Ingenious inventors who create tools, pipelines, and magical mechanisms that empower others.",
    primaryAbility: "Intelligence",
    hitDie: "d8",
    flavourText: "Where others see limitations, Artificers see opportunities to craft solutions that feel like magic.",
    strengths: ["Tool creation", "Pipeline optimisation", "Bridging technical gaps", "Innovative problem-solving"],
    challenges: ["Underappreciated work", "Maintenance burden", "Scope of impact often invisible"],
  },
  bard: {
    id: "bard",
    name: "Bard",
    icon: "music",
    colour: "#EC4899",
    description: "Charismatic communicators who weave stories, inspire teams, and harmonise disparate visions.",
    primaryAbility: "Charisma",
    hitDie: "d8",
    flavourText: "Through word, image, and melody, Bards shape how the world perceives and experiences creation.",
    strengths: ["Vision communication", "Team inspiration", "Cross-discipline translation", "Stakeholder management"],
    challenges: ["Subjective success metrics", "Vision vs. reality conflicts", "Emotional labour"],
  },
  druid: {
    id: "druid",
    name: "Druid",
    icon: "leaf",
    colour: "#10B981",
    description: "Shapers of worlds who transform imagination into tangible environments, creatures, and atmospheres.",
    primaryAbility: "Wisdom",
    hitDie: "d8",
    flavourText: "Druids channel the raw essence of creativity, giving form to the formless and life to the imagined.",
    strengths: ["Visual world-building", "Atmosphere creation", "Adaptable style range", "Environmental storytelling"],
    challenges: ["Iterative revision cycles", "Technical constraints vs. artistic vision", "Asset pipeline dependencies"],
  },
  monk: {
    id: "monk",
    name: "Monk",
    icon: "activity",
    colour: "#14B8A6",
    description: "Disciplined practitioners who master the flow of motion, timing, and technical precision.",
    primaryAbility: "Dexterity & Wisdom",
    hitDie: "d8",
    flavourText: "Through rigorous practice and inner focus, Monks achieve fluid perfection in every frame.",
    strengths: ["Motion mastery", "Technical-artistic bridge", "Performance optimisation", "Attention to detail"],
    challenges: ["Undervalued polish work", "Tight deadline pressure", "Technical debt accumulation"],
  },
  ranger: {
    id: "ranger",
    name: "Ranger",
    icon: "compass",
    colour: "#22C55E",
    description: "Navigators who traverse the wilderness between systems, tracking patterns and guiding journeys.",
    primaryAbility: "Dexterity & Wisdom",
    hitDie: "d10",
    flavourText: "Rangers chart paths through uncharted territory, finding order in chaos and talent in obscurity.",
    strengths: ["Pattern recognition", "User journey mapping", "Issue tracking", "Talent identification"],
    challenges: ["Constant context-switching", "Invisible success metrics", "Bridge role fatigue"],
  },
  paladin: {
    id: "paladin",
    name: "Paladin",
    icon: "shield",
    colour: "#EAB308",
    description: "Oath-bound protectors who defend the vision, shield the team, and enforce the disciplines of scope.",
    primaryAbility: "Strength & Charisma",
    hitDie: "d10",
    flavourText: "Paladins stand between chaos and order, their conviction a bulwark against feature creep and deadline doom.",
    strengths: ["Vision protection", "Team advocacy", "Scope enforcement", "Stakeholder negotiation"],
    challenges: ["Caught between competing interests", "Bearer of bad news", "Burnout from constant battles"],
  },
  cleric: {
    id: "cleric",
    name: "Cleric",
    icon: "book",
    colour: "#6366F1",
    description: "Custodians of sacred processes who channel the divine laws of schedules, documentation, and governance.",
    primaryAbility: "Wisdom",
    hitDie: "d8",
    flavourText: "Through ritual and routine, Clerics maintain the structures that keep organisations healthy and functional.",
    strengths: ["Process management", "Documentation", "Conflict resolution", "Organisational memory"],
    challenges: ["Seen as bureaucratic", "Thankless prevention work", "Policy vs. pragmatism tension"],
  },
  rogue: {
    id: "rogue",
    name: "Rogue",
    icon: "search",
    colour: "#64748B",
    description: "Sharp-eyed specialists who find weaknesses, exploit cracks, and uncover what others miss.",
    primaryAbility: "Dexterity",
    hitDie: "d8",
    flavourText: "Rogues slip past assumptions and surface appearances, revealing the truths hidden beneath.",
    strengths: ["Bug discovery", "Edge case identification", "User behaviour observation", "System exploitation"],
    challenges: ["Undervalued until crises", "Adversarial perception", "Repetitive testing fatigue"],
  },
  warlock: {
    id: "warlock",
    name: "Warlock",
    icon: "handshake",
    colour: "#A855F7",
    description: "Dealmakers who negotiate pacts with powerful external entities, balancing obligations and benefits.",
    primaryAbility: "Charisma",
    hitDie: "d8",
    flavourText: "Warlocks draw power from patrons with their own agendas—navigating influence requires cunning.",
    strengths: ["Partnership negotiation", "Resource acquisition", "External relationship management", "Strategic positioning"],
    challenges: ["Patron demands", "Trust deficits", "Competing loyalty pressures"],
  },
  sorcerer: {
    id: "sorcerer",
    name: "Sorcerer",
    icon: "sparkles",
    colour: "#F472B6",
    description: "Innate wielders whose experience emerges naturally through interaction rather than formal study.",
    primaryAbility: "Charisma",
    hitDie: "d6",
    flavourText: "Sorcerers channel raw potential, their instinctive engagement shaping outcomes in unpredictable ways.",
    strengths: ["Intuitive engagement", "Emergent behaviour discovery", "Authentic feedback", "Community influence"],
    challenges: ["Lack of structural understanding", "Expectations vs. reality", "Voice amplification needs"],
  },
  barbarian: {
    id: "barbarian",
    name: "Barbarian",
    icon: "flame",
    colour: "#EF4444",
    description: "Resilient warriors who thrive under pressure, handling crisis response and high-stress situations.",
    primaryAbility: "Strength & Constitution",
    hitDie: "d12",
    flavourText: "When systems burn, Barbarians charge in where others fear to tread.",
    strengths: ["Crisis management", "Rapid response", "Stress tolerance", "Direct action"],
    challenges: ["Burnout risk", "Reactive rather than proactive", "Undervalued in calm periods"],
  },
  bloodhunter: {
    id: "bloodhunter",
    name: "Blood Hunter",
    icon: "code",
    colour: "#DC2626",
    description: "Edge-walkers who harness forbidden knowledge, twisting systems in ways never intended.",
    primaryAbility: "Intelligence & Wisdom",
    hitDie: "d10",
    flavourText: "Blood Hunters embrace the shadows of the codebase, finding power in obscure mechanics and edge cases.",
    strengths: ["System modification", "Emergent gameplay discovery", "Community content creation", "Innovation through constraint"],
    challenges: ["Operating outside official channels", "Sustainability of modifications", "Recognition struggles"],
  },
  fighter: {
    id: "fighter",
    name: "Fighter",
    icon: "sword",
    colour: "#78716C",
    description: "Versatile champions who master multiple disciplines, adapting their approach to overcome any challenge.",
    primaryAbility: "Strength & Constitution",
    hitDie: "d10",
    flavourText: "Fighters excel through sheer determination and adaptability, becoming reliable cornerstones in any endeavour.",
    strengths: ["Versatile skill application", "Consistent performance", "Cross-functional collaboration", "Deadline resilience"],
    challenges: ["Jack-of-all-trades perception", "Specialisation pressure", "Recognition in specialist teams"],
  },
};

export const STAKEHOLDER_ROLES: StakeholderRole[] = [
  // Development Category
  {
    id: "programmer",
    title: "Programmer",
    classId: "wizard",
    rationale: "Relies on study, knowledge, and carefully prepared 'spells' (systems, algorithms). High cognitive load, low survivability if systems collapse.",
    category: "development",
  },
  {
    id: "ai-systems-programmer",
    title: "AI/Systems Programmer",
    classId: "artificer",
    rationale: "Creates mechanisms that feel magical to others. Blends engineering with creativity.",
    category: "development",
  },
  {
    id: "technical-director",
    title: "Technical Director",
    classId: "artificer",
    rationale: "Guides toolchains, invents solutions, bridges worlds of design and engineering.",
    category: "development",
  },
  {
    id: "tools-engineer",
    title: "Tools Engineer",
    classId: "artificer",
    rationale: "Their artefacts empower others.",
    category: "development",
  },
  {
    id: "network-engine-programmer",
    title: "Network/Engine Programmer",
    classId: "wizard",
    rationale: "Deep mastery of arcane subsystems.",
    category: "development",
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    classId: "monk",
    rationale: "Masters of flow, uptime, and inner technical balance.",
    category: "development",
  },

  // Art Category
  {
    id: "artist",
    title: "Artist",
    classId: "druid",
    rationale: "Shapes worlds, landscapes, creatures, and transforms imagination into form, akin to shaping nature.",
    category: "art",
  },
  {
    id: "animator",
    title: "Animator / Technical Artist",
    classId: "monk",
    rationale: "Fluidity, movement, rhythm, precision. Their discipline guides motion.",
    category: "art",
  },
  {
    id: "ui-ux-artist",
    title: "UI/UX Artist",
    classId: "ranger",
    rationale: "Navigates terrain between human behaviour and visual systems.",
    category: "art",
  },
  {
    id: "composer",
    title: "Composer / Sound Designer",
    classId: "bard",
    rationale: "Direct mapping through music and emotional enchantment.",
    category: "art",
  },

  // Design Category
  {
    id: "designer",
    title: "Designer (Game, System, Level)",
    classId: "bard",
    rationale: "Creates the 'story' of the experience. Charismatic communicators who harmonise teams.",
    category: "design",
  },
  {
    id: "creative-director",
    title: "Creative Director",
    classId: "bard",
    rationale: "Vision holder, inspires coherence across the party.",
    category: "design",
  },
  {
    id: "writer",
    title: "Writer",
    classId: "bard",
    rationale: "Literal worldbuilders, storytellers, dialogue crafters.",
    category: "design",
  },

  // Production Category
  {
    id: "producer",
    title: "Producer",
    classId: "paladin",
    rationale: "Driven by conviction, protects the vision, shields the team, enforces scope and discipline.",
    category: "production",
  },
  {
    id: "project-manager",
    title: "Project Manager",
    classId: "cleric",
    rationale: "Channels the 'divine law' of schedules, rituals, process, and documentation.",
    category: "production",
  },
  {
    id: "executive-producer",
    title: "Executive Producer",
    classId: "paladin", // Hybrid with warlock
    rationale: "Serves both internal belief (vision) and external patron (finances).",
    category: "production",
  },
  {
    id: "liveops",
    title: "LiveOps / Support",
    classId: "barbarian",
    rationale: "Handle high stress, rapid response fire-fighting in production crises.",
    category: "production",
  },

  // QA Category
  {
    id: "qa-tester",
    title: "QA Tester",
    classId: "rogue",
    rationale: "Finds weaknesses, exploits cracks, slips into systems unnoticed, uncovers vulnerabilities.",
    category: "qa",
  },
  {
    id: "qa-manager",
    title: "QA Manager",
    classId: "ranger",
    rationale: "Tracks issues across the wilderness of builds and versions.",
    category: "qa",
  },
  {
    id: "user-researcher",
    title: "User Researcher",
    classId: "rogue",
    rationale: "Observes silently, uncovers unseen behaviours and patterns.",
    category: "qa",
  },

  // Business Category
  {
    id: "community-manager",
    title: "Community Manager",
    classId: "bard",
    rationale: "Uses charisma, diplomacy, storytelling. Keeps factions loyal.",
    category: "business",
  },
  {
    id: "marketer",
    title: "Marketer",
    classId: "bard",
    rationale: "Influences world perception through persuasion and presentation.",
    category: "business",
  },
  {
    id: "pr-manager",
    title: "PR Manager",
    classId: "bard",
    rationale: "Image shaping, crowd control, communication spells.",
    category: "business",
  },
  {
    id: "business-developer",
    title: "Business Developer",
    classId: "warlock",
    rationale: "Deals with powerful external entities, negotiating 'pacts' (contracts, partnerships).",
    category: "business",
  },
  {
    id: "publisher-manager",
    title: "Publisher-side Manager",
    classId: "warlock",
    rationale: "Draw power, requirements, and constraints from a patron entity with its own motives.",
    category: "business",
  },
  {
    id: "lawyer",
    title: "Lawyer",
    classId: "cleric",
    rationale: "Enforces doctrine, interprets sacred rules (contracts, IP law).",
    category: "business",
  },
  {
    id: "hr-officer",
    title: "HR Officer",
    classId: "cleric",
    rationale: "Maintains organisational well-being, governance, ritual onboarding.",
    category: "business",
  },
  {
    id: "talent-recruiter",
    title: "Talent Recruiter",
    classId: "ranger",
    rationale: "Tracks rare talent across a vast landscape.",
    category: "business",
  },

  // Research Category
  {
    id: "content-expert",
    title: "Content Expert (Serious Games)",
    classId: "wizard",
    rationale: "Deep domain knowledge, scholarly specialisation, learned expertise.",
    category: "research",
  },
  {
    id: "educationalist",
    title: "Educationalist",
    classId: "cleric",
    rationale: "Custodians of pedagogy, ideology, and guidance.",
    category: "research",
  },
  {
    id: "scholar",
    title: "Scholar / Researcher",
    classId: "wizard",
    rationale: "Academia-aligned role relying on systematic study.",
    category: "research",
  },
  {
    id: "research-director",
    title: "Research Director",
    classId: "wizard", // Archmage variant
    rationale: "Highest scholarly rank, oversees apprentices, conducts meta-level guidance.",
    category: "research",
  },

  // External Category
  {
    id: "funding-body",
    title: "Funding Body",
    classId: "warlock", // Patron type
    rationale: "Provides resources, sets conditions, influences direction.",
    category: "external",
  },
  {
    id: "licensor",
    title: "Licensor",
    classId: "warlock", // Patron type
    rationale: "Grants power under strict terms, can revoke privileges.",
    category: "external",
  },
  {
    id: "player",
    title: "Player",
    classId: "sorcerer",
    rationale: "The experience emerges innately through interaction, without deep structural understanding.",
    category: "external",
  },
  {
    id: "community-modder",
    title: "Community Modder",
    classId: "bloodhunter",
    rationale: "Harness forbidden or obscure mechanics, twist systems, embrace edge-case power.",
    category: "external",
  },
  {
    id: "generalist-educator",
    title: "Generalist Educator",
    classId: "fighter",
    rationale: "Adapts to teach across multiple subjects, versatile in approach and resilient under varied demands.",
    category: "research",
  },
  {
    id: "learning-technologist",
    title: "Learning Technologist",
    classId: "fighter",
    rationale: "Bridges pedagogy and technology, consistently delivering across changing tools and methodologies.",
    category: "research",
  },
];

export const ROLE_CATEGORIES: Record<string, { label: string; colour: string; icon: string }> = {
  development: { label: "Development", colour: "#8B5CF6", icon: "code" },
  art: { label: "Art & Audio", colour: "#10B981", icon: "palette" },
  design: { label: "Design", colour: "#EC4899", icon: "sparkles" },
  production: { label: "Production", colour: "#EAB308", icon: "clipboard" },
  qa: { label: "Quality Assurance", colour: "#64748B", icon: "search" },
  business: { label: "Business", colour: "#A855F7", icon: "briefcase" },
  research: { label: "Research & Education", colour: "#6366F1", icon: "graduation-cap" },
  external: { label: "External Stakeholders", colour: "#F472B6", icon: "users" },
};

// Helper functions
export const getClassById = (classId: string): DnDClass | undefined => {
  return DND_CLASSES[classId];
};

export const getRolesByClass = (classId: string): StakeholderRole[] => {
  return STAKEHOLDER_ROLES.filter(role => role.classId === classId);
};

export const getRolesByCategory = (category: string): StakeholderRole[] => {
  return STAKEHOLDER_ROLES.filter(role => role.category === category);
};

export const getClassForRole = (roleId: string): DnDClass | undefined => {
  const role = STAKEHOLDER_ROLES.find(r => r.id === roleId);
  return role ? DND_CLASSES[role.classId] : undefined;
};

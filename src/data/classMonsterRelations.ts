// Class-Monster Relationship System
// Defines how each DnD class interacts with specific monsters

export interface ClassMonsterRelation {
  monsterId: string;
  threatLevel: "low" | "medium" | "high" | "extreme"; // How dangerous this monster is to the class
  isVulnerable: boolean; // Class struggles against this monster
  isStrong: boolean; // Class excels against this monster
  strategyTip?: string; // Class-specific defeat strategy
  vulnerabilityReason?: string; // Why the class struggles
  strengthReason?: string; // Why the class excels
}

export interface ClassProfile {
  classId: string;
  relations: ClassMonsterRelation[];
}

// Monster-Class relationship data
export const CLASS_MONSTER_RELATIONS: Record<string, ClassProfile> = {
  wizard: {
    classId: "wizard",
    relations: [
      {
        monsterId: "glitch-gremlin",
        threatLevel: "extreme",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Wizards' reliance on prepared systems makes them catastrophically vulnerable when those systems fail unexpectedly.",
        strategyTip: "Prepare redundant spell components (backup systems). Document incantations thoroughly so others can maintain them.",
      },
      {
        monsterId: "integration-lich",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Deep specialisation means Wizards struggle when forced to interface with unfamiliar magical traditions (legacy systems).",
        strategyTip: "Seek artificer allies who specialise in bridging magical paradigms. Approach as archaeological research.",
      },
      {
        monsterId: "ignorance-imp",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Wizards' dedication to study naturally banishes ignorance through systematic knowledge acquisition.",
        strategyTip: "Create grimoires (documentation) and establish apprenticeship programmes to spread knowledge.",
      },
      {
        monsterId: "data-sphinx",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Analytical minds and research training prepare Wizards to answer the Sphinx's methodological riddles.",
        strategyTip: "Approach as a peer academic. Frame responses in the Sphinx's preferred paradigm.",
      },
      {
        monsterId: "validity-beholder",
        threatLevel: "high",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Rigorous training in research methods allows Wizards to satisfy multiple methodological demands.",
        strategyTip: "Pre-emptively address each eye's concern in your research design. Triangulate methods.",
      },
      {
        monsterId: "cable-rat",
        threatLevel: "medium",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Physical infrastructure problems fall outside typical wizard training.",
        strategyTip: "Delegate to artificers or maintain inventory of spare components.",
      },
      {
        monsterId: "budget-basilisk",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Research requires resources, and Wizards often struggle to justify costs in terms administrators understand.",
        strategyTip: "Translate research value into institutional currencies. Partner with Paladins for resource negotiations.",
      },
    ],
  },
  artificer: {
    classId: "artificer",
    relations: [
      {
        monsterId: "glitch-gremlin",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Tool-makers understand systems intimately and can diagnose and repair failures efficiently.",
        strategyTip: "Develop diagnostic tools and establish monitoring rituals. Prevention through engineering.",
      },
      {
        monsterId: "cable-rat",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Physical infrastructure is the Artificer's domain—they speak the language of cables and connections.",
        strategyTip: "Create modular, replaceable components. Label everything. Maintain spare parts inventory.",
      },
      {
        monsterId: "integration-lich",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Artificers specialise in making disparate systems work together through creative engineering.",
        strategyTip: "Build adapter constructs. Create middleware that speaks both old and new protocols.",
      },
      {
        monsterId: "scope-creep-ooze",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Artificers' creative problem-solving can lead them to keep adding features rather than shipping.",
        strategyTip: "Define MVP constraints before starting. Use time-boxing rituals. Ship early, iterate often.",
      },
      {
        monsterId: "glory-leech",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Infrastructure work is often invisible, making Artificers prime targets for credit theft.",
        strategyTip: "Document contributions meticulously. Seek sponsors who understand technical work.",
      },
    ],
  },
  bard: {
    classId: "bard",
    relations: [
      {
        monsterId: "skeptic-specter",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Bards' persuasive abilities and storytelling skills can gradually dissolve doubt through compelling narratives.",
        strategyTip: "Use stories and demonstrations rather than data alone. Build relationships before pitching ideas.",
      },
      {
        monsterId: "apathy-wraith",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Bards naturally inspire and motivate, their charisma cutting through the fog of disengagement.",
        strategyTip: "Find what matters to each individual. Create meaningful connections between content and lives.",
      },
      {
        monsterId: "hollow-grind",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Bards may create compelling experiences that ultimately lack substance, trapped by style over meaning.",
        strategyTip: "Ground every performance in genuine purpose. Ask 'why does this matter?' before 'how does this look?'",
      },
      {
        monsterId: "expectation-kraken",
        threatLevel: "extreme",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Vision-setters often create expectations they cannot fulfil, summoning the Kraken themselves.",
        strategyTip: "Underpromise, overdeliver. Manage narrative arcs carefully. Show progress, not just potential.",
      },
      {
        monsterId: "distraction-demon",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Engaging content naturally captures attention, providing immunity against distraction.",
        strategyTip: "Design experiences that demand active participation. Create stakes that matter.",
      },
    ],
  },
  paladin: {
    classId: "paladin",
    relations: [
      {
        monsterId: "red-tape",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Paladins' conviction and persistence allow them to navigate bureaucratic obstacles through righteous determination.",
        strategyTip: "Frame initiatives in institutional values. Build coalitions. Document compliance meticulously.",
      },
      {
        monsterId: "budget-basilisk",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Negotiation skills and stakeholder trust help Paladins secure and justify resource allocation.",
        strategyTip: "Build ROI narratives. Demonstrate incremental value. Create champions in finance.",
      },
      {
        monsterId: "scope-creep-ooze",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Paladins' discipline and commitment to defined goals helps resist feature creep.",
        strategyTip: "Establish clear boundaries early. Use the sacred oath of the sprint commitment.",
      },
      {
        monsterId: "apathy-wraith",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Paladins' focus on process and structure may fail to address underlying motivational issues.",
        strategyTip: "Partner with Bards for inspiration. Address the 'why' before enforcing the 'how'.",
      },
      {
        monsterId: "tedium-troll",
        threatLevel: "medium",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Enforcing necessary-but-boring processes may inadvertently feed the Tedium Troll.",
        strategyTip: "Gamify compliance. Create meaningful rituals around necessary procedures.",
      },
    ],
  },
  cleric: {
    classId: "cleric",
    relations: [
      {
        monsterId: "red-tape",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Clerics understand institutional processes deeply and can navigate or reform them from within.",
        strategyTip: "Identify policy champions. Propose process improvements that serve institutional values.",
      },
      {
        monsterId: "policy-mimic",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Clerics' knowledge of authentic policy allows them to identify mimics hiding as real requirements.",
        strategyTip: "Verify policy sources. Challenge undocumented 'requirements' through proper channels.",
      },
      {
        monsterId: "compliance-zombie",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Process-focused Clerics may inadvertently create or perpetuate zombie compliance cultures.",
        strategyTip: "Regularly review whether processes serve their original purpose. Kill dead rituals.",
      },
      {
        monsterId: "ignorance-imp",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Documentation and knowledge management are core Cleric competencies.",
        strategyTip: "Create accessible knowledge repositories. Establish onboarding rituals.",
      },
    ],
  },
  rogue: {
    classId: "rogue",
    relations: [
      {
        monsterId: "glitch-gremlin",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Rogues excel at finding bugs and edge cases—they speak the Gremlin's language.",
        strategyTip: "Document reproduction steps meticulously. Create regression tests for every bug found.",
      },
      {
        monsterId: "hollow-grind",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Rogues quickly identify hollow mechanics through observation and testing.",
        strategyTip: "Advocate for meaningful progression. Report when grind replaces genuine challenge.",
      },
      {
        monsterId: "validity-beholder",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Rogues' intuitive findings may not satisfy the Beholder's demands for formal methodology.",
        strategyTip: "Partner with Wizards to formalise observations. Document systematic testing approaches.",
      },
      {
        monsterId: "data-sphinx",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Qualitative observations may not translate to the Sphinx's quantitative demands.",
        strategyTip: "Learn to quantify observations. Track patterns systematically.",
      },
    ],
  },
  druid: {
    classId: "druid",
    relations: [
      {
        monsterId: "blank-page-phantom",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Creative paralysis haunts Druids who must transform imagination into tangible form.",
        strategyTip: "Start with constraints. Sketch ugly first versions. Iterate rather than perfect.",
      },
      {
        monsterId: "hollow-grind",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Druids create atmosphere and meaning, naturally opposing hollow mechanics with rich environments.",
        strategyTip: "Infuse every visual element with narrative purpose. Make aesthetics serve experience.",
      },
      {
        monsterId: "scope-creep-ooze",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Artistic perfectionism and iteration can spiral into endless scope expansion.",
        strategyTip: "Define 'done' before starting. Ship minimal viable art, then polish.",
      },
      {
        monsterId: "obsolescence-chimera",
        threatLevel: "medium",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Rapidly changing tools and styles threaten to make carefully crafted work obsolete.",
        strategyTip: "Focus on timeless principles. Adapt techniques to new tools rather than chasing trends.",
      },
    ],
  },
  monk: {
    classId: "monk",
    relations: [
      {
        monsterId: "tedium-troll",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Monks' discipline and focus on craft finds meaning in repetitive refinement.",
        strategyTip: "Frame polish work as mastery practice. Find flow in the details.",
      },
      {
        monsterId: "glitch-gremlin",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Technical precision and attention to timing help Monks prevent performance issues.",
        strategyTip: "Profile early and often. Optimise animation curves for performance.",
      },
      {
        monsterId: "procrastination-bones",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Even disciplined Monks can lose focus when facing overwhelming or unclear tasks.",
        strategyTip: "Break work into smallest possible units. Use time-boxing rituals.",
      },
    ],
  },
  ranger: {
    classId: "ranger",
    relations: [
      {
        monsterId: "distraction-demon",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Rangers track patterns and guide attention, naturally countering distraction.",
        strategyTip: "Map user attention flows. Design clear paths through complex territory.",
      },
      {
        monsterId: "apathy-wraith",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "User researchers understand motivation and can diagnose causes of disengagement.",
        strategyTip: "Observe before prescribing. Let user behaviour reveal the wraith's weakness.",
      },
      {
        monsterId: "assessment-hydra",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Tracking across multiple evaluation systems creates overwhelming complexity.",
        strategyTip: "Prioritise ruthlessly. Focus on metrics that directly serve users.",
      },
    ],
  },
  warlock: {
    classId: "warlock",
    relations: [
      {
        monsterId: "budget-basilisk",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Warlocks negotiate with powerful entities and can secure resources through patron relationships.",
        strategyTip: "Align project goals with patron priorities. Demonstrate mutual benefit.",
      },
      {
        monsterId: "expectation-kraken",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "External patrons often set unrealistic expectations that summon the Kraken.",
        strategyTip: "Negotiate realistic milestones. Build trust through incremental delivery.",
      },
      {
        monsterId: "red-tape",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Warlocks understand power structures and can navigate institutional politics.",
        strategyTip: "Find the real decision-makers. Build relationships before making requests.",
      },
    ],
  },
  sorcerer: {
    classId: "sorcerer",
    relations: [
      {
        monsterId: "hollow-grind",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Players instinctively recognise hollow mechanics and can provide authentic feedback.",
        strategyTip: "Trust player instincts. Report what feels wrong, not just what breaks.",
      },
      {
        monsterId: "expectation-kraken",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Players often harbour unrealistic expectations that manifest the Kraken.",
        strategyTip: "Engage with development process. Understand constraints before judging outcomes.",
      },
      {
        monsterId: "apathy-wraith",
        threatLevel: "medium",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Even enthusiastic players can be drained by poor design or burnout.",
        strategyTip: "Take breaks. Remember games should be fun—walk away when they're not.",
      },
    ],
  },
  barbarian: {
    classId: "barbarian",
    relations: [
      {
        monsterId: "glitch-gremlin",
        threatLevel: "medium",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Crisis responders thrive when systems fail, rushing in where others fear.",
        strategyTip: "Channel rage into rapid response. Document solutions for next time.",
      },
      {
        monsterId: "cable-rat",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Direct action and physical problem-solving quickly resolve infrastructure issues.",
        strategyTip: "Keep emergency kits ready. Know the physical systems intimately.",
      },
      {
        monsterId: "tedium-troll",
        threatLevel: "extreme",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Barbarians thrive in crisis but wither in prolonged, boring maintenance work.",
        strategyTip: "Alternate between crisis response and calmer duties. Avoid burnout.",
      },
    ],
  },
  bloodhunter: {
    classId: "bloodhunter",
    relations: [
      {
        monsterId: "obsolescence-chimera",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Modders' work often breaks with official updates, feeding the Chimera.",
        strategyTip: "Document dependencies. Build modular systems that survive updates.",
      },
      {
        monsterId: "glory-leech",
        threatLevel: "high",
        isVulnerable: true,
        isStrong: false,
        vulnerabilityReason: "Community work is often appropriated without credit by commercial entities.",
        strategyTip: "Establish clear attribution requirements. Build community recognition systems.",
      },
      {
        monsterId: "hollow-grind",
        threatLevel: "low",
        isVulnerable: false,
        isStrong: true,
        strengthReason: "Modders see through hollow mechanics and create meaningful alternatives.",
        strategyTip: "Design mods that add genuine depth. Fix what the original neglected.",
      },
    ],
  },
};

// Helper functions
export const getClassRelations = (classId: string): ClassMonsterRelation[] => {
  return CLASS_MONSTER_RELATIONS[classId]?.relations || [];
};

export const getMonsterRelationForClass = (classId: string, monsterId: string): ClassMonsterRelation | undefined => {
  return CLASS_MONSTER_RELATIONS[classId]?.relations.find(r => r.monsterId === monsterId);
};

export const getClassVulnerabilities = (classId: string): ClassMonsterRelation[] => {
  return getClassRelations(classId).filter(r => r.isVulnerable);
};

export const getClassStrengths = (classId: string): ClassMonsterRelation[] => {
  return getClassRelations(classId).filter(r => r.isStrong);
};

export const getMonsterThreatForClass = (classId: string, monsterId: string): "low" | "medium" | "high" | "extreme" | undefined => {
  return getMonsterRelationForClass(classId, monsterId)?.threatLevel;
};

export const getClassSpecificStrategy = (classId: string, monsterId: string): string | undefined => {
  return getMonsterRelationForClass(classId, monsterId)?.strategyTip;
};

// Get all classes that are strong against a monster
export const getStrongClasses = (monsterId: string): string[] => {
  return Object.keys(CLASS_MONSTER_RELATIONS).filter(classId => {
    const relation = getMonsterRelationForClass(classId, monsterId);
    return relation?.isStrong;
  });
};

// Get all classes that are vulnerable to a monster  
export const getVulnerableClasses = (monsterId: string): string[] => {
  return Object.keys(CLASS_MONSTER_RELATIONS).filter(classId => {
    const relation = getMonsterRelationForClass(classId, monsterId);
    return relation?.isVulnerable;
  });
};

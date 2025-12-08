// Monster artwork imports
import redTape from "@/assets/monsters/red-tape.jpeg";
import budgetBasilisk from "@/assets/monsters/budget-basilisk.jpeg";
import skepticSpecter from "@/assets/monsters/skeptic-specter.jpeg";
import apathyWraith from "@/assets/monsters/apathy-wraith.jpeg";
import ignoranceImp from "@/assets/monsters/ignorance-imp.jpeg";
import scopeCreepOoze from "@/assets/monsters/scope-creep-ooze.jpeg";
import distractionDemon from "@/assets/monsters/distraction-demon.jpeg";
import glitchGremlin from "@/assets/monsters/glitch-gremlin.jpeg";
import tediumTroll from "@/assets/monsters/tedium-troll.jpeg";
import dataSphinx from "@/assets/monsters/data-sphinx.jpeg";
import assessmentHydra from "@/assets/monsters/assessment-hydra.jpeg";
import hollowGrind from "@/assets/monsters/hollow-grind.jpeg";
import validityBeholder from "@/assets/monsters/validity-beholder.jpeg";
import integrationLich from "@/assets/monsters/integration-lich.jpeg";
import cableRat from "@/assets/monsters/cable-rat.jpeg";
import policyMimic from "@/assets/monsters/policy-mimic.png";
import gloryLeech from "@/assets/monsters/glory-leech.png";
import expectationKraken from "@/assets/monsters/expectation-kraken.png";
import procrastinationBones from "@/assets/monsters/procrastination-bones.png";
import obsolescenceChimera from "@/assets/monsters/obsolescence-chimera.png";
import blankPagePhantom from "@/assets/monsters/blank-page-phantom.png";
import complianceZombie from "@/assets/monsters/compliance-zombie.png";
import metricsGiant from "@/assets/monsters/metrics-giant.png";
import knowledgeFlayer from "@/assets/monsters/knowledge-flayer.png";

export const monsterImages: Record<string, string> = {
  "apathy-wraith": apathyWraith,
  "assessment-hydra": assessmentHydra,
  "blank-page-phantom": blankPagePhantom,
  "budget-basilisk": budgetBasilisk,
  "cable-rat": cableRat,
  "compliance-zombie": complianceZombie,
  "data-sphinx": dataSphinx,
  "distraction-demon": distractionDemon,
  "expectation-kraken": expectationKraken,
  "glitch-gremlin": glitchGremlin,
  "glory-leech": gloryLeech,
  "hollow-grind": hollowGrind,
  "ignorance-imp": ignoranceImp,
  "integration-lich": integrationLich,
  "knowledge-flayer": knowledgeFlayer,
  "metrics-giant": metricsGiant,
  "obsolescence-chimera": obsolescenceChimera,
  "policy-mimic": policyMimic,
  "procrastination-bones": procrastinationBones,
  "red-tape": redTape,
  "scope-creep-ooze": scopeCreepOoze,
  "skeptic-specter": skepticSpecter,
  "tedium-troll": tediumTroll,
  "validity-beholder": validityBeholder,
};

export const getMonsterImage = (monsterId: string): string | undefined => {
  return monsterImages[monsterId];
};

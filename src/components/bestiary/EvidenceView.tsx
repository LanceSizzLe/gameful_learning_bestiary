import { ExternalLink, BookOpen, Users, TrendingDown, FileText, Quote, AlertTriangle } from "lucide-react";
import type { Monster } from "@/data/bestiaryData";
import { getMonsterEvidence, type AcademicReference } from "@/data/academicReferences";

interface EvidenceViewProps {
  monster: Monster;
}

const ReferenceCard = ({ reference }: { reference: AcademicReference }) => {
  const link = reference.doi 
    ? `https://doi.org/${reference.doi}` 
    : reference.url;

  return (
    <div className="bg-background/50 border border-border rounded-xl p-3 sm:p-4 hover:border-info/50 hover:bg-info/5 transition-all duration-200">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-semibold text-foreground text-sm leading-snug flex-1">
          {reference.title}
        </h4>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-7 h-7 rounded-lg bg-info/10 border border-info/30 flex items-center justify-center text-info hover:bg-info hover:text-white transition-all duration-200"
            aria-label="Open reference"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
      
      <p className="text-foreground-secondary text-xs mb-2">
        {reference.authors} ({reference.year})
        {reference.journal && <span className="italic"> — {reference.journal}</span>}
      </p>
      
      <div className="bg-info/5 rounded-lg p-3 border border-info/20 relative">
        <div className="flex items-start gap-2">
          <span className="shrink-0 w-5 h-5 rounded-full bg-info/20 border border-info/30 flex items-center justify-center mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-info" />
          </span>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-info block mb-1">
              Key Finding
            </span>
            <p className="text-foreground text-xs leading-relaxed font-medium">
              {reference.keyFindings}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EvidenceView = ({ monster }: EvidenceViewProps) => {
  const evidence = getMonsterEvidence(monster.id);

  if (!evidence) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-warning/10 border border-warning/30 flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8 text-warning" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Evidence Coming Soon</h3>
        <p className="text-foreground-secondary text-sm max-w-md">
          Academic references and real-world research for this monster are currently being compiled. Check back soon!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Real World Problem */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          The Real-World Problem
        </h2>
        <p className="text-foreground leading-relaxed text-sm sm:text-base">
          {evidence.realWorldProblem}
        </p>
      </section>

      {/* Prevalence */}
      <section className="bg-gradient-to-r from-info/10 via-info/5 to-transparent border border-info/20 rounded-xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-info/20 border border-info/30 flex items-center justify-center shrink-0">
            <TrendingDown className="w-5 h-5 text-info" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-info mb-2">
              Prevalence & Impact
            </h3>
            <p className="text-foreground text-sm sm:text-base leading-relaxed">
              {evidence.prevalence}
            </p>
          </div>
        </div>
      </section>

      {/* Manifestations */}
      <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-danger/20 via-danger/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-danger/20">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-danger flex items-center gap-2">
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            How It Manifests
          </h2>
        </div>
        
        <div className="p-3 sm:p-5">
          <ul className="space-y-2">
            {evidence.manifestations.map((item, i) => (
              <li key={i} className="text-foreground-secondary text-sm flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-danger mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Impact */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground-secondary flex items-center gap-2">
          <TrendingDown className="w-4 h-4" />
          Documented Impact
        </h3>
        <p className="text-foreground text-sm sm:text-base leading-relaxed bg-background-secondary/30 border border-border rounded-xl p-4">
          {evidence.impact}
        </p>
      </section>

      {/* Case Studies */}
      {evidence.caseStudies && evidence.caseStudies.length > 0 && (
        <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-amber-500/20">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              Case Studies
            </h2>
          </div>
          
          <div className="p-3 sm:p-5 space-y-3">
            {evidence.caseStudies.map((study, i) => (
              <blockquote key={i} className="text-foreground text-sm bg-background/30 border-l-2 border-amber-500/50 pl-3 sm:pl-4 pr-2 sm:pr-3 py-2 rounded-r-lg leading-relaxed">
                <Quote className="w-3 h-3 text-amber-500/50 inline mr-1" />
                {study}
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Academic References */}
      <section className="bg-background-secondary/50 border border-border-medium rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-info/20 via-info/10 to-transparent px-4 sm:px-5 py-2.5 sm:py-3 border-b border-info/20">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-info flex items-center gap-2">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            Academic References ({evidence.references.length})
          </h2>
        </div>
        
        <div className="p-3 sm:p-5">
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {evidence.references.map((ref, i) => (
              <ReferenceCard key={i} reference={ref} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

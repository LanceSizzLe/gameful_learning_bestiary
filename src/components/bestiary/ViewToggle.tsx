import { Sparkles, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface ViewToggleProps {
  isRealWorld: boolean;
  onToggle: () => void;
}

export const ViewToggle = ({ isRealWorld, onToggle }: ViewToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className="relative flex items-center gap-1 p-1 rounded-full bg-background-tertiary border border-border-medium hover:border-primary/50 transition-all duration-300 group"
      aria-label={isRealWorld ? "Switch to fantasy view" : "Switch to evidence view"}
    >
      {/* Sliding background indicator */}
      <div
        className={cn(
          "absolute top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-primary transition-all duration-300 ease-out",
          isRealWorld ? "left-[calc(50%+2px)]" : "left-1"
        )}
      />

      {/* Fantasy option */}
      <div
        className={cn(
          "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-300",
          !isRealWorld ? "text-primary-foreground" : "text-foreground-secondary hover:text-foreground"
        )}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Fantasy</span>
      </div>

      {/* Evidence option */}
      <div
        className={cn(
          "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-300",
          isRealWorld ? "text-primary-foreground" : "text-foreground-secondary hover:text-foreground"
        )}
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Evidence</span>
      </div>
    </button>
  );
};

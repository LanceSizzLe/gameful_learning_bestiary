import { Swords } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background-secondary border-t border-border py-6 px-5 mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <p className="text-foreground-secondary mb-2 flex items-center justify-center gap-2">
            <Swords className="w-4 h-4" />
            Gameful Learning Bestiary • Created for educators who dare to play
          </p>
          <p className="text-foreground-tertiary text-sm">
            © 2026 • Open Educational Resource
          </p>
        </div>
      </div>
    </footer>
  );
};

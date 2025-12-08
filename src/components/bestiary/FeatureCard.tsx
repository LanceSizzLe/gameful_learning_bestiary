import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
}

export const FeatureCard = ({ icon: Icon, title, subtitle, description }: FeatureCardProps) => {
  return (
    <div className="group cursor-pointer transition-all duration-500 hover:scale-105 hover:-rotate-1">
      <div className="relative rounded-2xl border border-border-medium bg-gradient-to-br from-background to-background-secondary shadow-xl overflow-hidden transition-all duration-700 hover:border-primary/30 hover:shadow-glow">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
        
        {/* Content */}
        <div className="relative z-10 p-8 flex flex-col items-center text-center">
          {/* Icon container - PERFECT CIRCLE */}
          <div className="relative mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-background-elevated to-background-tertiary border border-border-medium shadow-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-glow">
              <Icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
          </div>
          
          {/* Title */}
          <div className="mb-4 transition-transform duration-300 group-hover:scale-105">
            <h3 className="font-serif text-xl font-bold mb-1">{title}</h3>
            <span className="text-xs font-medium text-foreground-secondary uppercase tracking-wide">
              {subtitle}
            </span>
          </div>
          
          {/* Description */}
          <p className="text-foreground-secondary text-sm leading-relaxed transition-colors duration-300 group-hover:text-foreground">
            {description}
          </p>
          
          {/* Divider */}
          <div className="w-1/3 h-0.5 bg-gradient-to-r from-transparent via-foreground to-transparent rounded-full mt-6 opacity-50 transition-all duration-500 group-hover:w-1/2 group-hover:opacity-100" />
          
          {/* Dots */}
          <div className="flex gap-2 mt-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

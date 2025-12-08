import { Contribution } from "@/pages/Contribute";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skull, MapPin, Swords, Clock, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface ContributionCardProps {
  contribution: Contribution;
  isOwner: boolean;
  onRefresh: () => void;
  style?: React.CSSProperties;
}

export const ContributionCard = ({ contribution, isOwner, onRefresh, style }: ContributionCardProps) => {
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this contribution?")) return;
    
    try {
      const { error } = await supabase
        .from("community_contributions")
        .delete()
        .eq("id", contribution.id);

      if (error) throw error;
      toast.success("Contribution deleted");
      onRefresh();
    } catch (error) {
      console.error("Error deleting contribution:", error);
      toast.error("Failed to delete contribution");
    }
  };

  const statusConfig = {
    pending: { label: "Pending Review", className: "bg-warning/20 text-warning border-warning/30" },
    approved: { label: "Approved", className: "bg-success/20 text-success border-success/30" },
    rejected: { label: "Not Approved", className: "bg-destructive/20 text-destructive border-destructive/30" }
  };

  const status = statusConfig[contribution.status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <article 
      className="group relative bg-background-secondary/50 border border-border rounded-2xl p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up"
      style={style}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Skull className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-lg leading-tight truncate">
              {contribution.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className={status.className}>
                {status.label}
              </Badge>
            </div>
          </div>
        </div>
        
        {isOwner && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="h-8 w-8 text-foreground-tertiary hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Description */}
      <p className="text-foreground-secondary text-sm leading-relaxed mb-4 line-clamp-3">
        {contribution.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {contribution.monster_type && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-background-tertiary/50 rounded-full text-xs text-foreground-secondary">
            <Skull className="w-3 h-3" />
            {contribution.monster_type}
          </div>
        )}
        {contribution.context && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-background-tertiary/50 rounded-full text-xs text-foreground-secondary">
            <MapPin className="w-3 h-3" />
            {contribution.context}
          </div>
        )}
      </div>

      {/* Strategies */}
      {contribution.strategies && (
        <div className="mb-4 p-3 bg-background/50 border border-border-medium rounded-xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-1.5">
            <Swords className="w-3 h-3" />
            Strategies
          </div>
          <p className="text-foreground-secondary text-xs leading-relaxed line-clamp-2">
            {contribution.strategies}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center gap-1.5 text-xs text-foreground-tertiary">
        <Clock className="w-3 h-3" />
        {formatDistanceToNow(new Date(contribution.created_at), { addSuffix: true })}
      </div>
    </article>
  );
};

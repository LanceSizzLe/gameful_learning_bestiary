import { Contribution } from "@/pages/Contribute";
import { ContributionCard } from "./ContributionCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Ghost } from "lucide-react";

interface ContributionBoardProps {
  contributions: Contribution[];
  loading: boolean;
  currentUserId?: string;
  onRefresh: () => void;
}

export const ContributionBoard = ({ contributions, loading, currentUserId, onRefresh }: ContributionBoardProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (contributions.length === 0) {
    return (
      <div className="text-center py-16 bg-background-secondary/30 border border-border rounded-3xl">
        <Ghost className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
        <h3 className="font-serif text-xl font-bold mb-2">No Monsters Yet</h3>
        <p className="text-foreground-secondary max-w-md mx-auto">
          Be the first to share a monster from your teaching experience! 
          Your contributions help build our community bestiary.
        </p>
      </div>
    );
  }

  // Group by status for visual separation
  const approved = contributions.filter(c => c.status === "approved");
  const pending = contributions.filter(c => c.status === "pending" && c.user_id === currentUserId);
  const allContributions = [...approved, ...pending];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {allContributions.map((contribution, index) => (
        <ContributionCard 
          key={contribution.id} 
          contribution={contribution}
          isOwner={currentUserId === contribution.user_id}
          onRefresh={onRefresh}
          style={{ animationDelay: `${index * 50}ms` }}
        />
      ))}
    </div>
  );
};

import { useState, useEffect } from "react";
import { Header } from "@/components/bestiary/Header";
import { Footer } from "@/components/bestiary/Footer";
import { QuestProvider } from "@/contexts/QuestContext";
import { Helmet } from "react-helmet";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { ContributionBoard } from "@/components/contribute/ContributionBoard";
import { ContributionForm } from "@/components/contribute/ContributionForm";
import { Sparkles, Users, Plus, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export interface Contribution {
  id: string;
  user_id: string;
  title: string;
  description: string;
  monster_type: string | null;
  context: string | null;
  strategies: string | null;
  status: string;
  votes: number;
  created_at: string;
  updated_at: string;
}

const Contribute = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchContributions();
  }, []);

  const fetchContributions = async () => {
    try {
      const { data, error } = await supabase
        .from("community_contributions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setContributions(data || []);
    } catch (error) {
      console.error("Error fetching contributions:", error);
      toast.error("Failed to load contributions");
    } finally {
      setLoading(false);
    }
  };

  const handleContributionAdded = () => {
    fetchContributions();
    setShowForm(false);
  };

  return (
    <QuestProvider>
      <Helmet>
        <title>Contribute | Gameful Learning Bestiary</title>
        <meta 
          name="description" 
          content="Share your own educational monsters! Contribute ideas from your teaching experience to help build the community bestiary." 
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col relative">
        <Header currentView="contribute" onViewChange={() => {}} />
        
        <main className="flex-1 max-w-7xl mx-auto px-5 py-12 w-full">
          {/* Hero Section */}
          <section className="text-center mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Community Board</span>
            </div>
            
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold mb-6 leading-tight">
              Share Your <span className="gradient-text">Monsters</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground-secondary max-w-3xl mx-auto leading-relaxed mb-8">
              Every educator has faced unique obstacles. Share the monsters you've encountered in your teaching practice 
              and help others prepare for battle.
            </p>
            
            {!authLoading && (
              user ? (
                <Button
                  onClick={() => setShowForm(!showForm)}
                  className="h-14 px-8 rounded-full font-semibold text-base bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-glow hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  {showForm ? "Cancel" : "Contribute a Monster"}
                </Button>
              ) : (
                <Button
                  onClick={() => navigate("/auth")}
                  variant="outline"
                  className="h-14 px-8 rounded-full font-semibold text-base border-border-medium"
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Sign In to Contribute
                </Button>
              )
            )}
          </section>

          {/* Contribution Form */}
          {showForm && user && (
            <section className="mb-12 animate-fade-in-up">
              <ContributionForm 
                userId={user.id} 
                onSuccess={handleContributionAdded}
                onCancel={() => setShowForm(false)}
              />
            </section>
          )}

          {/* Stats */}
          <section className="grid grid-cols-3 gap-4 mb-12">
            {[
              { value: contributions.length.toString(), label: "Contributions" },
              { value: contributions.filter(c => c.status === "approved").length.toString(), label: "Approved" },
              { value: new Set(contributions.map(c => c.monster_type).filter(Boolean)).size.toString(), label: "Categories" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-background-secondary/50 border border-border rounded-2xl p-5 text-center"
              >
                <div className="font-display text-3xl font-extrabold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </section>

          {/* Contribution Board */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-serif text-2xl font-bold">Community Contributions</h2>
            </div>
            
            <ContributionBoard 
              contributions={contributions} 
              loading={loading}
              currentUserId={user?.id}
              onRefresh={fetchContributions}
            />
          </section>
        </main>
        
        <Footer />
      </div>
    </QuestProvider>
  );
};

export default Contribute;

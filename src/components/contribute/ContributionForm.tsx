import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Skull, Send, X } from "lucide-react";

const MONSTER_TYPES = [
  "Resource Barriers",
  "Institutional Resistance",
  "Student Engagement",
  "Technical Challenges",
  "Assessment Issues",
  "Time Constraints",
  "Cultural Resistance",
  "Other"
];

const CONTEXTS = [
  "K-12 Education",
  "Higher Education",
  "Corporate Training",
  "Online Learning",
  "Homeschool",
  "Community Education",
  "Other"
];

interface ContributionFormProps {
  userId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ContributionForm = ({ userId, onSuccess, onCancel }: ContributionFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    monster_type: "",
    context: "",
    strategies: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Please fill in the title and description");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from("community_contributions")
        .insert({
          user_id: userId,
          title: formData.title.trim(),
          description: formData.description.trim(),
          monster_type: formData.monster_type || null,
          context: formData.context || null,
          strategies: formData.strategies.trim() || null,
          status: "pending"
        });

      if (error) throw error;

      toast.success("Monster submitted! It will appear after review.");
      onSuccess();
    } catch (error) {
      console.error("Error submitting contribution:", error);
      toast.error("Failed to submit contribution");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-background-secondary/50 border border-border rounded-3xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center">
          <Skull className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold">Describe Your Monster</h3>
          <p className="text-sm text-foreground-secondary">What obstacle have you faced in your practice?</p>
        </div>
      </div>

      <div className="grid gap-5">
        <div>
          <label className="block text-sm font-semibold mb-2">Monster Name *</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., The Feedback Phantom, The Grading Golem..."
            className="bg-background border-border-medium"
            maxLength={100}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Description *</label>
          <Textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe this obstacle - what does it do? How does it manifest in educational settings?"
            className="bg-background border-border-medium min-h-[120px]"
            maxLength={1000}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-2">Category</label>
            <Select
              value={formData.monster_type}
              onValueChange={(value) => setFormData({ ...formData, monster_type: value })}
            >
              <SelectTrigger className="bg-background border-border-medium">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {MONSTER_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Context</label>
            <Select
              value={formData.context}
              onValueChange={(value) => setFormData({ ...formData, context: value })}
            >
              <SelectTrigger className="bg-background border-border-medium">
                <SelectValue placeholder="Where did you encounter it?" />
              </SelectTrigger>
              <SelectContent>
                {CONTEXTS.map((ctx) => (
                  <SelectItem key={ctx} value={ctx}>{ctx}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Defeat Strategies (Optional)</label>
          <Textarea
            value={formData.strategies}
            onChange={(e) => setFormData({ ...formData, strategies: e.target.value })}
            placeholder="What strategies have you tried? What worked or didn't work?"
            className="bg-background border-border-medium min-h-[80px]"
            maxLength={500}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 h-12 rounded-full"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="flex-1 h-12 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground"
          >
            <Send className="w-4 h-4 mr-2" />
            {loading ? "Submitting..." : "Submit Monster"}
          </Button>
        </div>
      </div>
    </form>
  );
};

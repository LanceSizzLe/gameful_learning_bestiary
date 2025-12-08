import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Swords, LogOut, StickyNote, Target, Map, Star, Plus, Trash2, 
  ChevronRight, Check, Edit2, Save, X 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BESTIARY_DATA } from "@/data/bestiaryData";
import { QUESTS } from "@/data/questData";

interface Note {
  id: string;
  title: string;
  content: string | null;
  monster_id: string | null;
  created_at: string;
}

interface Campaign {
  id: string;
  title: string;
  description: string | null;
  monster_ids: string[];
  status: string;
  created_at: string;
}

interface Progress {
  id: string;
  quest_id: string;
  monster_id: string;
  completed_at: string;
}

interface Favorite {
  id: string;
  monster_id: string;
}

const Dashboard = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [notes, setNotes] = useState<Note[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [newCampaignTitle, setNewCampaignTitle] = useState("");
  const [newCampaignDesc, setNewCampaignDesc] = useState("");
  const [editingNote, setEditingNote] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    const [notesRes, campaignsRes, progressRes, favoritesRes] = await Promise.all([
      supabase.from("user_notes").select("*").order("created_at", { ascending: false }),
      supabase.from("user_campaigns").select("*").order("created_at", { ascending: false }),
      supabase.from("user_quest_progress").select("*"),
      supabase.from("user_favorites").select("*"),
    ]);

    if (notesRes.data) setNotes(notesRes.data);
    if (campaignsRes.data) setCampaigns(campaignsRes.data);
    if (progressRes.data) setProgress(progressRes.data);
    if (favoritesRes.data) setFavorites(favoritesRes.data);
  };

  const addNote = async () => {
    if (!newNoteTitle.trim()) return;
    const { error } = await supabase.from("user_notes").insert({
      user_id: user!.id,
      title: newNoteTitle,
      content: newNoteContent || null,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setNewNoteTitle("");
      setNewNoteContent("");
      fetchData();
      toast({ title: "Note added!" });
    }
  };

  const deleteNote = async (id: string) => {
    await supabase.from("user_notes").delete().eq("id", id);
    fetchData();
  };

  const updateNote = async (id: string, title: string, content: string) => {
    await supabase.from("user_notes").update({ title, content }).eq("id", id);
    setEditingNote(null);
    fetchData();
  };

  const addCampaign = async () => {
    if (!newCampaignTitle.trim()) return;
    const { error } = await supabase.from("user_campaigns").insert({
      user_id: user!.id,
      title: newCampaignTitle,
      description: newCampaignDesc || null,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setNewCampaignTitle("");
      setNewCampaignDesc("");
      fetchData();
      toast({ title: "Campaign created!" });
    }
  };

  const deleteCampaign = async (id: string) => {
    await supabase.from("user_campaigns").delete().eq("id", id);
    fetchData();
  };

  const toggleFavorite = async (monsterId: string) => {
    const existing = favorites.find(f => f.monster_id === monsterId);
    if (existing) {
      await supabase.from("user_favorites").delete().eq("id", existing.id);
    } else {
      await supabase.from("user_favorites").insert({ user_id: user!.id, monster_id: monsterId });
    }
    fetchData();
  };

  const getMonsterName = (id: string) => BESTIARY_DATA.monsters.find(m => m.id === id)?.name || id;
  const getQuestTitle = (id: string) => QUESTS.find(q => q.id === id)?.title || id;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground-secondary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-3 font-display font-extrabold text-xl tracking-tight">
            <Swords className="w-6 h-6 text-primary" />
            <span>BESTIARY</span>
          </button>
          <div className="flex items-center gap-4">
            <span className="text-foreground-secondary text-sm">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={signOut} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="font-serif text-4xl font-bold mb-2">Your Dashboard</h1>
        <p className="text-foreground-secondary mb-8">Track progress, plan campaigns, and take notes</p>

        <Tabs defaultValue="notes" className="space-y-6">
          <TabsList className="bg-background-secondary border border-border">
            <TabsTrigger value="notes" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <StickyNote className="w-4 h-4" />
              Notes
            </TabsTrigger>
            <TabsTrigger value="progress" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Target className="w-4 h-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="campaigns" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Map className="w-4 h-4" />
              Campaigns
            </TabsTrigger>
            <TabsTrigger value="favorites" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Star className="w-4 h-4" />
              Favorites
            </TabsTrigger>
          </TabsList>

          {/* Notes Tab */}
          <TabsContent value="notes" className="space-y-6">
            <div className="bg-background-secondary border border-border-medium rounded-xl p-5">
              <h3 className="font-bold mb-4">Add New Note</h3>
              <div className="space-y-3">
                <Input
                  placeholder="Note title..."
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  className="bg-background"
                />
                <Textarea
                  placeholder="Write your notes here..."
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="bg-background min-h-[100px]"
                />
                <Button onClick={addNote} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Note
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {notes.length === 0 ? (
                <div className="text-center py-12 text-foreground-secondary">No notes yet. Create your first note above!</div>
              ) : (
                notes.map((note) => (
                  <div key={note.id} className="bg-background-secondary border border-border rounded-xl p-5">
                    {editingNote === note.id ? (
                      <NoteEditor note={note} onSave={updateNote} onCancel={() => setEditingNote(null)} />
                    ) : (
                      <>
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-lg">{note.title}</h4>
                          <div className="flex gap-2">
                            <button onClick={() => setEditingNote(note.id)} className="text-foreground-tertiary hover:text-primary">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteNote(note.id)} className="text-foreground-tertiary hover:text-danger">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        {note.content && <p className="text-foreground-secondary whitespace-pre-wrap">{note.content}</p>}
                        <p className="text-xs text-foreground-tertiary mt-3">{new Date(note.created_at).toLocaleDateString()}</p>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <div className="grid gap-4">
              <div className="bg-background-secondary border border-border-medium rounded-xl p-5">
                <h3 className="font-bold mb-4">Quest Progress</h3>
                <div className="space-y-3">
                  {QUESTS.slice(0, 5).map((quest) => {
                    const questProgress = progress.filter(p => p.quest_id === quest.id);
                    const completed = questProgress.length >= quest.requiredTallies;
                    return (
                      <div key={quest.id} className={`flex items-center justify-between p-3 rounded-lg border ${completed ? "bg-success/10 border-success/30" : "bg-background border-border"}`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${completed ? "border-success bg-success" : "border-border"}`}>
                            {completed && <Check className="w-4 h-4 text-success-foreground" />}
                          </div>
                          <div>
                            <div className="font-medium">{quest.title}</div>
                            <div className="text-xs text-foreground-secondary">{questProgress.length}/{quest.requiredTallies} tallies</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-background-secondary border border-border-medium rounded-xl p-5">
                <h3 className="font-bold mb-4">Defeated Monsters</h3>
                <div className="flex flex-wrap gap-2">
                  {[...new Set(progress.map(p => p.monster_id))].map((monsterId) => (
                    <span key={monsterId} className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg border border-primary/30 text-sm font-medium">
                      {getMonsterName(monsterId)}
                    </span>
                  ))}
                  {progress.length === 0 && <p className="text-foreground-secondary">No monsters defeated yet</p>}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <div className="bg-background-secondary border border-border-medium rounded-xl p-5">
              <h3 className="font-bold mb-4">Create New Campaign</h3>
              <div className="space-y-3">
                <Input
                  placeholder="Campaign name..."
                  value={newCampaignTitle}
                  onChange={(e) => setNewCampaignTitle(e.target.value)}
                  className="bg-background"
                />
                <Textarea
                  placeholder="Campaign description and goals..."
                  value={newCampaignDesc}
                  onChange={(e) => setNewCampaignDesc(e.target.value)}
                  className="bg-background"
                />
                <Button onClick={addCampaign} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Campaign
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {campaigns.length === 0 ? (
                <div className="text-center py-12 text-foreground-secondary">No campaigns yet. Plan your first adventure!</div>
              ) : (
                campaigns.map((campaign) => (
                  <div key={campaign.id} className="bg-background-secondary border border-border rounded-xl p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-lg">{campaign.title}</h4>
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                          campaign.status === "completed" ? "bg-success/20 text-success" :
                          campaign.status === "active" ? "bg-primary/20 text-primary" :
                          "bg-warning/20 text-warning"
                        }`}>
                          {campaign.status}
                        </span>
                      </div>
                      <button onClick={() => deleteCampaign(campaign.id)} className="text-foreground-tertiary hover:text-danger">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {campaign.description && <p className="text-foreground-secondary mt-2">{campaign.description}</p>}
                    <p className="text-xs text-foreground-tertiary mt-3">{new Date(campaign.created_at).toLocaleDateString()}</p>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-6">
            <div className="bg-background-secondary border border-border-medium rounded-xl p-5">
              <h3 className="font-bold mb-4">Quick Reference</h3>
              <p className="text-foreground-secondary text-sm mb-4">Bookmark monsters for quick access. Click a monster below to toggle.</p>
              <div className="flex flex-wrap gap-2">
                {BESTIARY_DATA.monsters.map((monster) => {
                  const isFavorite = favorites.some(f => f.monster_id === monster.id);
                  return (
                    <button
                      key={monster.id}
                      onClick={() => toggleFavorite(monster.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        isFavorite 
                          ? "bg-warning/20 text-warning border border-warning/50" 
                          : "bg-background border border-border hover:border-primary"
                      }`}
                    >
                      <Star className={`w-3 h-3 inline mr-1.5 ${isFavorite ? "fill-warning" : ""}`} />
                      {monster.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {favorites.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {favorites.map((fav) => {
                  const monster = BESTIARY_DATA.monsters.find(m => m.id === fav.monster_id);
                  if (!monster) return null;
                  return (
                    <div key={fav.id} className="bg-background-secondary border border-border rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold">{monster.name}</h4>
                        <span className="text-xs px-2 py-0.5 bg-danger/20 text-danger rounded-full">CR {monster.cr}</span>
                      </div>
                      <p className="text-foreground-secondary text-sm italic">{monster.tagline}</p>
                      <button 
                        onClick={() => navigate("/")} 
                        className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 hover:underline"
                      >
                        View in Bestiary <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

// Note Editor Component
const NoteEditor = ({ note, onSave, onCancel }: { note: Note; onSave: (id: string, title: string, content: string) => void; onCancel: () => void }) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content || "");

  return (
    <div className="space-y-3">
      <Input value={title} onChange={(e) => setTitle(e.target.value)} className="bg-background" />
      <Textarea value={content} onChange={(e) => setContent(e.target.value)} className="bg-background min-h-[100px]" />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave(note.id, title, content)} className="gap-1">
          <Save className="w-3 h-3" />
          Save
        </Button>
        <Button size="sm" variant="outline" onClick={onCancel} className="gap-1">
          <X className="w-3 h-3" />
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;

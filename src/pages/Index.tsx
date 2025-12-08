import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/bestiary/Header";
import { Footer } from "@/components/bestiary/Footer";
import { HomeView } from "@/components/bestiary/HomeView";
import { BestiaryView } from "@/components/bestiary/BestiaryView";
import { DungeonMasterView } from "@/components/bestiary/DungeonMasterView";
import { QuestsView } from "@/components/bestiary/QuestsView";
import { ClassesView } from "@/components/bestiary/ClassesView";
import { QuestProvider } from "@/contexts/QuestContext";
import { Helmet } from "react-helmet";

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const viewParam = searchParams.get("view");
  const [currentView, setCurrentView] = useState(viewParam || "home");

  // Sync view from URL params
  useEffect(() => {
    if (viewParam && viewParam !== currentView) {
      setCurrentView(viewParam);
    }
  }, [viewParam]);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    if (view === "home") {
      setSearchParams({});
    } else {
      setSearchParams({ view });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <QuestProvider>
      <Helmet>
        <title>Gameful Learning Bestiary | D&D 5E Educational Monsters</title>
        <meta 
          name="description" 
          content="Transform pedagogical obstacles into epic D&D encounters. Each creature represents a real barrier to game-based learning—with stat blocks, strategies, and solutions." 
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col relative">
        <Header currentView={currentView} onViewChange={handleViewChange} />
        
        <main className="flex-1 max-w-7xl mx-auto px-5 py-12 w-full">
          {currentView === "home" && <HomeView onViewChange={handleViewChange} />}
          {currentView === "bestiary" && <BestiaryView />}
          {currentView === "dungeon-master" && <DungeonMasterView />}
          {currentView === "quests" && <QuestsView />}
          {currentView === "classes" && <ClassesView />}
        </main>
        
        <Footer />
      </div>
    </QuestProvider>
  );
};

export default Index;
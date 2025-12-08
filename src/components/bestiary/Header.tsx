import { Swords, Crown, User, X, Menu } from "lucide-react";
import { useState } from "react";
import { useQuest } from "@/contexts/QuestContext";
import { useClass } from "@/contexts/ClassContext";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Header = ({ currentView, onViewChange }: HeaderProps) => {
  const { userProgress } = useQuest();
  const { selectedClass, setSelectedClass } = useClass();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isAboutPage = location.pathname === "/about";
  
  const navItems = [
    { id: "home", label: "Home" },
  ];
  
  const otherNavItems = [
    { id: "bestiary", label: "Monsters" },
    { id: "dungeon-master", label: "AI DM" },
    { id: "classes", label: "Classes" },
    { id: "quests", label: "Quests" },
  ];

  const isContributePage = location.pathname === "/contribute";

  const handleNavigation = (viewId: string) => {
    if (isAboutPage || isContributePage) {
      // Navigate to Index with view param
      if (viewId === "home") {
        navigate("/");
      } else {
        navigate(`/?view=${viewId}`);
      }
    } else {
      onViewChange(viewId);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-5">
        <button 
          onClick={() => {
            if (location.pathname !== "/") {
              navigate("/");
            } else {
              onViewChange("home");
            }
          }}
          className="flex items-center gap-3 font-display font-extrabold text-xl tracking-tight hover:opacity-80 transition-opacity"
        >
          <Swords className="w-6 h-6 text-primary" />
          <span>GL BESTIARY</span>
          
          {/* Completionist Badge */}
          {userProgress.hasCompletionistBadge && (
            <div className="flex items-center gap-1.5 ml-2 px-2.5 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 rounded-full animate-pulse">
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Master</span>
            </div>
          )}
          
          {/* Selected Class Badge */}
          {selectedClass && (
            <div 
              className="flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full border cursor-pointer hover:opacity-80 transition-opacity"
              style={{ 
                backgroundColor: `${selectedClass.colour}15`,
                borderColor: `${selectedClass.colour}50`
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedClass(null);
              }}
              title="Click to clear class selection"
            >
              <span 
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: selectedClass.colour }}
              >
                {selectedClass.name}
              </span>
              <X className="w-3 h-3" style={{ color: selectedClass.colour }} />
            </div>
          )}
        </button>
        
        <div className="flex items-center gap-3">
          {/* Desktop Navigation */}
          {!isMobile && (
            <nav className="flex gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                    currentView === item.id && !isAboutPage
                      ? "bg-background-tertiary text-foreground"
                      : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => navigate("/about")}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                  isAboutPage
                    ? "bg-background-tertiary text-foreground"
                    : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                }`}
              >
                About
              </button>
              {otherNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                    currentView === item.id && !isAboutPage && !isContributePage
                      ? "bg-background-tertiary text-foreground"
                      : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => navigate("/contribute")}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                  isContributePage
                    ? "bg-background-tertiary text-foreground"
                    : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                }`}
              >
                Contribute
              </button>
            </nav>
          )}
          
          <ThemeToggle />
          
          {!loading && (
            <button
              onClick={() => navigate(user ? "/dashboard" : "/auth")}
              className="group relative flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold overflow-hidden"
            >
              {/* Animated gradient background */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] animate-gradient" />
              {/* Content */}
              <span className="relative flex items-center justify-center gap-2 text-primary-foreground">
                <User className="w-4 h-4" />
                <span>{user ? "Dashboard" : "Sign In"}</span>
              </span>
            </button>
          )}

          {/* Mobile Menu */}
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="p-2 rounded-lg hover:bg-background-tertiary transition-colors">
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-background border-border">
                <nav className="flex flex-col gap-2 mt-8">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        handleNavigation(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-4 py-3 rounded-xl text-left font-semibold transition-all duration-150 ${
                        currentView === item.id && !isAboutPage
                          ? "bg-background-tertiary text-foreground"
                          : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      navigate("/about");
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-left font-semibold transition-all duration-150 ${
                      isAboutPage
                        ? "bg-background-tertiary text-foreground"
                        : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                    }`}
                  >
                    About
                  </button>
                  {otherNavItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        handleNavigation(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-4 py-3 rounded-xl text-left font-semibold transition-all duration-150 ${
                        currentView === item.id && !isAboutPage && !isContributePage
                          ? "bg-background-tertiary text-foreground"
                          : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      navigate("/contribute");
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-left font-semibold transition-all duration-150 ${
                      isContributePage
                        ? "bg-background-tertiary text-foreground"
                        : "text-foreground-secondary hover:bg-background-hover hover:text-foreground"
                    }`}
                  >
                    Contribute
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
};
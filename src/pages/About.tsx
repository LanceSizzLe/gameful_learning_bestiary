import { Header } from "@/components/bestiary/Header";
import { Footer } from "@/components/bestiary/Footer";
import { QuestProvider } from "@/contexts/QuestContext";
import { Helmet } from "react-helmet";
import { BookOpen, Target, Lightbulb, GraduationCap, FlaskConical, Quote, Scroll, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { EvidenceGrid } from "@/components/about/EvidenceGrid";
import { HeroCardScanner } from "@/components/bestiary/HeroCardScanner";

const About = () => {
  const keyThemes = [
    { icon: Target, title: "Engagement", description: "Consistently improves across all game-based approaches" },
    { icon: Lightbulb, title: "Soft Skills", description: "Develops collaboration, problem-solving, and critical thinking" },
    { icon: GraduationCap, title: "Retention", description: "Higher knowledge retention rates than traditional methods" },
    { icon: FlaskConical, title: "Transfer", description: "Skills and knowledge transfer more effectively to real-world contexts" },
  ];

  return (
    <QuestProvider>
      <Helmet>
        <title>About | Gameful Learning Bestiary</title>
        <meta 
          name="description" 
          content="Learn about the Gameful Learning Bestiary - an open educational resource that transforms pedagogical obstacles into D&D-style monsters, backed by research evidence." 
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col relative">
        <Header currentView="about" onViewChange={() => {}} />
        
        {/* Curved Hero Card Scanner - Full Width */}
        <HeroCardScanner />
        
        <main className="flex-1 max-w-6xl mx-auto px-5 py-8 w-full">
          {/* Hero Section - Centered */}
          <section className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold mb-6 leading-tight">
              About the <span className="gradient-text">Bestiary</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground-secondary max-w-3xl mx-auto leading-relaxed">
              An open educational resource that transforms the invisible barriers to game-based learning 
              into tangible, defeatable creatures—because naming your obstacles is the first step to conquering them.
            </p>
          </section>

          {/* Two Column Layout - The Metaphor + How to Use */}
          <section className="grid lg:grid-cols-2 gap-6 mb-16">
            {/* The Metaphor */}
            <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold">The Metaphor</h2>
              </div>
              
              <div className="bg-background-secondary/50 border border-border rounded-2xl p-6 h-[calc(100%-4rem)] flex flex-col">
                <div className="flex gap-3 mb-4">
                  <Quote className="w-6 h-6 text-primary/60 flex-shrink-0 mt-1" />
                  <p className="text-base italic text-foreground-secondary leading-relaxed">
                    Every educator who has tried to bring games into their classroom has encountered resistance—
                    sometimes from administrators, sometimes from students, sometimes from their own doubts.
                  </p>
                </div>
                
                <p className="text-foreground-secondary leading-relaxed mb-4 text-base flex-1">
                  The <strong className="text-foreground">Gameful Learning Bestiary</strong> draws on tabletop 
                  role-playing to reframe these challenges. By giving each obstacle a name, stat block, and 
                  weaknesses, we transform abstract anxieties into concrete problems with solutions.
                </p>
                
                <p className="text-foreground-secondary leading-relaxed text-base">
                  When we approach professional development as a quest, our challenges become encounters 
                  rather than dead ends. Every monster in this bestiary has been defeated by educators before you.
                </p>
              </div>
            </div>

            {/* How to Use */}
            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/30 flex items-center justify-center">
                  <Scroll className="w-5 h-5 text-secondary" />
                </div>
                <h2 className="font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold">How to Use</h2>
              </div>
              
              <div className="bg-background-secondary/50 border border-border rounded-2xl p-6 h-[calc(100%-4rem)] flex flex-col justify-between gap-3">
                {[
                  { num: "01", title: "Identify Your Monster", desc: "Browse the bestiary to find the obstacles you face. Each monster represents a real barrier." },
                  { num: "02", title: "Study the Stat Block", desc: "Understand the monster's strengths, weaknesses, and behaviours. Knowledge is your weapon." },
                  { num: "03", title: "Deploy Strategies", desc: "Use the defeat strategies and research-backed approaches to overcome the obstacle." },
                ].map((step) => (
                  <div 
                    key={step.num}
                    className="flex gap-4 items-start"
                  >
                    <div className="text-2xl font-display font-black text-primary/80 w-10 flex-shrink-0">{step.num}</div>
                    <div>
                      <h4 className="font-display font-semibold text-base mb-0.5">{step.title}</h4>
                      <p className="text-sm text-foreground-secondary leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Separator className="my-12" />

          {/* Key Research Themes - Full Width, Centered */}
          <section className="mb-16 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-warning/10 border border-warning/30 flex items-center justify-center">
                <FlaskConical className="w-5 h-5 text-warning" />
              </div>
              <h2 className="font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold">Key Research Themes</h2>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {keyThemes.map((theme, index) => (
                <div 
                  key={theme.title} 
                  className="bg-background-secondary/30 border border-border rounded-xl p-5 text-center animate-fade-in-up group hover:border-primary/30 hover:bg-background-secondary/50 transition-all duration-300"
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <theme.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-display font-semibold text-base mb-1">{theme.title}</h4>
                  <p className="text-sm text-foreground-secondary leading-relaxed">{theme.description}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="my-12" />

          {/* Research Evidence */}
          <section className="mb-16 animate-fade-in-up" style={{ animationDelay: "500ms" }}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-info/10 border border-info/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-info" />
              </div>
              <h2 className="font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold">Research Evidence</h2>
            </div>
            
            <p className="text-foreground-secondary text-center mb-10 leading-relaxed text-base md:text-lg max-w-3xl mx-auto">
              The strategies in this bestiary are grounded in peer-reviewed research spanning educational games, 
              serious games, gameful learning, and playful pedagogy.
            </p>

            <EvidenceGrid />
          </section>

          <Separator className="my-12" />

          {/* License Section - Full Width */}
          <section className="animate-fade-in-up">
            <div className="bg-gradient-to-r from-primary/10 via-background-secondary/50 to-secondary/10 border border-border rounded-2xl p-8 md:p-10 text-center">
              <h3 className="font-display text-xl font-bold mb-3">Open Educational Resource</h3>
              <p className="text-foreground-secondary mb-4 text-base leading-relaxed max-w-2xl mx-auto">
                The Gameful Learning Bestiary is freely available for educators, researchers, and 
                game-based learning enthusiasts. Share it, adapt it, and use it to transform 
                your practice.
              </p>
              <p className="text-sm text-foreground-tertiary">
                Created for educators who dare to play.
              </p>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </QuestProvider>
  );
};

export default About;
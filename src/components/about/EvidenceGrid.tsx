import { ExternalLink } from "lucide-react";

interface Study {
  title: string;
  source: string;
  finding: string;
  url: string;
}

interface EvidenceCategory {
  category: string;
  color: string;
  studies: Study[];
}

const researchEvidence: EvidenceCategory[] = [
  {
    category: "Educational Games",
    color: "154 100% 50%",
    studies: [
      {
        title: "The Impact of Educational Games on Learning Outcomes",
        source: "International Journal of Game-Based Learning (2024)",
        finding: "Meta-analysis demonstrates positive impact on learning outcomes across disciplines, with effect sizes ranging from 0.3 to 0.8 standard deviations.",
        url: "https://www.sciencedirect.com/org/science/article/pii/S2155684924000010",
      },
      {
        title: "Outcomes of Game-Based Learning: Research Roundup",
        source: "Journalist's Resource",
        finding: "Comprehensive meta-analysis of multiple studies showing consistent positive outcomes in engagement, retention, and knowledge transfer.",
        url: "https://journalistsresource.org/education/outcomes-of-game-based-learning-research-roundup/",
      },
      {
        title: "Digital Game-Based Learning in High School Education",
        source: "Computers & Education (2012)",
        finding: "Review of 게임-based learning research found significant improvements in student motivation, engagement, and academic achievement across subjects.",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S0360131512000954",
      }
    ]
  },
  {
    category: "Serious Games",
    color: "280 80% 60%",
    studies: [
      {
        title: "Serious Games vs. Traditional Tutorials: A Randomised Controlled Trial",
        source: "Frontiers in Medicine (2024)",
        finding: "Randomized controlled trial demonstrated serious games achieved comparable or superior learning outcomes compared to traditional tutorial methods.",
        url: "https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1424024/full",
      },
      {
        title: "The Educational Impact of Comprehensive Serious Games",
        source: "PMC/National Institutes of Health",
        finding: "Significant educational impact demonstrated in professional training contexts, particularly in healthcare and technical education.",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11363834/",
      },
      {
        title: "Serious Games and Soft Skills in Higher Education",
        source: "MDPI Electronics (2023)",
        finding: "The game 'Compete!' effectively develops soft skills including collaboration, communication, and problem-solving in university students.",
        url: "https://www.mdpi.com/2079-9292/12/6/1432",
      }
    ]
  },
  {
    category: "Gameful Learning",
    color: "197 100% 50%",
    studies: [
      {
        title: "Gamification in Higher Education: A Case Study in Educational Sciences",
        source: "Springer TechTrends (2025)",
        finding: "Study of 354 students showed high levels of engagement, participation, and motivation in gamified courses at both bachelor's and master's degree levels.",
        url: "https://link.springer.com/article/10.1007/s11528-025-01056-2",
      },
      {
        title: "Impact of a Gameful Learning Approach on Cariology Teaching",
        source: "Academia.edu / Journal of Dental Education",
        finding: "Gameful approaches significantly improved both teaching effectiveness and learning outcomes in specialised dental education.",
        url: "https://www.academia.edu/72678346/Impact_of_a_Gameful_Learning_Approach_on_Cariology_Teaching_and_Learning",
      },
      {
        title: "Gameful Design for Gameful Learning",
        source: "University of Michigan GaLA Research",
        finding: "Framework demonstrating how gameful design principles create intrinsically motivating learning environments through autonomy, competence, and relatedness.",
        url: "https://www.gamefuldesign.org/",
      }
    ]
  },
  {
    category: "Playful Pedagogy",
    color: "40 100% 50%",
    studies: [
      {
        title: "How to Promote Playful Learning: Insights from Innovative Classrooms",
        source: "Nature Humanities & Social Sciences Communications (2025)",
        finding: "Playful learning recognised as a multifaceted approach that fosters a range of children's abilities across cognitive, social, and emotional domains.",
        url: "https://www.nature.com/articles/s41599-025-05291-z",
      },
      {
        title: "Playful Pedagogy for Deeper Learning",
        source: "Early Child Development and Care (2019)",
        finding: "Wales Foundation Phase study demonstrates that play-based approaches lead to 'deeper learning' with improved transfer of skills to new contexts.",
        url: "https://repository.uwtsd.ac.uk/1105/1/Wainwright%20et%20al.%202018_ECDC%20article%20Aug_%20final.pdf",
      },
      {
        title: "Playful Pedagogy Toolkit",
        source: "Play Scotland (2020)",
        finding: "Comprehensive framework showing children 'learn best in environments that inspire them to be curious and creative' through quality interactions.",
        url: "http://www.playscotland.org/wp-content/uploads/Playful-Pedagogy-Toolkit.pdf",
      }
    ]
  }
];

interface StudyCardProps {
  study: Study;
  index: number;
  categoryColor: string;
}

const StudyCard = ({ study, index, categoryColor }: StudyCardProps) => {
  return (
    <a 
      href={study.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-background-secondary/40 border border-border rounded-xl p-4 transition-all duration-300 hover:border-border-medium hover:bg-background-secondary/60 hover:-translate-y-0.5"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-semibold text-sm text-foreground mb-1 leading-snug group-hover:text-primary transition-colors">
            {study.title}
          </h4>
          <p className="text-xs mb-2 font-medium" style={{ color: `hsl(${categoryColor})` }}>
            {study.source}
          </p>
          <p className="text-xs text-foreground-secondary leading-relaxed">
            {study.finding}
          </p>
        </div>
        <ExternalLink className="w-4 h-4 text-foreground-tertiary flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </a>
  );
};

export const EvidenceGrid = () => {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {researchEvidence.map((category, categoryIndex) => (
        <div key={category.category}>
          <div 
            className="flex items-center gap-2 mb-4 pb-2 border-b border-border"
          >
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: `hsl(${category.color})` }}
            />
            <h3 className="font-display text-base font-bold text-foreground">
              {category.category}
            </h3>
            <span className="text-xs text-foreground-tertiary ml-auto">
              {category.studies.length} {category.studies.length === 1 ? 'study' : 'studies'}
            </span>
          </div>
          <div className="space-y-3">
            {category.studies.map((study, index) => (
              <StudyCard 
                key={study.title} 
                study={study} 
                index={categoryIndex * 3 + index}
                categoryColor={category.color}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
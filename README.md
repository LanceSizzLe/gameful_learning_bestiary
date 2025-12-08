# 🐉 Gameful Learning Bestiary

> An interactive, gamified bestiary of educational challenges faced by students and teachers, designed to transform learning obstacles into conquerable quests.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 📖 About

The **Gameful Learning Bestiary** is an educational tool that catalogs common challenges in education as fantasy-style "monsters" that educators and students can learn to identify and overcome. Drawing from research in pedagogy, psychology, and educational technology, this bestiary transforms abstract educational concepts into engaging, memorable characters.

### Key Concepts

- 🎯 **Monsters**: Educational challenges (e.g., "Dragon of Deadlines", "Ghost of Imposter Syndrome")
- 🗺️ **Quests**: Strategies and interventions to overcome these challenges
- ⚔️ **Classes**: Different learner archetypes and teaching approaches
- 📚 **Academic References**: Research-backed strategies and citations
- 🏰 **Campaigns**: Track your progress in defeating multiple related monsters

---

## ✨ Features

### 🔍 Core Features
- **Comprehensive Bestiary**: Browse 100+ educational "monsters" with detailed stats, weaknesses, and strategies
- **Quest System**: Discover structured approaches to overcome each challenge
- **Character Classes**: Explore different learning styles and teaching philosophies
- **Search & Filter**: Find monsters by type, difficulty, or context (K-12, Higher Ed, Corporate)
- **Academic Grounding**: Every monster links to educational research and proven strategies

### 👤 User Features (Optional)
- **User Accounts**: Create profiles and track your journey
- **Favorites**: Bookmark monsters you encounter frequently
- **Personal Notes**: Document your experiences and strategies
- **Progress Tracking**: Track which quests you've completed
- **Campaign Manager**: Organize multiple challenges into cohesive campaigns
- **Community Contributions**: Submit your own educational challenges

### 🎨 Technical Features
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Dark Mode**: Easy on the eyes during late-night lesson planning
- **Offline Content**: All core educational content works without internet
- **Fast Performance**: Optimized bundle with lazy loading
- **Accessible**: WCAG-compliant UI components

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **pnpm** (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/gameful-learning-bestiary.git
cd gameful-learning-bestiary

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app running locally! 🎉

---

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching

### UI/Styling
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - High-quality React components
- **Radix UI** - Accessible primitives
- **Lucide React** - Beautiful icons
- **Recharts** - Data visualizations

### Backend (Optional)
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Row Level Security
  - Real-time subscriptions

### Additional Libraries
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Three.js** - 3D visualizations
- **date-fns** - Date utilities

---

## 📦 Project Structure

```
gameful-learning-bestiary/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── bestiary/       # Monster-related components
│   │   ├── quests/         # Quest-related components
│   │   ├── ui/             # shadcn/ui components
│   │   └── ...
│   ├── data/               # Core content (ALL STATIC!)
│   │   ├── bestiaryData.ts      # 100+ monster definitions
│   │   ├── questData.ts         # Quest definitions
│   │   ├── classData.ts         # Character classes
│   │   ├── academicReferences.ts # Research citations
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Home page
│   │   ├── Bestiary.tsx    # Monster browser
│   │   ├── Quests.tsx      # Quest system
│   │   └── ...
│   ├── hooks/              # Custom React hooks
│   ├── contexts/           # React contexts
│   ├── lib/                # Utility functions
│   └── integrations:supabase/  # Backend integration
├── supabase/
│   ├── migrations/         # Database schema
│   └── functions/          # Edge functions
├── public/                 # Static assets
└── ...config files
```

---

## 🎮 Usage

### Browsing Monsters

1. **Explore the Bestiary**: Browse all educational challenges
2. **Filter by Type**: Find specific categories (Cognitive, Resource, Institutional, etc.)
3. **Search**: Look for monsters by name or description
4. **View Details**: Click any monster to see stats, weaknesses, and strategies

### Using Quests

1. **Browse Quests**: Discover structured approaches to challenges
2. **Filter by Monster**: Find quests for specific challenges
3. **Track Progress**: Mark quests as complete (requires account)

### Character Classes

Explore different teaching philosophies and learning styles:
- **The Innovator**: Embraces new educational technology
- **The Traditionalist**: Values time-tested methods
- **The Collaborator**: Focuses on peer learning
- And many more...

---

## 🗄️ Database Setup (Optional)

User features require a Supabase backend. Follow these steps:

### 1. Create Supabase Project

1. Sign up at [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for initialization (~2 minutes)

### 2. Run Migrations

Go to **SQL Editor** in Supabase dashboard and run the SQL from:
- `supabase/migrations/20251205092633_*.sql` (profiles, favorites, notes, etc.)
- `supabase/migrations/20251205092733_*.sql` (function updates)
- `supabase/migrations/20251207064834_*.sql` (community contributions)

Or use the combined file: `combined-migrations.sql`

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-public-key
```

Get these values from **Project Settings → API** in Supabase.

### 4. Configure Authentication

In Supabase dashboard:
- **Authentication → URL Configuration**
- Add your site URL to allowed redirect URLs
- Enable email authentication (or OAuth providers)

### 5. Test

```bash
npm run dev
```

Try signing up and creating an account!

---

## 🚢 Deployment

### Option 1: Static Site (No User Accounts)

Perfect for demos or if you don't need user features.

**Netlify:**
```bash
# Build the app
npm run build

# Deploy dist/ folder to Netlify
# Drag & drop on netlify.com
```

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**GitHub Pages:**
```bash
npm run build
# Push dist/ to gh-pages branch
```

### Option 2: Full Stack (With Supabase)

Same as Option 1, but add environment variables:

**On Netlify/Vercel:**
1. Go to Site Settings → Environment Variables
2. Add `VITE_SUPABASE_URL`
3. Add `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Redeploy

### Continuous Deployment

Both Netlify and Vercel support automatic deployments from GitHub:
1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Every push auto-deploys!

---

## 🛠️ Development

### Available Scripts

```bash
# Start dev server (with HMR)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint

# Type check
npm run type-check
```

### Code Style

This project uses:
- **ESLint** for code linting
- **TypeScript** for type safety
- **Prettier** (recommended) for formatting

### Adding New Monsters

Edit `src/data/bestiaryData.ts`:

```typescript
{
  id: "your-monster-slug",
  name: "Your Monster Name",
  type: "Cognitive", // or Resource, Institutional, etc.
  description: "What this challenge represents...",
  stats: {
    challenge_rating: 5,
    threat_level: "moderate",
    // ... more stats
  },
  weaknesses: ["Strategy 1", "Strategy 2"],
  resistances: ["Common misconception"],
  // ... more properties
}
```

### Adding New Quests

Edit `src/data/questData.ts`:

```typescript
{
  id: "your-quest-slug",
  title: "Quest Name",
  description: "What this quest teaches...",
  monsterIds: ["related-monster-id"],
  difficulty: "intermediate",
  objectives: [
    "Step 1: Do this",
    "Step 2: Do that",
  ],
  // ... more properties
}
```

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Ways to Contribute

1. **Add New Monsters**: Share educational challenges you've encountered
2. **Improve Strategies**: Suggest better approaches to existing monsters
3. **Add Academic References**: Link to relevant research
4. **Fix Bugs**: Report or fix issues
5. **Improve Documentation**: Help others understand the project
6. **Translations**: Help make this accessible in other languages

### Contribution Process

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add some amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Guidelines

- Follow existing code style
- Add TypeScript types for new code
- Test your changes locally
- Include relevant academic citations when adding educational content
- Update documentation as needed

---

## 📚 Educational Philosophy

This project is grounded in several educational theories:

- **Gamification**: Using game mechanics to increase engagement
- **Metacognition**: Helping learners recognize their own learning processes
- **Growth Mindset**: Framing challenges as conquerable obstacles
- **Universal Design for Learning (UDL)**: Multiple means of representation and engagement
- **Self-Determination Theory**: Supporting autonomy, competence, and relatedness

Each monster and quest is designed to help educators and students:
1. **Recognize** common educational challenges
2. **Name** them (reducing anxiety through identification)
3. **Understand** their mechanics (why they're difficult)
4. **Overcome** them (evidence-based strategies)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What This Means

✅ Use commercially  
✅ Modify  
✅ Distribute  
✅ Private use  

❗ License and copyright notice must be included

---

## 🙏 Acknowledgments

### Educational Frameworks
- Carol Dweck's Growth Mindset research
- Universal Design for Learning (CAST)
- Self-Determination Theory (Deci & Ryan)
- Cognitive Load Theory (Sweller)

### Technical Stack
- [Lovable](https://lovable.dev) - Initial development platform
- [Supabase](https://supabase.com) - Backend infrastructure
- [shadcn/ui](https://ui.shadcn.com) - UI component library
- [Tailwind CSS](https://tailwindcss.com) - Styling framework

### Community
Thanks to all educators who have shared their experiences with educational challenges, making this bestiary possible.

---

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/gameful-learning-bestiary/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/gameful-learning-bestiary/discussions)
- **Email**: your.email@example.com

---

## 🗺️ Roadmap

### Current Version (v1.0)
- ✅ 100+ educational monsters
- ✅ Quest system
- ✅ Character classes
- ✅ User accounts and progress tracking
- ✅ Community contributions

### Planned Features
- 🔄 AI-powered monster recommendations
- 🔄 Multi-language support
- 🔄 Mobile app (React Native)
- 🔄 Educator dashboard with analytics
- 🔄 Integration with Learning Management Systems (LMS)
- 🔄 Collaborative campaign features
- 🔄 Gamification leaderboards
- 🔄 Export notes and campaigns to PDF

---

## 📊 Project Stats

- **Lines of Code**: ~15,000+
- **Monsters**: 100+
- **Quests**: 50+
- **Character Classes**: 12+
- **Academic References**: 200+
- **Supported Contexts**: K-12, Higher Ed, Corporate Training

---

## 💡 Use Cases

### For Teachers
- Identify common student challenges
- Find research-backed interventions
- Plan lessons that address specific obstacles
- Share strategies with colleagues

### For Students
- Recognize their own learning challenges
- Feel empowered through naming obstacles
- Discover evidence-based study strategies
- Track personal growth

### For Instructional Designers
- Build curricula around common challenges
- Design interventions for specific contexts
- Create gamified learning experiences
- Research educational obstacles

### For Researchers
- Catalog educational phenomena
- Connect theory to practice
- Share research in an accessible format
- Collaborate on educational solutions

---

## 🎓 Citation

If you use this project in academic work, please cite:

```bibtex
@software{gameful_learning_bestiary,
  title = {Gameful Learning Bestiary},
  author = {Your Name},
  year = {2025},
  url = {https://github.com/yourusername/gameful-learning-bestiary},
  note = {An interactive bestiary of educational challenges}
}
```

---

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

<div align="center">

**Built with ❤️ by educators, for educators**

[Report Bug](https://github.com/yourusername/gameful-learning-bestiary/issues) · [Request Feature](https://github.com/yourusername/gameful-learning-bestiary/issues) · [Documentation](https://github.com/yourusername/gameful-learning-bestiary/wiki)

</div>

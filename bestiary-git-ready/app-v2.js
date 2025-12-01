// Gameful Learning Bestiary V2 - Modern Application
// With Dark/Light Mode Toggle

class BestiaryApp {
    constructor() {
        this.currentView = 'home';
        this.currentFilters = {
            search: '',
            affinity: '',
            difficulty: ''
        };
        this.theme = localStorage.getItem('theme') || 'dark';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.setupEventListeners();
        this.renderInitialContent();
    }
    
    // Theme Management
    applyTheme() {
        document.body.setAttribute('data-theme', this.theme);
    }
    
    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
    }
    
    setupEventListeners() {
        // Theme toggle
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.dataset.view;
                this.switchView(view);
            });
        });
        
        // Search
        document.getElementById('search-input')?.addEventListener('input', (e) => {
            this.currentFilters.search = e.target.value.toLowerCase();
            this.filterMonsters();
        });
        
        // Filters
        document.getElementById('affinity-filter')?.addEventListener('change', (e) => {
            this.currentFilters.affinity = e.target.value;
            this.filterMonsters();
        });
        
        document.getElementById('difficulty-filter')?.addEventListener('change', (e) => {
            this.currentFilters.difficulty = e.target.value;
            this.filterMonsters();
        });
        
        document.getElementById('reset-filters')?.addEventListener('click', () => {
            this.resetFilters();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMonsterModal();
            }
            if (e.key === 't' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }
    
    switchView(viewName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === viewName) {
                btn.classList.add('active');
            }
        });
        
        // Update views
        document.querySelectorAll('.view').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
            this.currentView = viewName;
            
            // Load content for specific views
            if (viewName === 'bestiary' && !this.monstersRendered) {
                this.renderMonsters();
                this.monstersRendered = true;
            } else if (viewName === 'taxonomy' && !this.taxonomyRendered) {
                this.renderTaxonomy();
                this.taxonomyRendered = true;
            } else if (viewName === 'quests' && !this.questsRendered) {
                this.renderQuests();
                this.questsRendered = true;
            }
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    renderInitialContent() {
        this.currentView = 'home';
    }
    
    renderMonsters(monsters = BESTIARY_DATA.monsters) {
        const grid = document.getElementById('monster-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        if (monsters.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-secondary);">
                    <h3 style="margin-bottom: 1rem;">No monsters found</h3>
                    <p>Try adjusting your filters or search terms.</p>
                </div>
            `;
            return;
        }
        
        monsters.forEach(monster => {
            const card = this.createMonsterCard(monster);
            grid.appendChild(card);
        });
    }
    
    createMonsterCard(monster) {
        const card = document.createElement('div');
        card.className = 'monster-card';
        card.onclick = () => this.showMonsterDetail(monster);
        
        card.innerHTML = `
            <div class="monster-image">
                <span style="position: relative; z-index: 1;">${this.getMonsterEmoji(monster.category)}</span>
            </div>
            <div class="monster-body">
                <h3 class="monster-name">${monster.name}</h3>
                <p class="monster-tagline">${monster.tagline}</p>
                <div class="monster-meta">
                    <span class="badge badge-cr">CR ${monster.cr}</span>
                    <span class="badge badge-theme">${BESTIARY_DATA.themes[monster.theme]?.label || monster.theme}</span>
                    <span class="badge badge-affinity">${this.capitalizeFirst(monster.affinity)}</span>
                </div>
                <p class="monster-summary">${this.truncateText(monster.summary, 140)}</p>
                <div class="read-more">
                    View Details
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 12L10 8L6 4"/>
                    </svg>
                </div>
            </div>
        `;
        
        return card;
    }
    
    showMonsterDetail(monster) {
        const modal = document.getElementById('monster-modal');
        const content = document.getElementById('monster-detail-content');
        
        if (!modal || !content) return;
        
        content.innerHTML = this.buildMonsterDetailHTML(monster);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    buildMonsterDetailHTML(m) {
        return `
            <div class="detail-section">
                <div style="display: inline-block; padding: 8px 16px; background: var(--bg-tertiary); border-radius: 9999px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem;">
                    ${m.category}
                </div>
                <h2 style="margin-bottom: 1rem;">${m.name}</h2>
                <p style="font-size: 1.25rem; color: var(--text-secondary); font-style: italic; margin-bottom: 1.5rem;">${m.tagline}</p>
                <div class="monster-meta">
                    <span class="badge badge-cr">CR ${m.cr}</span>
                    <span class="badge badge-theme">${BESTIARY_DATA.themes[m.theme]?.label}</span>
                    <span class="badge badge-affinity">${this.capitalizeFirst(m.affinity)}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>📜 Overview</h3>
                <p style="font-size: 1.125rem; margin-bottom: 1rem;"><strong>${m.summary}</strong></p>
                ${m.appearance ? `
                    <p style="margin-top: 1rem;">${m.appearance.description}</p>
                ` : ''}
            </div>
            
            ${m.lore ? `
                <div class="detail-section">
                    <h3>📚 Lore & Background</h3>
                    <p style="margin-bottom: 1rem;"><strong>Origin:</strong> ${m.lore.origin}</p>
                    <p style="margin-bottom: 1rem;"><strong>Behavior:</strong> ${m.lore.behavior}</p>
                    <p><strong>Habitat:</strong> ${m.lore.habitat}</p>
                </div>
            ` : ''}
            
            ${m.stats ? this.buildStatBlock(m) : ''}
            
            ${m.realWorld ? `
                <div class="detail-section">
                    <h3>🎓 Real-World Educational Challenge</h3>
                    <p style="margin-bottom: 1rem;"><strong>The Problem:</strong> ${m.realWorld.problem}</p>
                    ${m.realWorld.manifestations ? `
                        <div style="background: var(--bg-tertiary); border-radius: 16px; padding: 1.5rem; margin-top: 1rem;">
                            <strong>Common Manifestations:</strong>
                            <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                                ${m.realWorld.manifestations.map(man => `<li style="margin-bottom: 0.5rem;">${man}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    <p style="margin-top: 1rem;"><strong>Impact:</strong> ${m.realWorld.impact}</p>
                </div>
            ` : ''}
            
            ${m.defeatStrategies ? `
                <div class="detail-section">
                    <h3>🛡️ How to Defeat This Challenge</h3>
                    <div class="strategy-grid">
                        ${m.defeatStrategies.map(s => this.buildStrategyCard(s)).join('')}
                    </div>
                </div>
            ` : ''}
        `;
    }
    
    buildStatBlock(m) {
        const s = m.stats;
        return `
            <div class="detail-section">
                <h3>📊 D&D 5E Stat Block</h3>
                <div class="stat-block">
                    <div class="stat-line">
                        <span class="stat-label">${s.size} ${s.type}</span>
                        <span>${s.alignment}</span>
                    </div>
                    <hr style="margin: 1rem 0; border: none; border-top: 2px solid var(--border-medium);">
                    
                    <div class="stat-line">
                        <span class="stat-label">Armor Class</span>
                        <span>${s.ac}</span>
                    </div>
                    <div class="stat-line">
                        <span class="stat-label">Hit Points</span>
                        <span>${s.hp} (${s.hpDice})</span>
                    </div>
                    <div class="stat-line">
                        <span class="stat-label">Speed</span>
                        <span>${s.speed.walk}${s.speed.climb ? `, climb ${s.speed.climb}` : ''}${s.speed.fly ? `, fly ${s.speed.fly}` : ''}</span>
                    </div>
                    
                    <hr style="margin: 1rem 0; border: none; border-top: 2px solid var(--border-medium);">
                    
                    <div class="ability-scores">
                        ${['str', 'dex', 'con', 'int', 'wis', 'cha'].map(ability => `
                            <div class="ability-score">
                                <div class="ability-name">${ability.toUpperCase()}</div>
                                <div class="ability-value">${s.abilities[ability].score}</div>
                                <div class="ability-modifier">(${s.abilities[ability].modifier >= 0 ? '+' : ''}${s.abilities[ability].modifier})</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <hr style="margin: 1rem 0; border: none; border-top: 2px solid var(--border-medium);">
                    
                    ${s.skills ? `<div class="stat-line"><span class="stat-label">Skills</span><span>${Object.entries(s.skills).map(([k,v]) => `${this.capitalizeFirst(k)} +${v}`).join(', ')}</span></div>` : ''}
                    ${s.senses ? `<div class="stat-line"><span class="stat-label">Senses</span><span>${s.senses}</span></div>` : ''}
                    ${s.languages ? `<div class="stat-line"><span class="stat-label">Languages</span><span>${s.languages}</span></div>` : ''}
                    <div class="stat-line"><span class="stat-label">Challenge</span><span>CR ${m.cr}</span></div>
                    
                    ${s.specialTraits ? `
                        <hr style="margin: 1rem 0; border: none; border-top: 2px solid var(--border-medium);">
                        ${s.specialTraits.map(t => `
                            <p style="margin-bottom: 0.75rem;">
                                <strong>${t.name}.</strong> ${t.description}
                            </p>
                        `).join('')}
                    ` : ''}
                    
                    ${s.actions ? `
                        <hr style="margin: 1rem 0; border: none; border-top: 2px solid var(--border-medium);">
                        <h4 style="color: var(--accent-primary); margin-bottom: 0.75rem;">ACTIONS</h4>
                        ${s.actions.map(a => `
                            <p style="margin-bottom: 0.75rem;">
                                <strong>${a.name}.</strong> ${a.description || a.effect || ''}
                            </p>
                        `).join('')}
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    buildStrategyCard(strategy) {
        return `
            <div class="strategy-card">
                <div class="strategy-header">
                    <span class="strategy-icon">${strategy.icon}</span>
                    <h4 class="strategy-name">${strategy.name}</h4>
                </div>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">${strategy.description}</p>
                ${strategy.tactics ? `
                    <ul style="margin-left: 1.25rem; font-size: 0.875rem; color: var(--text-secondary);">
                        ${strategy.tactics.slice(0, 3).map(t => `<li style="margin-bottom: 0.5rem;">${t}</li>`).join('')}
                    </ul>
                ` : ''}
                <div class="strategy-meta">
                    <span>⚔️ ${strategy.difficulty}</span>
                    <span>✨ ${strategy.effectiveness}</span>
                    <span>⏱️ ${strategy.timeframe}</span>
                </div>
            </div>
        `;
    }
    
    filterMonsters() {
        let filtered = BESTIARY_DATA.monsters;
        
        if (this.currentFilters.search) {
            filtered = filtered.filter(m => 
                m.name.toLowerCase().includes(this.currentFilters.search) ||
                m.summary.toLowerCase().includes(this.currentFilters.search) ||
                m.tagline.toLowerCase().includes(this.currentFilters.search)
            );
        }
        
        if (this.currentFilters.affinity) {
            filtered = filtered.filter(m => m.affinity === this.currentFilters.affinity);
        }
        
        if (this.currentFilters.difficulty) {
            filtered = filtered.filter(m => m.difficulty === this.currentFilters.difficulty);
        }
        
        this.renderMonsters(filtered);
    }
    
    resetFilters() {
        this.currentFilters = {
            search: '',
            affinity: '',
            difficulty: ''
        };
        
        document.getElementById('search-input').value = '';
        document.getElementById('affinity-filter').value = '';
        document.getElementById('difficulty-filter').value = '';
        
        this.renderMonsters();
    }
    
    renderTaxonomy() {
        const container = document.getElementById('taxonomy-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        const categorized = {};
        BESTIARY_DATA.monsters.forEach(monster => {
            if (!categorized[monster.category]) {
                categorized[monster.category] = [];
            }
            categorized[monster.category].push(monster);
        });
        
        Object.entries(BESTIARY_DATA.categories).forEach(([catName, catData]) => {
            const monsters = categorized[catName] || [];
            
            const card = document.createElement('div');
            card.className = 'category-card';
            
            card.innerHTML = `
                <div class="category-header">
                    <span class="category-icon">${catData.icon}</span>
                    <div>
                        <h3 class="category-title">${catName}</h3>
                    </div>
                </div>
                <p class="category-desc">${catData.description}</p>
                <div class="category-monsters">
                    ${monsters.map(m => `
                        <div class="mini-monster-card" onclick="bestiaryApp.showMonsterDetail(BESTIARY_DATA.monsters.find(mon => mon.id === '${m.id}'))">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <strong class="mini-monster-name">${m.name}</strong>
                                <span class="badge badge-cr" style="font-size: 0.625rem;">CR ${m.cr}</span>
                            </div>
                            <p class="mini-monster-tagline">${m.tagline}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            
            container.appendChild(card);
        });
    }
    
    renderQuests() {
        const container = document.getElementById('quests-content');
        if (!container) return;
        
        const quests = [
            {
                title: "Cutting Through Red Tape",
                difficulty: "Hard",
                monsters: ["red-tape", "skeptic-specter"],
                description: "Navigate the Administrative Labyrinth to implement your game-based learning program. Defeat the Red Tape construct and convince the Skeptic Specter.",
                objectives: ["Gather evidence from 3+ research sources", "Secure buy-in from 2 administrators", "Present proposal without being Restrained", "Gain final approval"],
                reward: "Scroll of Administrative Blessing"
            },
            {
                title: "The Hydra's Heads",
                difficulty: "Very Hard",
                monsters: ["assessment-hydra"],
                description: "Rescue lost instructional time from the Assessment Hydra in the Cavern of Incoherence.",
                objectives: ["Map all current assessments", "Identify redundant tests", "Present streamlining proposal", "Implement reduced schedule"],
                reward: "Time Restored, Balanced Assessment Badge"
            },
            {
                title: "Sphinx's Riddles",
                difficulty: "Moderate",
                monsters: ["data-sphinx"],
                description: "Enter the Data Vault and answer the Sphinx's riddles to unlock insights about your program's impact.",
                objectives: ["Collect complete dataset", "Answer 3 interpretation riddles", "Identify actual vs perceived outcomes", "Create actionable summary"],
                reward: "Insight Amulet, Clarity of Understanding"
            },
            {
                title: "Breaking the Hollow Grind",
                difficulty: "Moderate",
                monsters: ["hollow-grind", "apathy-wraith"],
                description: "Your gamified classroom is infected with the Hollow Grind. Infuse meaning back into your design.",
                objectives: ["Identify meaningless systems", "Add narrative context", "Incorporate student choice", "Banish both monsters"],
                reward: "Narrative Framework, Engagement Charm"
            }
        ];
        
        container.innerHTML = quests.map(quest => `
            <div class="quest-card">
                <h3 class="quest-title">${quest.title}</h3>
                <span class="quest-difficulty">${quest.difficulty}</span>
                <p class="quest-desc">${quest.description}</p>
                <div class="quest-objectives">
                    <strong style="display: block; margin-bottom: 0.75rem;">Objectives:</strong>
                    <ul>
                        ${quest.objectives.map(obj => `<li>${obj}</li>`).join('')}
                    </ul>
                </div>
                <div style="margin-top: 1rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 12px;">
                    <strong>Reward:</strong> ${quest.reward}
                </div>
            </div>
        `).join('');
    }
    
    // Utility methods
    getMonsterEmoji(category) {
        const emojis = {
            'Administrative Adversaries': '🏛️',
            'Design Dilemmas': '🎨',
            'Engagement Eaters': '💀',
            'Technical Terrors': '⚙️',
            'Evaluation Enigmas': '📊'
        };
        return emojis[category] || '👹';
    }
    
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength).trim() + '...';
    }
}

// Modal functions
function closeMonsterModal() {
    const modal = document.getElementById('monster-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showView(viewName) {
    if (window.bestiaryApp) {
        window.bestiaryApp.switchView(viewName);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.bestiaryApp = new BestiaryApp();
});

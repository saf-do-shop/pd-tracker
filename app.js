// ==========================================
// PD TRACKER - Professional Development for Support Teams
// Built for Shopify T2 Support, SSAs, TMS, and ExODs
// ==========================================

class DevCompass {
    constructor() {
        this.currentUser = this.loadUserProfile();
        this.goals = this.loadGoals();
        this.coachyGoals = this.loadCoachyGoals();
        this.playbook = this.loadPlaybook();
        this.reflections = this.loadReflections();
        this.skills = this.loadSkills();
        this.learningLog = this.loadLearningLog();
        this.progressHistory = this.loadProgressHistory();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDashboard();
        this.loadCareerPaths();
        this.loadJobOpportunities();
        this.initializeDefaultSkills();
        this.recordDailyProgress();
    }

    // ==========================================
    // UTILITY: INPUT SANITIZATION
    // ==========================================

    sanitize(str) {
        if (str === null || str === undefined) return '';
        const div = document.createElement('div');
        div.textContent = String(str);
        return div.innerHTML;
    }

    sanitizeHTML(html) {
        const allowedTags = ['b', 'i', 'em', 'strong', 'br'];
        let sanitized = this.sanitize(html);
        allowedTags.forEach(tag => {
            const openRegex = new RegExp(`&lt;${tag}&gt;`, 'gi');
            const closeRegex = new RegExp(`&lt;/${tag}&gt;`, 'gi');
            sanitized = sanitized.replace(openRegex, `<${tag}>`);
            sanitized = sanitized.replace(closeRegex, `</${tag}>`);
        });
        return sanitized;
    }

    // ==========================================
    // CUSTOM MODAL SYSTEM
    // ==========================================

    showNotification(message, type = 'success', duration = 3000) {
        const existing = document.querySelector('.notification-toast');
        if (existing) existing.remove();

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const toast = document.createElement('div');
        toast.className = `notification-toast notification-${type}`;
        toast.innerHTML = `
            <span class="notification-icon">${icons[type]}</span>
            <span class="notification-message">${this.sanitize(message)}</span>
            <button class="notification-close" onclick="this.parentElement.remove()">×</button>
        `;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);
        if (duration > 0) {
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, duration);
        }
    }

    showConfirm(title, message, onConfirm, onCancel = null) {
        const modal = document.getElementById('confirmModal');
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmMessage').textContent = message;
        
        const confirmBtn = document.getElementById('confirmYesBtn');
        const cancelBtn = document.getElementById('confirmNoBtn');
        
        const newConfirmBtn = confirmBtn.cloneNode(true);
        const newCancelBtn = cancelBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
        
        newConfirmBtn.addEventListener('click', () => {
            this.closeConfirmModal();
            if (onConfirm) onConfirm();
        });
        
        newCancelBtn.addEventListener('click', () => {
            this.closeConfirmModal();
            if (onCancel) onCancel();
        });
        
        modal.classList.add('active');
    }

    closeConfirmModal() {
        document.getElementById('confirmModal').classList.remove('active');
    }

    showPrompt(title, message, defaultValue, onSubmit) {
        const modal = document.getElementById('promptModal');
        document.getElementById('promptTitle').textContent = title;
        document.getElementById('promptMessage').textContent = message;
        const input = document.getElementById('promptInput');
        input.value = defaultValue || '';
        
        const submitBtn = document.getElementById('promptSubmitBtn');
        const cancelBtn = document.getElementById('promptCancelBtn');
        
        const newSubmitBtn = submitBtn.cloneNode(true);
        const newCancelBtn = cancelBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
        
        newSubmitBtn.addEventListener('click', () => {
            const value = input.value;
            this.closePromptModal();
            if (onSubmit) onSubmit(value);
        });
        
        newCancelBtn.addEventListener('click', () => {
            this.closePromptModal();
        });
        
        modal.classList.add('active');
        input.focus();
    }

    closePromptModal() {
        document.getElementById('promptModal').classList.remove('active');
    }

    // ==========================================
    // STORAGE HELPERS
    // ==========================================

    loadUserProfile() {
        const profile = localStorage.getItem('devCompass_profile');
        return profile ? JSON.parse(profile) : null;
    }

    saveUserProfile(profile) {
        localStorage.setItem('devCompass_profile', JSON.stringify(profile));
        this.currentUser = profile;
    }

    loadGoals() {
        const goals = localStorage.getItem('devCompass_goals');
        return goals ? JSON.parse(goals) : [];
    }

    saveGoals() {
        localStorage.setItem('devCompass_goals', JSON.stringify(this.goals));
    }

    loadReflections() {
        const reflections = localStorage.getItem('devCompass_reflections');
        return reflections ? JSON.parse(reflections) : [];
    }

    saveReflections() {
        localStorage.setItem('devCompass_reflections', JSON.stringify(this.reflections));
    }

    loadSkills() {
        const skills = localStorage.getItem('devCompass_skills');
        return skills ? JSON.parse(skills) : [];
    }

    saveSkills() {
        localStorage.setItem('devCompass_skills', JSON.stringify(this.skills));
    }

    loadLearningLog() {
        const log = localStorage.getItem('devCompass_learningLog');
        return log ? JSON.parse(log) : [];
    }

    saveLearningLog() {
        localStorage.setItem('devCompass_learningLog', JSON.stringify(this.learningLog));
    }

    loadProgressHistory() {
        const history = localStorage.getItem('devCompass_progressHistory');
        return history ? JSON.parse(history) : [];
    }

    saveProgressHistory() {
        localStorage.setItem('devCompass_progressHistory', JSON.stringify(this.progressHistory));
    }

    loadCoachyGoals() {
        const coachyGoals = localStorage.getItem('devCompass_coachyGoals');
        return coachyGoals ? JSON.parse(coachyGoals) : [];
    }

    saveCoachyGoals() {
        localStorage.setItem('devCompass_coachyGoals', JSON.stringify(this.coachyGoals));
    }

    loadPlaybook() {
        const playbook = localStorage.getItem('devCompass_playbook');
        return playbook ? JSON.parse(playbook) : [];
    }

    savePlaybook() {
        localStorage.setItem('devCompass_playbook', JSON.stringify(this.playbook));
    }

    // ==========================================
    // DATA IMPORT/EXPORT
    // ==========================================

    exportProgress() {
        const data = {
            version: '2.0',
            exportedAt: new Date().toISOString(),
            profile: this.currentUser,
            goals: this.goals,
            coachyGoals: this.coachyGoals,
            playbook: this.playbook,
            reflections: this.reflections,
            skills: this.skills,
            learningLog: this.learningLog,
            progressHistory: this.progressHistory
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dev-compass-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.showNotification('Progress exported successfully!', 'success');
    }

    importProgress() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    this.processImport(data);
                } catch (error) {
                    this.showNotification('Invalid file format. Please select a valid backup file.', 'error');
                }
            };
            reader.readAsText(file);
        };
        
        input.click();
    }

    processImport(data) {
        this.showConfirm(
            'Import Data',
            'This will merge imported data with your existing data. Duplicate items will be skipped. Continue?',
            () => {
                let imported = { goals: 0, coachyGoals: 0, reflections: 0, skills: 0, learning: 0 };

                if (data.profile && !this.currentUser) {
                    this.saveUserProfile(data.profile);
                    this.showNotification('Profile imported', 'info');
                }

                if (data.goals && Array.isArray(data.goals)) {
                    const existingIds = new Set(this.goals.map(g => g.id));
                    data.goals.forEach(goal => {
                        if (!existingIds.has(goal.id)) {
                            this.goals.push(goal);
                            imported.goals++;
                        }
                    });
                    this.saveGoals();
                }

                if (data.coachyGoals && Array.isArray(data.coachyGoals)) {
                    const existingIds = new Set(this.coachyGoals.map(g => g.id));
                    data.coachyGoals.forEach(goal => {
                        if (!existingIds.has(goal.id)) {
                            this.coachyGoals.push(goal);
                            imported.coachyGoals++;
                        }
                    });
                    this.saveCoachyGoals();
                }

                if (data.playbook && Array.isArray(data.playbook)) {
                    const existingIds = new Set(this.playbook.map(p => p.id));
                    data.playbook.forEach(entry => {
                        if (!existingIds.has(entry.id)) {
                            this.playbook.push(entry);
                        }
                    });
                    this.savePlaybook();
                }

                if (data.reflections && Array.isArray(data.reflections)) {
                    const existingIds = new Set(this.reflections.map(r => r.id));
                    data.reflections.forEach(reflection => {
                        if (!existingIds.has(reflection.id)) {
                            this.reflections.push(reflection);
                            imported.reflections++;
                        }
                    });
                    this.saveReflections();
                }

                if (data.skills && Array.isArray(data.skills)) {
                    const existingIds = new Set(this.skills.map(s => s.id));
                    data.skills.forEach(skill => {
                        if (!existingIds.has(skill.id)) {
                            this.skills.push(skill);
                            imported.skills++;
                        }
                    });
                    this.saveSkills();
                }

                if (data.learningLog && Array.isArray(data.learningLog)) {
                    const existingIds = new Set(this.learningLog.map(l => l.id));
                    data.learningLog.forEach(entry => {
                        if (!existingIds.has(entry.id)) {
                            this.learningLog.push(entry);
                            imported.learning++;
                        }
                    });
                    this.saveLearningLog();
                }

                if (data.progressHistory && Array.isArray(data.progressHistory)) {
                    const existingDates = new Set(this.progressHistory.map(p => p.date));
                    data.progressHistory.forEach(entry => {
                        if (!existingDates.has(entry.date)) {
                            this.progressHistory.push(entry);
                        }
                    });
                    this.saveProgressHistory();
                }

                this.updateDashboard();
                this.showNotification(
                    `Import complete! Added ${imported.goals} goals, ${imported.coachyGoals} Coachy goals, ${imported.reflections} reflections, ${imported.skills} skills, ${imported.learning} learning entries.`,
                    'success',
                    5000
                );
            }
        );
    }

    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    setupEventListeners() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.navigateToSection(section);
            });
        });

        const profileForm = document.getElementById('profileForm');
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleProfileSubmit();
        });

        document.getElementById('createGoalBtn')?.addEventListener('click', () => this.openGoalModal());
        document.getElementById('createGoalBtnEmpty')?.addEventListener('click', () => this.openGoalModal());

        const goalForm = document.getElementById('goalForm');
        goalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleGoalSubmit();
        });

        document.querySelectorAll('.category-filter').forEach(filter => {
            filter.addEventListener('click', (e) => {
                document.querySelectorAll('.category-filter').forEach(f => f.classList.remove('active'));
                e.target.classList.add('active');
                this.filterGoals(e.target.getAttribute('data-category'));
            });
        });

        document.getElementById('refreshJobsBtn')?.addEventListener('click', () => {
            this.loadJobOpportunities();
        });

        document.getElementById('exportBtn')?.addEventListener('click', () => {
            this.exportProgress();
        });

        document.getElementById('importBtn')?.addEventListener('click', () => {
            this.importProgress();
        });

        document.getElementById('helpBtn')?.addEventListener('click', () => {
            this.openGuideModal();
        });

        document.getElementById('addReflectionBtn')?.addEventListener('click', () => {
            this.openReflectionModal();
        });

        const reflectionForm = document.getElementById('reflectionForm');
        reflectionForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleReflectionSubmit();
        });

        document.querySelectorAll('input[name="interests"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const checked = document.querySelectorAll('input[name="interests"]:checked');
                if (checked.length > 3) {
                    checkbox.checked = false;
                    this.showNotification('Please select only your top 3 interests', 'warning');
                }
            });
        });

        const skillAssessmentForm = document.getElementById('skillAssessmentForm');
        skillAssessmentForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSkillAssessment();
        });

        document.getElementById('addLearningBtn')?.addEventListener('click', () => {
            this.openLearningModal();
        });

        const learningForm = document.getElementById('learningForm');
        learningForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLearningSubmit();
        });

        document.getElementById('addCoachyGoalBtn')?.addEventListener('click', () => {
            this.openCoachyGoalModal();
        });

        const coachyGoalForm = document.getElementById('coachyGoalForm');
        coachyGoalForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCoachyGoalSubmit();
        });

        document.getElementById('addPlaybookEntryBtn')?.addEventListener('click', () => {
            this.openPlaybookModal();
        });

        const playbookForm = document.getElementById('playbookForm');
        playbookForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePlaybookSubmit();
        });

        document.querySelectorAll('input[name="playbookType"]').forEach(radio => {
            radio.addEventListener('change', () => {
                this.togglePlaybookFields();
            });
        });

        document.getElementById('playbookSearch')?.addEventListener('input', (e) => {
            this.filterPlaybook(e.target.value);
        });

        document.querySelectorAll('.playbook-filter').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.playbook-filter').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterPlaybookByType(e.target.dataset.filter);
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    modal.classList.remove('active');
                });
            }
        });
    }

    navigateToSection(section) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`)?.classList.add('active');

        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(section)?.classList.add('active');

        if (section === 'goals') {
            this.renderGoals();
        } else if (section === 'coachy') {
            this.renderCoachyGoals();
        } else if (section === 'playbook') {
            this.renderPlaybook();
        } else if (section === 'progress') {
            this.renderProgress();
        } else if (section === 'explore') {
            this.renderExplorePaths();
        } else if (section === 'skills') {
            this.renderSkills();
        } else if (section === 'learning') {
            this.renderLearningLog();
        }
    }

    // ==========================================
    // PROFILE MANAGEMENT
    // ==========================================

    handleProfileSubmit() {
        const profile = {
            name: document.getElementById('agentName').value.trim(),
            role: document.getElementById('currentRole').value,
            timeAtShopify: document.getElementById('timeAtShopify').value,
            expertise: Array.from(document.querySelectorAll('input[name="expertise"]:checked')).map(el => el.value),
            interests: Array.from(document.querySelectorAll('input[name="interests"]:checked')).map(el => el.value),
            aspirations: document.getElementById('careerAspirations').value.trim(),
            challenges: document.getElementById('challenges').value.trim(),
            createdAt: new Date().toISOString()
        };

        this.saveUserProfile(profile);
        this.generatePersonalizedPaths(profile);
        this.updateDashboard();

        this.showNotification('Profile saved! Check out your personalized career paths below.', 'success');
    }

    generatePersonalizedPaths(profile) {
        const paths = [];
        const { expertise, interests, role, timeAtShopify } = profile;

        if (interests.includes('technical-learning') || interests.includes('problem-solving')) {
            paths.push({
                title: 'Technical Leadership Track',
                emoji: '🔧',
                description: 'Deepen your technical expertise and become a go-to expert for complex escalations.',
                recommendations: [
                    'Master Shopify Payments architecture and troubleshooting',
                    'Learn to interpret API logs and webhook responses',
                    'Shadow the TMS (Technical Merchant Support) team',
                    'Complete advanced technical training modules',
                    'Contribute to internal knowledge base documentation'
                ],
                roles: ['Senior Support Advisor', 'Technical Support Specialist', 'TMS Analyst'],
                timeline: '6-12 months'
            });
        }

        if (interests.includes('mentoring') || interests.includes('leadership')) {
            paths.push({
                title: 'People Leadership Track',
                emoji: '👥',
                description: 'Guide and develop other team members while building management skills.',
                recommendations: [
                    'Become a buddy/mentor for new hires',
                    'Lead team huddles or training sessions',
                    'Complete Shopify\'s leadership development programs',
                    'Participate in interview panels',
                    'Shadow current support leads and managers'
                ],
                roles: ['Senior Support Advisor', 'Support Lead', 'Support Manager'],
                timeline: '12-18 months'
            });
        }

        if (interests.includes('process-improvement') || interests.includes('data-analysis')) {
            paths.push({
                title: 'Operations & Process Excellence Track',
                emoji: '📊',
                description: 'Drive efficiency and improve how our team works through data and optimization.',
                recommendations: [
                    'Identify and document process improvement opportunities',
                    'Learn to use Looker Studio for data analysis',
                    'Partner with Workforce Management on scheduling optimization',
                    'Lead a project to improve a specific workflow',
                    'Develop training materials based on common pain points'
                ],
                roles: ['Support Operations Specialist', 'Workforce Management Analyst', 'Quality Assurance Lead'],
                timeline: '8-14 months'
            });
        }

        if (expertise.length > 2) {
            const expertiseList = expertise.map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(', ');
            paths.push({
                title: 'Subject Matter Expert Track',
                emoji: '⭐',
                description: `Leverage your expertise in ${expertiseList} to become a specialized resource.`,
                recommendations: [
                    `Achieve 95%+ first-contact resolution for ${expertise[0]} issues`,
                    'Create comprehensive troubleshooting guides',
                    'Become the escalation point for your specialty areas',
                    'Present at team knowledge-sharing sessions',
                    'Collaborate with product teams on merchant feedback'
                ],
                roles: ['Payments Specialist', 'Plus Support Specialist', 'POS Specialist'],
                timeline: '6-10 months'
            });
        }

        if (interests.includes('product') || interests.includes('communication')) {
            paths.push({
                title: 'Cross-Functional Collaboration Track',
                emoji: '🌐',
                description: 'Bridge support and other departments to influence product and process.',
                recommendations: [
                    'Participate in merchant research interviews',
                    'Join cross-functional working groups',
                    'Submit product feedback and feature requests',
                    'Shadow product managers or engineers',
                    'Contribute to beta testing programs'
                ],
                roles: ['Support Experience Designer', 'Product Support Specialist', 'Merchant Success Partner'],
                timeline: '10-16 months'
            });
        }

        if (role !== 'ssa' && (timeAtShopify === '1-2' || timeAtShopify === '2-3' || timeAtShopify === '3+')) {
            paths.push({
                title: 'SSA (Senior Support Advisor) Track',
                emoji: '🚀',
                description: 'Support frontline agents with complex escalations and provide real-time guidance.',
                recommendations: [
                    'Excel at handling complex, multi-issue tickets',
                    'Demonstrate strong troubleshooting methodology',
                    'Build expertise in high-complexity areas (Payments, Plus, API)',
                    'Practice coaching and explaining concepts clearly',
                    'Shadow current SSAs during Live Assist shifts'
                ],
                roles: ['SSA (Senior Support Advisor)', 'Live Assist Specialist'],
                timeline: '6-12 months'
            });
        }

        this.displayGeneratedPaths(paths);
    }

    displayGeneratedPaths(paths) {
        const container = document.getElementById('generatedPathsContainer');
        const list = document.getElementById('generatedPathsList');
        
        container.style.display = 'block';
        list.innerHTML = '';

        paths.forEach(path => {
            const pathCard = document.createElement('div');
            pathCard.className = 'path-card';
            pathCard.innerHTML = `
                <h4>${this.sanitize(path.emoji)} ${this.sanitize(path.title)}</h4>
                <p>${this.sanitize(path.description)}</p>
                <div style="margin: 16px 0;">
                    <strong>Key Recommendations:</strong>
                    <ul style="margin-top: 8px; padding-left: 20px;">
                        ${path.recommendations.map(rec => `<li style="margin-bottom: 6px; color: var(--text-secondary);">${this.sanitize(rec)}</li>`).join('')}
                    </ul>
                </div>
                <div style="margin-top: 16px;">
                    <strong>Potential Roles:</strong>
                    <div class="path-tags" style="margin-top: 8px;">
                        ${path.roles.map(role => `<span class="path-tag">${this.sanitize(role)}</span>`).join('')}
                    </div>
                </div>
                <div style="margin-top: 12px; color: var(--text-secondary); font-size: 13px;">
                    ⏱️ Typical Timeline: ${this.sanitize(path.timeline)}
                </div>
                <button class="btn btn-primary" style="margin-top: 16px;" onclick="app.createGoalFromPath('${this.sanitize(path.title)}')">
                    Create Goal from This Path
                </button>
            `;
            list.appendChild(pathCard);
        });

        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    createGoalFromPath(pathTitle) {
        this.openGoalModal();
        document.getElementById('goalTitle').value = pathTitle;
    }

    // ==========================================
    // GOALS WITH MILESTONES
    // ==========================================

    openGoalModal(goalId = null) {
        const modal = document.getElementById('goalModal');
        const title = document.getElementById('goalModalTitle');
        const form = document.getElementById('goalForm');
        
        if (goalId) {
            const goal = this.goals.find(g => g.id === goalId);
            if (goal) {
                title.textContent = 'Edit Goal';
                document.getElementById('goalTitle').value = goal.title;
                document.getElementById('goalCategory').value = goal.category;
                document.getElementById('goalDescription').value = goal.description || '';
                document.getElementById('goalTargetDate').value = goal.targetDate || '';
                form.dataset.editId = goalId;
            }
        } else {
            title.textContent = 'Create New Goal';
            form.reset();
            delete form.dataset.editId;
        }
        
        modal.classList.add('active');
    }

    closeGoalModal() {
        document.getElementById('goalModal').classList.remove('active');
        document.getElementById('goalForm').reset();
        delete document.getElementById('goalForm').dataset.editId;
    }

    handleGoalSubmit() {
        const form = document.getElementById('goalForm');
        const editId = form.dataset.editId;
        
        const goalData = {
            title: document.getElementById('goalTitle').value.trim(),
            category: document.getElementById('goalCategory').value,
            description: document.getElementById('goalDescription').value.trim(),
            targetDate: document.getElementById('goalTargetDate').value
        };

        if (editId) {
            const goal = this.goals.find(g => g.id === editId);
            if (goal) {
                Object.assign(goal, goalData);
                goal.updatedAt = new Date().toISOString();
                this.showNotification('Goal updated successfully!', 'success');
            }
        } else {
            const goal = {
                id: Date.now().toString(),
                ...goalData,
                createdAt: new Date().toISOString(),
                status: 'active',
                progress: 0,
                milestones: []
            };
            this.goals.push(goal);
            this.showNotification('Goal created successfully!', 'success');
        }

        this.saveGoals();
        this.closeGoalModal();
        this.updateDashboard();
        this.renderGoals();
    }

    openMilestoneModal(goalId) {
        const modal = document.getElementById('milestoneModal');
        const goal = this.goals.find(g => g.id === goalId);
        
        if (!goal) return;
        
        document.getElementById('milestoneGoalTitle').textContent = goal.title;
        document.getElementById('milestoneForm').dataset.goalId = goalId;
        document.getElementById('milestoneTitle').value = '';
        
        this.renderMilestonesList(goal);
        modal.classList.add('active');
    }

    closeMilestoneModal() {
        document.getElementById('milestoneModal').classList.remove('active');
    }

    renderMilestonesList(goal) {
        const container = document.getElementById('currentMilestones');
        
        if (!goal.milestones || goal.milestones.length === 0) {
            container.innerHTML = '<p class="empty-milestone-text">No milestones yet. Add checkpoints to track your progress!</p>';
            return;
        }

        container.innerHTML = goal.milestones.map((milestone, index) => `
            <div class="milestone-item ${milestone.completed ? 'completed' : ''}">
                <label class="milestone-checkbox">
                    <input type="checkbox" ${milestone.completed ? 'checked' : ''} 
                           onchange="app.toggleMilestone('${goal.id}', ${index})">
                    <span class="milestone-text">${this.sanitize(milestone.title)}</span>
                </label>
                <button class="milestone-delete" onclick="app.deleteMilestone('${goal.id}', ${index})">×</button>
            </div>
        `).join('');
    }

    addMilestone(goalId) {
        const input = document.getElementById('milestoneTitle');
        const title = input.value.trim();
        
        if (!title) {
            this.showNotification('Please enter a milestone title', 'warning');
            return;
        }

        const goal = this.goals.find(g => g.id === goalId);
        if (!goal) return;

        if (!goal.milestones) goal.milestones = [];
        
        goal.milestones.push({
            id: Date.now().toString(),
            title: title,
            completed: false,
            createdAt: new Date().toISOString()
        });

        this.saveGoals();
        this.updateGoalProgress(goalId);
        this.renderMilestonesList(goal);
        input.value = '';
        
        this.showNotification('Milestone added!', 'success');
    }

    toggleMilestone(goalId, milestoneIndex) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal || !goal.milestones[milestoneIndex]) return;

        goal.milestones[milestoneIndex].completed = !goal.milestones[milestoneIndex].completed;
        if (goal.milestones[milestoneIndex].completed) {
            goal.milestones[milestoneIndex].completedAt = new Date().toISOString();
        } else {
            delete goal.milestones[milestoneIndex].completedAt;
        }

        this.saveGoals();
        this.updateGoalProgress(goalId);
        this.renderMilestonesList(goal);
        this.renderGoals();
        this.updateDashboard();
    }

    deleteMilestone(goalId, milestoneIndex) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal) return;

        this.showConfirm(
            'Delete Milestone',
            'Are you sure you want to delete this milestone?',
            () => {
                goal.milestones.splice(milestoneIndex, 1);
                this.saveGoals();
                this.updateGoalProgress(goalId);
                this.renderMilestonesList(goal);
                this.renderGoals();
                this.showNotification('Milestone deleted', 'info');
            }
        );
    }

    updateGoalProgress(goalId) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal || !goal.milestones || goal.milestones.length === 0) return;

        const completed = goal.milestones.filter(m => m.completed).length;
        goal.progress = Math.round((completed / goal.milestones.length) * 100);
        
        if (goal.progress === 100 && goal.status !== 'completed') {
            goal.status = 'completed';
            goal.completedAt = new Date().toISOString();
            this.showNotification('🎉 Congratulations! Goal completed!', 'success', 5000);
        } else if (goal.progress < 100 && goal.status === 'completed') {
            goal.status = 'active';
            delete goal.completedAt;
        }

        this.saveGoals();
        this.updateDashboard();
    }

    renderGoals() {
        const container = document.getElementById('goalsContainer');
        
        if (this.goals.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🎯</div>
                    <h3>No goals yet</h3>
                    <p>Create your first development goal to start tracking your progress!</p>
                    <button class="btn btn-primary" onclick="app.openGoalModal()">Create Your First Goal</button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        this.goals.forEach(goal => {
            const completedMilestones = goal.milestones?.filter(m => m.completed).length || 0;
            const totalMilestones = goal.milestones?.length || 0;
            
            const goalCard = document.createElement('div');
            goalCard.className = `card goal-item ${goal.status === 'completed' ? 'goal-completed' : ''}`;
            goalCard.innerHTML = `
                <div class="goal-item-content">
                    <div class="goal-header">
                        <h4>${this.sanitize(goal.title)}</h4>
                        ${goal.status === 'completed' ? '<span class="goal-badge completed">✓ Completed</span>' : ''}
                    </div>
                    <p>${this.sanitize(goal.description) || 'No description'}</p>
                    <div class="path-tags" style="margin-top: 8px;">
                        <span class="path-tag">${this.sanitize(this.getCategoryLabel(goal.category))}</span>
                        ${goal.targetDate ? `<span class="path-tag">📅 ${new Date(goal.targetDate).toLocaleDateString()}</span>` : ''}
                        ${totalMilestones > 0 ? `<span class="path-tag milestone-tag">📋 ${completedMilestones}/${totalMilestones} milestones</span>` : ''}
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${goal.progress}%"></div>
                    </div>
                    <span class="progress-text">${goal.progress}% complete</span>
                </div>
                <div class="goal-item-actions">
                    <button class="btn btn-primary btn-sm" onclick="app.openStrategiesModal('${goal.id}')">
                        💡 Strategies
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openMilestoneModal('${goal.id}')">
                        📋 Milestones
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openGoalModal('${goal.id}')">
                        ✏️ Edit
                    </button>
                    <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deleteGoal('${goal.id}')">
                        🗑️ Delete
                    </button>
                </div>
            `;
            container.appendChild(goalCard);
        });
    }

    getCategoryLabel(category) {
        const labels = {
            'technical': 'Technical Skills',
            'soft-skills': 'Soft Skills',
            'product': 'Product Knowledge',
            'performance': 'Performance',
            'leadership': 'Leadership',
            'cross-functional': 'Cross-Functional'
        };
        return labels[category] || category;
    }

    deleteGoal(goalId) {
        this.showConfirm(
            'Delete Goal',
            'Are you sure you want to delete this goal? This action cannot be undone.',
            () => {
                this.goals = this.goals.filter(g => g.id !== goalId);
                this.saveGoals();
                this.renderGoals();
                this.updateDashboard();
                this.showNotification('Goal deleted', 'info');
            }
        );
    }

    filterGoals(category) {
        const container = document.getElementById('goalsContainer');
        const goals = category === 'all' ? this.goals : this.goals.filter(g => g.category === category);
        
        if (goals.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔍</div>
                    <h3>No goals in this category</h3>
                    <p>Create a new goal or select a different category.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        goals.forEach(goal => {
            const completedMilestones = goal.milestones?.filter(m => m.completed).length || 0;
            const totalMilestones = goal.milestones?.length || 0;
            
            const goalCard = document.createElement('div');
            goalCard.className = `card goal-item ${goal.status === 'completed' ? 'goal-completed' : ''}`;
            goalCard.innerHTML = `
                <div class="goal-item-content">
                    <div class="goal-header">
                        <h4>${this.sanitize(goal.title)}</h4>
                        ${goal.status === 'completed' ? '<span class="goal-badge completed">✓ Completed</span>' : ''}
                    </div>
                    <p>${this.sanitize(goal.description) || 'No description'}</p>
                    <div class="path-tags" style="margin-top: 8px;">
                        <span class="path-tag">${this.sanitize(this.getCategoryLabel(goal.category))}</span>
                        ${goal.targetDate ? `<span class="path-tag">📅 ${new Date(goal.targetDate).toLocaleDateString()}</span>` : ''}
                        ${totalMilestones > 0 ? `<span class="path-tag milestone-tag">📋 ${completedMilestones}/${totalMilestones} milestones</span>` : ''}
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${goal.progress}%"></div>
                    </div>
                    <span class="progress-text">${goal.progress}% complete</span>
                </div>
                <div class="goal-item-actions">
                    <button class="btn btn-primary btn-sm" onclick="app.openStrategiesModal('${goal.id}')">
                        💡 Strategies
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openMilestoneModal('${goal.id}')">
                        📋 Milestones
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openGoalModal('${goal.id}')">
                        ✏️ Edit
                    </button>
                    <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deleteGoal('${goal.id}')">
                        🗑️ Delete
                    </button>
                </div>
            `;
            container.appendChild(goalCard);
        });
    }

    showGoalSuggestions() {
        const modal = document.getElementById('helpModal');
        const container = document.getElementById('goalSuggestions');
        
        const suggestions = this.getGoalSuggestions();
        container.innerHTML = '';

        suggestions.forEach(suggestion => {
            const card = document.createElement('div');
            card.className = 'path-card suggestion-card';
            card.innerHTML = `
                <h4>${this.sanitize(suggestion.title)}</h4>
                <p>${this.sanitize(suggestion.description)}</p>
                <span class="path-tag">${this.sanitize(suggestion.category)}</span>
            `;
            card.onclick = () => {
                document.getElementById('goalTitle').value = suggestion.title;
                document.getElementById('goalCategory').value = suggestion.categoryValue;
                document.getElementById('goalDescription').value = suggestion.description;
                this.closeHelpModal();
            };
            container.appendChild(card);
        });

        modal.classList.add('active');
    }

    closeHelpModal() {
        document.getElementById('helpModal').classList.remove('active');
    }

    openGuideModal() {
        document.getElementById('guideModal').classList.add('active');
    }

    closeGuideModal() {
        document.getElementById('guideModal').classList.remove('active');
    }

    // ==========================================
    // COACHY GOALS MANAGEMENT
    // ==========================================

    openCoachyGoalModal(goalId = null) {
        const modal = document.getElementById('coachyGoalModal');
        const title = document.getElementById('coachyGoalModalTitle');
        const form = document.getElementById('coachyGoalForm');

        if (goalId) {
            const goal = this.coachyGoals.find(g => g.id === goalId);
            if (goal) {
                title.textContent = 'Edit Coachy Goal';
                document.getElementById('coachyGoalType').value = goal.type;
                this.updateCoachyGoalFields();
                if (goal.type === 'custom') {
                    document.getElementById('coachyCustomTitle').value = goal.customTitle || '';
                }
                document.getElementById('coachyCurrentValue').value = goal.currentValue;
                document.getElementById('coachyTargetValue').value = goal.targetValue;
                document.getElementById('coachyTargetDate').value = goal.targetDate;
                document.getElementById('coachyManagerNotes').value = goal.managerNotes || '';
                document.getElementById('coachyPriority').value = goal.priority || 'medium';
                form.dataset.editId = goalId;
            }
        } else {
            title.textContent = 'Add Coachy Goal';
            form.reset();
            document.getElementById('coachyCustomTitleGroup').style.display = 'none';
            delete form.dataset.editId;
        }

        modal.classList.add('active');
    }

    closeCoachyGoalModal() {
        document.getElementById('coachyGoalModal').classList.remove('active');
        document.getElementById('coachyGoalForm').reset();
        document.getElementById('coachyCustomTitleGroup').style.display = 'none';
        delete document.getElementById('coachyGoalForm').dataset.editId;
    }

    updateCoachyGoalFields() {
        const type = document.getElementById('coachyGoalType').value;
        const customTitleGroup = document.getElementById('coachyCustomTitleGroup');
        
        if (type === 'custom') {
            customTitleGroup.style.display = 'block';
            document.getElementById('coachyCustomTitle').required = true;
        } else {
            customTitleGroup.style.display = 'none';
            document.getElementById('coachyCustomTitle').required = false;
        }
    }

    getCoachyGoalTitle(type, customTitle = '') {
        const titles = {
            'csat': 'CSAT Score',
            'aht': 'Average Handle Time (AHT)',
            'quality': 'Quality Score',
            'productivity': 'Productivity / Tickets per Hour',
            'fcr': 'First Contact Resolution (FCR)',
            'attendance': 'Attendance / Schedule Adherence',
            'escalation-rate': 'Escalation Rate',
            'response-time': 'Response Time',
            'custom': customTitle
        };
        return titles[type] || type;
    }

    handleCoachyGoalSubmit() {
        const form = document.getElementById('coachyGoalForm');
        const editId = form.dataset.editId;
        const type = document.getElementById('coachyGoalType').value;

        const goalData = {
            type: type,
            customTitle: type === 'custom' ? document.getElementById('coachyCustomTitle').value.trim() : '',
            title: this.getCoachyGoalTitle(type, document.getElementById('coachyCustomTitle').value.trim()),
            currentValue: document.getElementById('coachyCurrentValue').value.trim(),
            targetValue: document.getElementById('coachyTargetValue').value.trim(),
            targetDate: document.getElementById('coachyTargetDate').value,
            managerNotes: document.getElementById('coachyManagerNotes').value.trim(),
            priority: document.getElementById('coachyPriority').value
        };

        if (editId) {
            const goal = this.coachyGoals.find(g => g.id === editId);
            if (goal) {
                Object.assign(goal, goalData);
                goal.updatedAt = new Date().toISOString();
                this.showNotification('Coachy goal updated!', 'success');
            }
        } else {
            const goal = {
                id: Date.now().toString(),
                ...goalData,
                createdAt: new Date().toISOString(),
                status: 'active',
                progressUpdates: []
            };
            this.coachyGoals.push(goal);
            this.showNotification('Coachy goal added!', 'success');
        }

        this.saveCoachyGoals();
        this.closeCoachyGoalModal();
        this.renderCoachyGoals();
        this.updateDashboard();
    }

    updateCoachyProgress(goalId) {
        const goal = this.coachyGoals.find(g => g.id === goalId);
        if (!goal) return;

        this.showPrompt(
            'Update Progress',
            `Current value for "${goal.title}":`,
            goal.currentValue,
            (newValue) => {
                if (newValue && newValue.trim()) {
                    const previousValue = goal.currentValue;
                    goal.currentValue = newValue.trim();
                    goal.progressUpdates = goal.progressUpdates || [];
                    goal.progressUpdates.push({
                        date: new Date().toISOString(),
                        previousValue: previousValue,
                        newValue: newValue.trim()
                    });

                    if (this.isCoachyGoalAchieved(goal)) {
                        goal.status = 'achieved';
                        goal.achievedAt = new Date().toISOString();
                        this.showNotification('Congratulations! You achieved your goal!', 'success', 5000);
                    }

                    this.saveCoachyGoals();
                    this.renderCoachyGoals();
                    this.showNotification('Progress updated!', 'success');
                }
            }
        );
    }

    isCoachyGoalAchieved(goal) {
        const current = parseFloat(goal.currentValue);
        const target = parseFloat(goal.targetValue);
        
        if (isNaN(current) || isNaN(target)) return false;

        const lowerMetrics = ['aht', 'escalation-rate', 'response-time'];
        if (lowerMetrics.includes(goal.type)) {
            return current <= target;
        }
        return current >= target;
    }

    getCoachyGoalProgress(goal) {
        const current = parseFloat(goal.currentValue);
        const target = parseFloat(goal.targetValue);
        
        if (isNaN(current) || isNaN(target)) return 0;

        const lowerMetrics = ['aht', 'escalation-rate', 'response-time'];
        
        if (lowerMetrics.includes(goal.type)) {
            const start = current > target ? current * 1.5 : current;
            const progress = ((start - current) / (start - target)) * 100;
            return Math.min(100, Math.max(0, progress));
        } else {
            const progress = (current / target) * 100;
            return Math.min(100, Math.max(0, progress));
        }
    }

    getCoachyGoalStatus(goal) {
        if (goal.status === 'achieved') return 'achieved';
        
        const progress = this.getCoachyGoalProgress(goal);
        const targetDate = new Date(goal.targetDate);
        const now = new Date();
        const daysRemaining = Math.ceil((targetDate - now) / (1000 * 60 * 60 * 24));
        
        if (progress >= 100) return 'achieved';
        if (daysRemaining < 0) return 'overdue';
        if (progress >= 75 || (daysRemaining > 7 && progress >= 50)) return 'on-track';
        if (daysRemaining <= 7 && progress < 50) return 'at-risk';
        return 'in-progress';
    }

    deleteCoachyGoal(goalId) {
        this.showConfirm(
            'Delete Coachy Goal',
            'Are you sure you want to delete this goal? This action cannot be undone.',
            () => {
                this.coachyGoals = this.coachyGoals.filter(g => g.id !== goalId);
                this.saveCoachyGoals();
                this.renderCoachyGoals();
                this.showNotification('Coachy goal deleted', 'info');
            }
        );
    }

    renderCoachyGoals() {
        const container = document.getElementById('coachyGoalsContainer');
        this.updateCoachyStats();

        if (this.coachyGoals.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📋</div>
                    <h3>No Coachy goals yet</h3>
                    <p>Add goals from your manager's Coachy report to track your progress and get personalized tips!</p>
                    <button class="btn btn-primary" onclick="app.openCoachyGoalModal()">Add Your First Coachy Goal</button>
                </div>
            `;
            return;
        }

        const activeGoals = this.coachyGoals.filter(g => g.status !== 'achieved');
        const achievedGoals = this.coachyGoals.filter(g => g.status === 'achieved');

        let html = '';

        if (activeGoals.length > 0) {
            html += '<div class="coachy-goals-grid">';
            activeGoals.forEach(goal => {
                html += this.renderCoachyGoalCard(goal);
            });
            html += '</div>';
        }

        if (achievedGoals.length > 0) {
            html += `
                <div class="coachy-achieved-section">
                    <h3>Achieved Goals</h3>
                    <div class="coachy-goals-grid">
                        ${achievedGoals.map(goal => this.renderCoachyGoalCard(goal)).join('')}
                    </div>
                </div>
            `;
        }

        container.innerHTML = html;
    }

    renderCoachyGoalCard(goal) {
        const progress = this.getCoachyGoalProgress(goal);
        const status = this.getCoachyGoalStatus(goal);
        const daysRemaining = Math.ceil((new Date(goal.targetDate) - new Date()) / (1000 * 60 * 60 * 24));

        const statusLabels = {
            'achieved': { label: 'Achieved', class: 'achieved' },
            'on-track': { label: 'On Track', class: 'on-track' },
            'in-progress': { label: 'In Progress', class: 'in-progress' },
            'at-risk': { label: 'At Risk', class: 'at-risk' },
            'overdue': { label: 'Overdue', class: 'overdue' }
        };

        const priorityIcons = {
            'high': '🔴',
            'medium': '🟡',
            'low': '🟢'
        };

        const statusInfo = statusLabels[status] || statusLabels['in-progress'];

        return `
            <div class="coachy-goal-card ${status === 'achieved' ? 'coachy-achieved' : ''}">
                <div class="coachy-goal-header">
                    <div class="coachy-goal-title-row">
                        <span class="coachy-priority-icon">${priorityIcons[goal.priority] || '🟡'}</span>
                        <h4>${this.sanitize(goal.title)}</h4>
                    </div>
                    <span class="coachy-status-badge ${statusInfo.class}">${statusInfo.label}</span>
                </div>
                
                <div class="coachy-goal-metrics">
                    <div class="coachy-metric">
                        <span class="coachy-metric-label">Current</span>
                        <span class="coachy-metric-value">${this.sanitize(goal.currentValue)}</span>
                    </div>
                    <div class="coachy-metric-arrow">→</div>
                    <div class="coachy-metric">
                        <span class="coachy-metric-label">Target</span>
                        <span class="coachy-metric-value target">${this.sanitize(goal.targetValue)}</span>
                    </div>
                </div>

                <div class="coachy-progress-bar">
                    <div class="coachy-progress-fill ${statusInfo.class}" style="width: ${progress}%"></div>
                </div>
                <div class="coachy-progress-info">
                    <span>${Math.round(progress)}% complete</span>
                    <span>${daysRemaining > 0 ? `${daysRemaining} days left` : (daysRemaining === 0 ? 'Due today' : `${Math.abs(daysRemaining)} days overdue`)}</span>
                </div>

                ${goal.managerNotes ? `
                    <div class="coachy-manager-notes">
                        <strong>Manager Notes:</strong> ${this.sanitize(goal.managerNotes)}
                    </div>
                ` : ''}

                <div class="coachy-goal-actions">
                    <button class="btn btn-primary btn-sm" onclick="app.openCoachyTipsModal('${goal.id}')">
                        💡 Tips
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.updateCoachyProgress('${goal.id}')">
                        📊 Update
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="app.openCoachyGoalModal('${goal.id}')">
                        ✏️ Edit
                    </button>
                    <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deleteCoachyGoal('${goal.id}')">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }

    updateCoachyStats() {
        const active = this.coachyGoals.filter(g => g.status !== 'achieved').length;
        const onTrack = this.coachyGoals.filter(g => this.getCoachyGoalStatus(g) === 'on-track').length;
        const needsAttention = this.coachyGoals.filter(g => ['at-risk', 'overdue'].includes(this.getCoachyGoalStatus(g))).length;
        const achieved = this.coachyGoals.filter(g => g.status === 'achieved').length;

        document.getElementById('coachyActiveCount').textContent = active;
        document.getElementById('coachyOnTrackCount').textContent = onTrack;
        document.getElementById('coachyNeedsAttentionCount').textContent = needsAttention;
        document.getElementById('coachyCompletedCount').textContent = achieved;
    }

    openCoachyTipsModal(goalId) {
        const goal = this.coachyGoals.find(g => g.id === goalId);
        if (!goal) return;

        const modal = document.getElementById('coachyTipsModal');
        const content = document.getElementById('coachyTipsContent');

        const tips = this.getCoachyGoalTips(goal);
        
        content.innerHTML = `
            <div class="coachy-tips-header">
                <h4>${this.sanitize(goal.title)}</h4>
                <div class="coachy-tips-target">
                    Target: <strong>${this.sanitize(goal.currentValue)}</strong> → <strong>${this.sanitize(goal.targetValue)}</strong>
                </div>
            </div>
            
            <div class="coachy-tips-sections">
                ${tips.strategies ? `
                    <div class="coachy-tips-section">
                        <h5>📈 Strategies to Improve</h5>
                        <ul>
                            ${tips.strategies.map(s => `<li>${this.sanitize(s)}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${tips.dailyHabits ? `
                    <div class="coachy-tips-section">
                        <h5>📅 Daily Habits</h5>
                        <ul>
                            ${tips.dailyHabits.map(h => `<li>${this.sanitize(h)}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${tips.resources ? `
                    <div class="coachy-tips-section">
                        <h5>📚 Resources</h5>
                        <ul>
                            ${tips.resources.map(r => `<li>${this.sanitize(r)}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${tips.quickWins ? `
                    <div class="coachy-tips-section">
                        <h5>⚡ Quick Wins</h5>
                        <ul>
                            ${tips.quickWins.map(w => `<li>${this.sanitize(w)}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;

        modal.classList.add('active');
    }

    closeCoachyTipsModal() {
        document.getElementById('coachyTipsModal').classList.remove('active');
    }

    getCoachyGoalTips(goal) {
        const tipsDatabase = {
            'csat': {
                strategies: [
                    'Use empathy statements early in the conversation: "I understand how frustrating this must be"',
                    'Set clear expectations about resolution time and next steps',
                    'Personalize responses - use the merchant\'s name and reference their specific situation',
                    'Follow up proactively before the merchant has to reach out again',
                    'End conversations with a summary and confirm the merchant is satisfied'
                ],
                dailyHabits: [
                    'Review your CSAT feedback daily and identify patterns',
                    'Practice active listening - let merchants fully explain before responding',
                    'Take brief notes during calls to ensure nothing is missed',
                    'Start each ticket fresh without carrying over stress from previous interactions'
                ],
                resources: [
                    'Guru: CSAT Best Practices guide',
                    'Shopify Learn: De-escalation and Empathy module',
                    'Team Slack: #csat-tips channel for real examples',
                    'Shadow a top CSAT performer on your team'
                ],
                quickWins: [
                    'Add a friendly closing: "Is there anything else I can help with today?"',
                    'Double-check your tone before sending - read it as if you\'re the merchant',
                    'Use positive language: "I can" instead of "I can\'t"'
                ]
            },
            'aht': {
                strategies: [
                    'Master keyboard shortcuts and tool navigation to save time',
                    'Use templates for common responses (but personalize them)',
                    'Identify the core issue quickly - ask clarifying questions upfront',
                    'Know when to escalate vs. when to deep-dive',
                    'Parallel process: search Guru while merchant explains the issue'
                ],
                dailyHabits: [
                    'Review top 5 ticket types and their fastest resolution paths',
                    'Prepare your workspace: all tools open and ready',
                    'Set mini time goals for each ticket type',
                    'Avoid rabbit holes - if stuck for 5+ min, consider escalating'
                ],
                resources: [
                    'Guru: Quick Reference Cards for common issues',
                    'Abacus efficiency guides',
                    'Macros/templates library',
                    'Time management workshops'
                ],
                quickWins: [
                    'Use text expanders for common phrases',
                    'Keep a personal cheat sheet of common solutions',
                    'Batch similar tickets when possible'
                ]
            },
            'quality': {
                strategies: [
                    'Follow the QA rubric exactly - know what evaluators look for',
                    'Document everything: steps taken, merchant preferences, solutions offered',
                    'Always verify information before providing it to merchants',
                    'Use proper grammar and professional language',
                    'Include relevant context for anyone who might handle the ticket next'
                ],
                dailyHabits: [
                    'Self-review at least one ticket daily before submitting',
                    'Re-read the QA criteria weekly to keep it fresh',
                    'Ask for peer feedback on complex tickets',
                    'Note patterns from your QA feedback and address them'
                ],
                resources: [
                    'QA Rubric and Guidelines document',
                    'Examples of 100% quality tickets',
                    'Guru: Documentation best practices',
                    'Quality calibration sessions'
                ],
                quickWins: [
                    'Use spellcheck before sending',
                    'Include order/shop ID in every ticket',
                    'Summarize actions taken at the end of each response'
                ]
            },
            'productivity': {
                strategies: [
                    'Minimize context switching - batch similar ticket types',
                    'Use all available tools efficiently (Guru, Abacus, Admin)',
                    'Set personal hourly targets and track throughout the day',
                    'Identify and eliminate personal time wasters',
                    'Stay focused during high-productivity hours'
                ],
                dailyHabits: [
                    'Start shift ready to go - no setup time needed',
                    'Take scheduled breaks to maintain energy',
                    'Track your productivity hourly to identify patterns',
                    'End each day reviewing what slowed you down'
                ],
                resources: [
                    'Productivity tips from top performers',
                    'Tool efficiency training',
                    'Time tracking guides',
                    'Focus techniques (Pomodoro, etc.)'
                ],
                quickWins: [
                    'Close unnecessary browser tabs and apps',
                    'Use keyboard shortcuts everywhere possible',
                    'Prepare answers to FAQs in advance'
                ]
            },
            'fcr': {
                strategies: [
                    'Fully understand the issue before proposing solutions',
                    'Address all aspects of the merchant\'s question, not just the surface issue',
                    'Anticipate follow-up questions and address them proactively',
                    'Confirm resolution with the merchant before closing',
                    'Provide clear next steps if the issue might recur'
                ],
                dailyHabits: [
                    'Ask "Is there anything else?" before closing tickets',
                    'Review reopened tickets to understand what was missed',
                    'Share resolution tips with your team',
                    'Document solutions thoroughly for future reference'
                ],
                resources: [
                    'Guru: Complete Resolution Guides',
                    'Root cause analysis training',
                    'Troubleshooting decision trees',
                    'Peer shadowing sessions'
                ],
                quickWins: [
                    'Read the full ticket history before responding',
                    'Test solutions yourself when possible',
                    'Include prevention tips with resolutions'
                ]
            },
            'attendance': {
                strategies: [
                    'Plan your schedule around known commitments',
                    'Set multiple alarms and reminders',
                    'Build buffer time into your morning routine',
                    'Communicate proactively if you anticipate issues',
                    'Track your own attendance to stay aware'
                ],
                dailyHabits: [
                    'Check your schedule the night before',
                    'Prepare everything you need the night before',
                    'Log in 5 minutes early as a buffer',
                    'Take care of personal needs during scheduled breaks'
                ],
                resources: [
                    'Workforce Management guidelines',
                    'Time-off request procedures',
                    'Schedule swap options',
                    'Wellness resources'
                ],
                quickWins: [
                    'Set calendar reminders for shift start times',
                    'Keep backup equipment ready (charger, headset)',
                    'Know the correct contact for unexpected absences'
                ]
            },
            'escalation-rate': {
                strategies: [
                    'Deepen your knowledge in high-escalation areas (Payments, Plus, Technical)',
                    'Shadow senior agents and TMS to learn their approaches',
                    'Use all available resources before escalating',
                    'Ask clarifying questions to fully understand the issue',
                    'Know the difference between "need to escalate" and "want to escalate"'
                ],
                dailyHabits: [
                    'Review one escalation you made yesterday - could it have been avoided?',
                    'Study Guru articles for your common escalation topics',
                    'Practice troubleshooting complex scenarios',
                    'Note new learnings from escalated tickets'
                ],
                resources: [
                    'Guru: Advanced troubleshooting guides',
                    'Escalation decision trees',
                    'TMS shadowing opportunities',
                    'Product-specific deep dives'
                ],
                quickWins: [
                    'Check Guru and Slack before escalating',
                    'Ask a peer for a second opinion',
                    'Document what you\'ve already tried'
                ]
            },
            'response-time': {
                strategies: [
                    'Prioritize queue management throughout your shift',
                    'Use quick acknowledgment messages to show you\'re working on it',
                    'Set time limits for research before sending an initial response',
                    'Prepare templates for common first responses',
                    'Balance speed with quality - don\'t sacrifice one for the other'
                ],
                dailyHabits: [
                    'Check queue immediately when starting shift',
                    'Sort by oldest first or priority',
                    'Set personal response time goals by ticket type',
                    'Communicate delays proactively to merchants'
                ],
                resources: [
                    'Queue management best practices',
                    'Priority ticket guidelines',
                    'Response templates library',
                    'Time management training'
                ],
                quickWins: [
                    'Acknowledge receipt while researching complex issues',
                    'Use templates for initial responses',
                    'Monitor queue regularly, not just at shift start'
                ]
            },
            'custom': {
                strategies: [
                    'Break the goal into smaller, measurable milestones',
                    'Identify the key behaviors that drive this metric',
                    'Find someone who excels in this area and learn from them',
                    'Track your progress daily or weekly',
                    'Celebrate small wins along the way'
                ],
                dailyHabits: [
                    'Review your progress at the start of each day',
                    'Focus on one improvement action each day',
                    'Reflect on what worked and what didn\'t',
                    'Stay consistent with your efforts'
                ],
                resources: [
                    'Ask your manager for specific guidance',
                    'Research best practices online',
                    'Connect with peers working on similar goals',
                    'Document your learning journey'
                ],
                quickWins: [
                    'Start with the easiest improvement first',
                    'Ask for feedback regularly',
                    'Share your goal with someone for accountability'
                ]
            }
        };

        return tipsDatabase[goal.type] || tipsDatabase['custom'];
    }

    // ==========================================
    // PLAYBOOK (Quick Reference + Escalation Log)
    // ==========================================

    openPlaybookModal(type = null, entryId = null) {
        const modal = document.getElementById('playbookModal');
        const title = document.getElementById('playbookModalTitle');
        const form = document.getElementById('playbookForm');

        if (entryId) {
            const entry = this.playbook.find(e => e.id === entryId);
            if (entry) {
                title.textContent = 'Edit Playbook Entry';
                document.querySelector(`input[name="playbookType"][value="${entry.type}"]`).checked = true;
                this.togglePlaybookFields();
                document.getElementById('playbookTitle').value = entry.title;
                document.getElementById('playbookTopic').value = entry.topic;
                document.getElementById('playbookTags').value = entry.tags?.join(', ') || '';
                
                if (entry.type === 'quick-ref') {
                    document.getElementById('playbookContent').value = entry.content || '';
                } else {
                    document.getElementById('escalationIssue').value = entry.issue || '';
                    document.getElementById('escalationReason').value = entry.reason || '';
                    document.getElementById('escalationTeam').value = entry.escalatedTo || '';
                    document.getElementById('escalationResolution').value = entry.resolution || '';
                    document.getElementById('escalationLearning').value = entry.learning || '';
                    document.getElementById('escalationCouldHandle').checked = entry.couldHandleNext || false;
                }
                form.dataset.editId = entryId;
            }
        } else {
            title.textContent = 'Add to Playbook';
            form.reset();
            if (type) {
                document.querySelector(`input[name="playbookType"][value="${type}"]`).checked = true;
            }
            this.togglePlaybookFields();
            delete form.dataset.editId;
        }

        modal.classList.add('active');
    }

    closePlaybookModal() {
        document.getElementById('playbookModal').classList.remove('active');
        document.getElementById('playbookForm').reset();
        delete document.getElementById('playbookForm').dataset.editId;
    }

    togglePlaybookFields() {
        const type = document.querySelector('input[name="playbookType"]:checked')?.value;
        const quickRefFields = document.getElementById('quickRefFields');
        const escalationFields = document.getElementById('escalationFields');

        if (type === 'quick-ref') {
            quickRefFields.style.display = 'block';
            escalationFields.style.display = 'none';
        } else {
            quickRefFields.style.display = 'none';
            escalationFields.style.display = 'block';
        }
    }

    handlePlaybookSubmit() {
        const form = document.getElementById('playbookForm');
        const editId = form.dataset.editId;
        const type = document.querySelector('input[name="playbookType"]:checked').value;
        const tagsInput = document.getElementById('playbookTags').value;
        const tags = tagsInput ? tagsInput.split(',').map(t => t.trim().toLowerCase()).filter(t => t) : [];

        const entryData = {
            type: type,
            title: document.getElementById('playbookTitle').value.trim(),
            topic: document.getElementById('playbookTopic').value,
            tags: tags
        };

        if (type === 'quick-ref') {
            entryData.content = document.getElementById('playbookContent').value.trim();
        } else {
            entryData.issue = document.getElementById('escalationIssue').value.trim();
            entryData.reason = document.getElementById('escalationReason').value.trim();
            entryData.escalatedTo = document.getElementById('escalationTeam').value;
            entryData.resolution = document.getElementById('escalationResolution').value.trim();
            entryData.learning = document.getElementById('escalationLearning').value.trim();
            entryData.couldHandleNext = document.getElementById('escalationCouldHandle').checked;
        }

        if (editId) {
            const entry = this.playbook.find(e => e.id === editId);
            if (entry) {
                Object.assign(entry, entryData);
                entry.updatedAt = new Date().toISOString();
                this.showNotification('Playbook entry updated!', 'success');
            }
        } else {
            const entry = {
                id: Date.now().toString(),
                ...entryData,
                createdAt: new Date().toISOString(),
                views: 0
            };
            this.playbook.unshift(entry);
            this.showNotification('Added to your playbook!', 'success');
        }

        this.savePlaybook();
        this.closePlaybookModal();
        this.renderPlaybook();
    }

    deletePlaybookEntry(entryId) {
        this.showConfirm(
            'Delete Entry',
            'Are you sure you want to delete this playbook entry?',
            () => {
                this.playbook = this.playbook.filter(e => e.id !== entryId);
                this.savePlaybook();
                this.renderPlaybook();
                this.showNotification('Entry deleted', 'info');
            }
        );
    }

    viewPlaybookEntry(entryId) {
        const entry = this.playbook.find(e => e.id === entryId);
        if (!entry) return;

        entry.views = (entry.views || 0) + 1;
        entry.lastViewed = new Date().toISOString();
        this.savePlaybook();

        const modal = document.getElementById('strategiesModal');
        const content = document.getElementById('strategiesContent');

        const topicLabels = this.getTopicLabels();
        const typeIcon = entry.type === 'quick-ref' ? '⚡' : '🎓';
        const typeLabel = entry.type === 'quick-ref' ? 'Quick Reference' : 'Escalation Log';

        let html = `
            <div class="playbook-view-header">
                <div class="playbook-view-meta">
                    <span class="playbook-type-badge ${entry.type}">${typeIcon} ${typeLabel}</span>
                    <span class="playbook-topic-badge">${topicLabels[entry.topic] || entry.topic}</span>
                </div>
                <h3>${this.sanitize(entry.title)}</h3>
                ${entry.tags?.length ? `
                    <div class="playbook-tags">
                        ${entry.tags.map(tag => `<span class="playbook-tag">${this.sanitize(tag)}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;

        if (entry.type === 'quick-ref') {
            html += `
                <div class="playbook-view-content">
                    <div class="playbook-content-text">${this.sanitizeHTML(entry.content?.replace(/\n/g, '<br>') || 'No content')}</div>
                </div>
            `;
        } else {
            html += `
                <div class="playbook-view-content escalation">
                    <div class="escalation-section">
                        <h4>📋 The Issue</h4>
                        <p>${this.sanitize(entry.issue || 'Not specified')}</p>
                    </div>
                    <div class="escalation-section">
                        <h4>❓ Why Escalated</h4>
                        <p>${this.sanitize(entry.reason || 'Not specified')}</p>
                    </div>
                    ${entry.escalatedTo ? `
                        <div class="escalation-section">
                            <h4>📤 Escalated To</h4>
                            <p>${this.sanitize(entry.escalatedTo.toUpperCase())}</p>
                        </div>
                    ` : ''}
                    <div class="escalation-section">
                        <h4>✅ Resolution</h4>
                        <p>${this.sanitize(entry.resolution || 'Not specified')}</p>
                    </div>
                    <div class="escalation-section highlight">
                        <h4>💡 Key Learning</h4>
                        <p>${this.sanitize(entry.learning || 'Not specified')}</p>
                    </div>
                    ${entry.couldHandleNext ? `
                        <div class="escalation-confidence">
                            <span class="confidence-badge">✓ I can handle this myself next time</span>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        html += `
            <div class="playbook-view-footer">
                <span class="view-count">👁️ Viewed ${entry.views} time${entry.views !== 1 ? 's' : ''}</span>
                <span class="created-date">Created ${new Date(entry.createdAt).toLocaleDateString()}</span>
            </div>
        `;

        content.innerHTML = html;
        document.querySelector('#strategiesModal .modal-header h3').textContent = '📖 Playbook Entry';
        modal.classList.add('active');
    }

    getTopicLabels() {
        return {
            'payments': 'Payments',
            'plus': 'Plus / Enterprise',
            'pos': 'POS / Retail',
            'billing': 'Billing & Subscriptions',
            'shipping': 'Shipping & Fulfillment',
            'api': 'API & Technical',
            'apps': 'Apps & Integrations',
            'markets': 'Markets / International',
            'themes': 'Themes & Customization',
            'checkout': 'Checkout',
            'orders': 'Orders & Customers',
            'account': 'Account & Security',
            'other': 'Other'
        };
    }

    filterPlaybook(searchTerm) {
        this.currentPlaybookSearch = searchTerm.toLowerCase();
        this.renderPlaybookEntries();
    }

    filterPlaybookByType(type) {
        this.currentPlaybookFilter = type;
        this.renderPlaybookEntries();
    }

    renderPlaybook() {
        this.currentPlaybookSearch = '';
        this.currentPlaybookFilter = 'all';
        this.updatePlaybookStats();
        this.renderPlaybookTags();
        this.renderPlaybookEntries();
    }

    updatePlaybookStats() {
        const total = this.playbook.length;
        const quickRef = this.playbook.filter(e => e.type === 'quick-ref').length;
        const escalation = this.playbook.filter(e => e.type === 'escalation').length;
        const allTags = new Set();
        this.playbook.forEach(e => e.tags?.forEach(t => allTags.add(t)));

        document.getElementById('playbookTotalCount').textContent = total;
        document.getElementById('playbookQuickRefCount').textContent = quickRef;
        document.getElementById('playbookEscalationCount').textContent = escalation;
        document.getElementById('playbookTagsCount').textContent = allTags.size;
    }

    renderPlaybookTags() {
        const container = document.getElementById('playbookTagsCloud');
        const tagCounts = {};
        
        this.playbook.forEach(entry => {
            entry.tags?.forEach(tag => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            });
        });

        const sortedTags = Object.entries(tagCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 15);

        if (sortedTags.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = `
            <div class="tags-cloud-content">
                ${sortedTags.map(([tag, count]) => `
                    <button class="tag-cloud-item" onclick="app.searchPlaybookByTag('${this.sanitize(tag)}')">${this.sanitize(tag)} <span class="tag-count">${count}</span></button>
                `).join('')}
            </div>
        `;
    }

    searchPlaybookByTag(tag) {
        document.getElementById('playbookSearch').value = tag;
        this.filterPlaybook(tag);
    }

    renderPlaybookEntries() {
        const container = document.getElementById('playbookContainer');
        let entries = [...this.playbook];

        if (this.currentPlaybookFilter && this.currentPlaybookFilter !== 'all') {
            entries = entries.filter(e => e.type === this.currentPlaybookFilter);
        }

        if (this.currentPlaybookSearch) {
            const search = this.currentPlaybookSearch;
            entries = entries.filter(e => 
                e.title?.toLowerCase().includes(search) ||
                e.content?.toLowerCase().includes(search) ||
                e.issue?.toLowerCase().includes(search) ||
                e.learning?.toLowerCase().includes(search) ||
                e.resolution?.toLowerCase().includes(search) ||
                e.tags?.some(t => t.toLowerCase().includes(search)) ||
                e.topic?.toLowerCase().includes(search)
            );
        }

        if (entries.length === 0) {
            if (this.playbook.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">🧠</div>
                        <h3>Your playbook is empty</h3>
                        <p>Start building your personal knowledge vault! Add quick reference notes for tricky scenarios or log escalations to track your learnings.</p>
                        <div class="empty-state-buttons">
                            <button class="btn btn-primary" onclick="app.openPlaybookModal('quick-ref')">Add Quick Reference</button>
                            <button class="btn btn-secondary" onclick="app.openPlaybookModal('escalation')">Log Escalation</button>
                        </div>
                    </div>
                `;
            } else {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">🔍</div>
                        <h3>No matching entries</h3>
                        <p>Try adjusting your search or filter.</p>
                    </div>
                `;
            }
            return;
        }

        const topicLabels = this.getTopicLabels();

        container.innerHTML = `
            <div class="playbook-entries-grid">
                ${entries.map(entry => {
                    const typeIcon = entry.type === 'quick-ref' ? '⚡' : '🎓';
                    const typeLabel = entry.type === 'quick-ref' ? 'Quick Ref' : 'Escalation';
                    const preview = entry.type === 'quick-ref' 
                        ? (entry.content?.substring(0, 120) || 'No content') 
                        : (entry.learning?.substring(0, 120) || entry.issue?.substring(0, 120) || 'No details');
                    
                    return `
                        <div class="playbook-entry-card" onclick="app.viewPlaybookEntry('${entry.id}')">
                            <div class="playbook-entry-header">
                                <span class="playbook-type-badge ${entry.type}">${typeIcon} ${typeLabel}</span>
                                <span class="playbook-topic-badge">${topicLabels[entry.topic] || entry.topic}</span>
                            </div>
                            <h4>${this.sanitize(entry.title)}</h4>
                            <p class="playbook-entry-preview">${this.sanitize(preview)}${preview.length >= 120 ? '...' : ''}</p>
                            ${entry.tags?.length ? `
                                <div class="playbook-entry-tags">
                                    ${entry.tags.slice(0, 3).map(tag => `<span class="playbook-mini-tag">${this.sanitize(tag)}</span>`).join('')}
                                    ${entry.tags.length > 3 ? `<span class="playbook-mini-tag">+${entry.tags.length - 3}</span>` : ''}
                                </div>
                            ` : ''}
                            <div class="playbook-entry-actions" onclick="event.stopPropagation()">
                                <button class="btn btn-secondary btn-sm" onclick="app.openPlaybookModal(null, '${entry.id}')">✏️ Edit</button>
                                <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deletePlaybookEntry('${entry.id}')">🗑️</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    openReflectionModal() {
        document.getElementById('reflectionModal').classList.add('active');
    }

    closeReflectionModal() {
        document.getElementById('reflectionModal').classList.remove('active');
        document.getElementById('reflectionForm').reset();
    }

    handleReflectionSubmit() {
        const reflection = {
            id: Date.now().toString(),
            title: document.getElementById('reflectionTitle').value.trim(),
            content: document.getElementById('reflectionContent').value.trim(),
            date: new Date().toISOString()
        };

        this.reflections.push(reflection);
        this.saveReflections();
        this.closeReflectionModal();
        this.renderProgress();
        
        this.showNotification('Reflection added successfully!', 'success');
    }

    getGoalSuggestions() {
        return [
            {
                title: 'Master Shopify Payments Escalations',
                description: 'Become proficient in handling complex Shopify Payments issues including payout holds, verification, and disputes.',
                category: 'Technical Skills',
                categoryValue: 'technical'
            },
            {
                title: 'Achieve 95% CSAT for 30 Days',
                description: 'Consistently deliver exceptional customer experiences measured by CSAT scores.',
                category: 'Performance',
                categoryValue: 'performance'
            },
            {
                title: 'Become Plus Support Certified',
                description: 'Complete Plus training and demonstrate expertise in Plus-specific features and escalations.',
                category: 'Product Knowledge',
                categoryValue: 'product'
            },
            {
                title: 'Mentor 2 New Team Members',
                description: 'Guide new hires through onboarding and be their go-to resource for questions.',
                category: 'Leadership',
                categoryValue: 'leadership'
            },
            {
                title: 'Improve De-escalation Skills',
                description: 'Master techniques for handling frustrated merchants and turning difficult conversations around.',
                category: 'Soft Skills',
                categoryValue: 'soft-skills'
            },
            {
                title: 'Learn API Troubleshooting',
                description: 'Understand how to interpret API logs, webhooks, and common integration issues.',
                category: 'Technical Skills',
                categoryValue: 'technical'
            },
            {
                title: 'Shadow Product Team for a Week',
                description: 'Gain cross-functional exposure by observing how product decisions are made.',
                category: 'Cross-Functional',
                categoryValue: 'cross-functional'
            },
            {
                title: 'Create 5 Knowledge Base Articles',
                description: 'Document solutions to common issues to help the team and merchants.',
                category: 'Cross-Functional',
                categoryValue: 'cross-functional'
            }
        ];
    }

    // ==========================================
    // TIPS & STRATEGIES SYSTEM
    // ==========================================

    getStrategiesDatabase() {
        return {
            technical: {
                title: 'Technical Skills Strategies',
                icon: '🔧',
                generalTips: [
                    'Start with the official documentation before diving into complex troubleshooting',
                    'Build a personal troubleshooting checklist for each technical area',
                    'Shadow TMS or senior agents on complex technical cases',
                    'Practice explaining technical concepts in simple terms',
                    'Keep a log of tricky cases and how you solved them'
                ],
                strategies: [
                    {
                        name: 'The Deep Dive Method',
                        description: 'Pick one technical area and become the expert. Spend 2-3 weeks focusing intensely on that topic.',
                        steps: [
                            'Choose a focus area (e.g., Payments, API, Webhooks)',
                            'Complete all available training modules',
                            'Shadow 5+ cases in that area',
                            'Handle 10+ cases independently',
                            'Create a troubleshooting guide to solidify knowledge',
                            'Teach what you learned to a peer'
                        ]
                    },
                    {
                        name: 'The Documentation Hunter',
                        description: 'Build expertise by becoming intimately familiar with documentation and tools.',
                        steps: [
                            'Bookmark key documentation pages',
                            'Read through Guru cards for your focus area',
                            'Practice using internal tools (Abacus, Admin, etc.)',
                            'Note gaps in documentation and contribute updates'
                        ]
                    },
                    {
                        name: 'Case Study Collection',
                        description: 'Learn from real examples by collecting and analyzing complex cases.',
                        steps: [
                            'Save interesting tickets in a personal doc',
                            'Analyze what made them complex',
                            'Document the resolution path',
                            'Identify patterns across similar cases'
                        ]
                    }
                ],
                resources: [
                    { name: 'Shopify Dev Docs', type: 'Documentation' },
                    { name: 'API Troubleshooting Guide (Guru)', type: 'Internal' },
                    { name: 'TMS Shadowing Program', type: 'Shadowing' },
                    { name: 'Technical Training Modules', type: 'Course' }
                ],
                milestones: [
                    'Complete foundational training module',
                    'Shadow 3 complex cases',
                    'Handle 5 cases independently',
                    'Create a troubleshooting checklist',
                    'Teach a peer what you learned',
                    'Achieve target resolution rate'
                ]
            },
            'soft-skills': {
                title: 'Soft Skills Strategies',
                icon: '💬',
                generalTips: [
                    'Practice active listening - summarize what the merchant said before responding',
                    'Use the HEARD technique: Hear, Empathize, Apologize, Resolve, Diagnose',
                    'Record yourself (with permission) to identify improvement areas',
                    'Ask for feedback from leads after difficult conversations',
                    'Remember: the merchant is frustrated with the situation, not you personally'
                ],
                strategies: [
                    {
                        name: 'The Empathy First Approach',
                        description: 'Lead every interaction by acknowledging the merchant\'s feelings before problem-solving.',
                        steps: [
                            'Pause before responding to understand their emotional state',
                            'Acknowledge their frustration explicitly',
                            'Use phrases like "I understand how frustrating this must be"',
                            'Only move to solutions after they feel heard',
                            'Check in emotionally before closing'
                        ]
                    },
                    {
                        name: 'The De-escalation Toolkit',
                        description: 'Build a personal toolkit of phrases and techniques for difficult conversations.',
                        steps: [
                            'Collect effective empathy phrases that feel natural to you',
                            'Practice lowering your voice tone when tensions rise',
                            'Learn to offer choices to give merchants control',
                            'Master the art of the strategic pause',
                            'Know when to bring in a lead'
                        ]
                    },
                    {
                        name: 'Feedback Loop Practice',
                        description: 'Actively seek and apply feedback to improve communication.',
                        steps: [
                            'Ask leads to review 2-3 of your conversations weekly',
                            'Note specific phrases or approaches that worked well',
                            'Identify patterns in negative CSAT feedback',
                            'Role-play difficult scenarios with peers'
                        ]
                    }
                ],
                resources: [
                    { name: 'De-escalation Workshop', type: 'Workshop' },
                    { name: 'HEARD Technique Guide', type: 'Internal' },
                    { name: 'Empathy Phrases Library (Guru)', type: 'Internal' },
                    { name: 'Difficult Conversations Training', type: 'Course' }
                ],
                milestones: [
                    'Complete de-escalation training',
                    'Build personal empathy phrases list',
                    'Practice HEARD technique on 10 calls',
                    'Get feedback from lead on 3 conversations',
                    'Successfully de-escalate a difficult conversation',
                    'Maintain positive CSAT for 2 weeks'
                ]
            },
            product: {
                title: 'Product Knowledge Strategies',
                icon: '📦',
                generalTips: [
                    'Use Shopify as a merchant yourself - set up a test store',
                    'Follow Shopify changelog and product updates',
                    'Join beta testing programs when available',
                    'Attend product team office hours',
                    'Connect features to merchant business outcomes'
                ],
                strategies: [
                    {
                        name: 'The Merchant Mindset',
                        description: 'Understand products by thinking like a merchant running a business.',
                        steps: [
                            'Create a development store and set it up fully',
                            'Go through the merchant onboarding flow',
                            'Try to accomplish common merchant tasks',
                            'Note pain points and confusing areas',
                            'Understand how features connect to business goals'
                        ]
                    },
                    {
                        name: 'Feature Deep Dive',
                        description: 'Systematically learn one product area at a time.',
                        steps: [
                            'Pick a feature area (Plus, POS, Markets, etc.)',
                            'Complete all training modules',
                            'Read help center articles on that feature',
                            'Handle cases specifically in that area',
                            'Create a quick reference guide'
                        ]
                    },
                    {
                        name: 'Stay Current Routine',
                        description: 'Build habits to stay updated on product changes.',
                        steps: [
                            'Subscribe to Shopify changelog',
                            'Attend team updates on new features',
                            'Review release notes weekly',
                            'Test new features in dev store'
                        ]
                    }
                ],
                resources: [
                    { name: 'Shopify Learn', type: 'Course' },
                    { name: 'Product Training Modules', type: 'Course' },
                    { name: 'Shopify Changelog', type: 'Documentation' },
                    { name: 'Help Center', type: 'Documentation' }
                ],
                milestones: [
                    'Set up personal development store',
                    'Complete product training modules',
                    'Pass certification exam',
                    'Handle 10 cases in this product area',
                    'Create quick reference guide',
                    'Train a peer on the product'
                ]
            },
            performance: {
                title: 'Performance Strategies',
                icon: '📈',
                generalTips: [
                    'Review your metrics weekly, not just monthly',
                    'Identify your best performing times and replicate those conditions',
                    'Build templates for common responses to save time',
                    'Focus on quality - speed often follows naturally',
                    'Set micro-goals for each shift'
                ],
                strategies: [
                    {
                        name: 'The Metrics Analysis Method',
                        description: 'Use data to identify specific improvement opportunities.',
                        steps: [
                            'Pull your metrics for the last 30 days',
                            'Identify your strongest and weakest areas',
                            'Look for patterns (time of day, ticket type, etc.)',
                            'Set specific improvement targets',
                            'Track progress weekly'
                        ]
                    },
                    {
                        name: 'The Efficiency Builder',
                        description: 'Systematically reduce time on routine tasks to focus on quality.',
                        steps: [
                            'Identify your most common ticket types',
                            'Create response templates for routine inquiries',
                            'Build a bookmark bar of frequently used tools/pages',
                            'Learn keyboard shortcuts',
                            'Develop a consistent ticket workflow'
                        ]
                    },
                    {
                        name: 'CSAT Focus Sprint',
                        description: 'Intensive focus on customer satisfaction for a set period.',
                        steps: [
                            'Review all negative CSAT feedback from last month',
                            'Identify 2-3 common themes',
                            'Create action plan for each theme',
                            'Add empathy checkpoints to your workflow',
                            'Request feedback on 5 interactions from your lead'
                        ]
                    }
                ],
                resources: [
                    { name: 'Looker Dashboard', type: 'Tool' },
                    { name: 'CSAT Best Practices Guide', type: 'Internal' },
                    { name: 'Quality Calibration Sessions', type: 'Workshop' },
                    { name: 'Efficiency Tips (Guru)', type: 'Internal' }
                ],
                milestones: [
                    'Analyze current metrics baseline',
                    'Identify top 3 improvement areas',
                    'Create efficiency templates',
                    'Maintain target for 1 week',
                    'Maintain target for 2 weeks',
                    'Maintain target for full month'
                ]
            },
            leadership: {
                title: 'Leadership Strategies',
                icon: '👥',
                generalTips: [
                    'Leadership starts before you have a title - lead by example now',
                    'Focus on helping others succeed, not just yourself',
                    'Give specific, actionable feedback rather than vague praise',
                    'Learn to ask good questions instead of giving all the answers',
                    'Build relationships across the team, not just in your pod'
                ],
                strategies: [
                    {
                        name: 'The Mentor Method',
                        description: 'Develop leadership skills through intentional mentoring.',
                        steps: [
                            'Volunteer as a buddy for new hires',
                            'Set regular check-ins (not just when they have questions)',
                            'Create a safe space for questions',
                            'Share your own struggles and how you overcame them',
                            'Celebrate their wins publicly'
                        ]
                    },
                    {
                        name: 'The Knowledge Multiplier',
                        description: 'Lead by sharing knowledge and elevating the whole team.',
                        steps: [
                            'Document solutions to problems you solve',
                            'Volunteer to lead training sessions',
                            'Create resources others can use',
                            'Answer questions in team channels',
                            'Build a reputation as someone who helps'
                        ]
                    },
                    {
                        name: 'Lead Role Shadow Program',
                        description: 'Learn leadership by observing current leaders.',
                        steps: [
                            'Ask your lead if you can shadow them',
                            'Observe how they handle difficult situations',
                            'Note their communication patterns',
                            'Ask them about their decision-making process',
                            'Apply learnings in your own interactions'
                        ]
                    }
                ],
                resources: [
                    { name: 'Leadership Development Program', type: 'Course' },
                    { name: 'Buddy/Mentor Training', type: 'Course' },
                    { name: 'Coaching Fundamentals', type: 'Workshop' },
                    { name: 'Lead Shadowing Program', type: 'Shadowing' }
                ],
                milestones: [
                    'Complete buddy/mentor certification',
                    'Mentor your first new hire',
                    'Lead a team training session',
                    'Get feedback on your mentoring',
                    'Shadow a lead for a week',
                    'Apply for leadership development program'
                ]
            },
            'cross-functional': {
                title: 'Cross-Functional Strategies',
                icon: '🌐',
                generalTips: [
                    'Build relationships with people outside your immediate team',
                    'Understand how your work impacts other teams',
                    'Volunteer for cross-team projects when available',
                    'Learn the language and priorities of other departments',
                    'Share support insights that could help product/engineering'
                ],
                strategies: [
                    {
                        name: 'The Bridge Builder',
                        description: 'Position yourself as a connector between support and other teams.',
                        steps: [
                            'Identify a team you want to connect with (Product, Engineering, etc.)',
                            'Find opportunities to interact (office hours, Slack channels)',
                            'Share relevant merchant feedback with them',
                            'Ask questions about their work and priorities',
                            'Offer to help with support-related insights'
                        ]
                    },
                    {
                        name: 'The Feedback Champion',
                        description: 'Become known for providing valuable product feedback.',
                        steps: [
                            'Systematically collect merchant feedback on specific features',
                            'Organize feedback into themes and patterns',
                            'Present insights to product team',
                            'Follow up on how feedback was used',
                            'Build reputation as a feedback source'
                        ]
                    },
                    {
                        name: 'The Documentation Creator',
                        description: 'Contribute to team knowledge and visibility through documentation.',
                        steps: [
                            'Identify gaps in current documentation',
                            'Create high-quality Guru cards or KB articles',
                            'Get feedback and iterate',
                            'Track usage and impact',
                            'Build a portfolio of contributions'
                        ]
                    }
                ],
                resources: [
                    { name: 'Product Team Office Hours', type: 'Event' },
                    { name: 'Beta Testing Programs', type: 'Program' },
                    { name: 'Cross-Functional Working Groups', type: 'Program' },
                    { name: 'Merchant Research Participation', type: 'Program' }
                ],
                milestones: [
                    'Attend a cross-functional meeting or office hours',
                    'Submit product feedback through official channels',
                    'Create a documentation contribution',
                    'Shadow someone from another team',
                    'Participate in a cross-functional project',
                    'Build relationship with non-support contact'
                ]
            }
        };
    }

    openStrategiesModal(goalId) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal) return;

        const strategies = this.getStrategiesDatabase()[goal.category];
        if (!strategies) return;

        const modal = document.getElementById('strategiesModal');
        const content = document.getElementById('strategiesContent');

        const skillGaps = this.getSkillGapsForCategory(goal.category);

        content.innerHTML = `
            <div class="strategies-header">
                <span class="strategies-icon">${strategies.icon}</span>
                <div>
                    <h4>${this.sanitize(goal.title)}</h4>
                    <span class="strategies-category">${this.sanitize(strategies.title)}</span>
                </div>
            </div>

            ${skillGaps.length > 0 ? `
                <div class="skill-gap-alert">
                    <h5>🎯 Skills to Focus On</h5>
                    <p>Based on your skill assessments, consider developing these areas:</p>
                    <div class="skill-gap-list">
                        ${skillGaps.map(s => `
                            <span class="skill-gap-tag" onclick="app.closeStrategiesModal(); app.navigateToSection('skills'); setTimeout(() => app.openSkillAssessment('${s.id}'), 300);">
                                ${this.sanitize(s.name)} (Level ${s.level}/5)
                            </span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="strategies-section">
                <h5>💡 Quick Tips</h5>
                <ul class="tips-list">
                    ${strategies.generalTips.map(tip => `<li>${this.sanitize(tip)}</li>`).join('')}
                </ul>
            </div>

            <div class="strategies-section">
                <h5>📋 Recommended Strategies</h5>
                ${strategies.strategies.map(strategy => `
                    <div class="strategy-card">
                        <h6>${this.sanitize(strategy.name)}</h6>
                        <p>${this.sanitize(strategy.description)}</p>
                        <div class="strategy-steps">
                            <strong>Steps:</strong>
                            <ol>
                                ${strategy.steps.map(step => `<li>${this.sanitize(step)}</li>`).join('')}
                            </ol>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="strategies-section">
                <h5>📚 Recommended Resources</h5>
                <div class="resources-grid">
                    ${strategies.resources.map(resource => `
                        <div class="resource-item">
                            <span class="resource-name">${this.sanitize(resource.name)}</span>
                            <span class="resource-type">${this.sanitize(resource.type)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="strategies-section">
                <h5>🏁 Suggested Milestones</h5>
                <p class="milestone-hint">Click to add any of these as milestones for your goal:</p>
                <div class="suggested-milestones">
                    ${strategies.milestones.map(milestone => `
                        <button class="suggested-milestone-btn" onclick="app.addSuggestedMilestone('${goalId}', '${this.sanitize(milestone).replace(/'/g, "\\'")}')">
                            + ${this.sanitize(milestone)}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    closeStrategiesModal() {
        document.getElementById('strategiesModal').classList.remove('active');
    }

    getSkillGapsForCategory(category) {
        const categorySkillMap = {
            'technical': ['payments', 'api', 'billing', 'apps', 'themes', 'live-assist'],
            'soft-skills': ['deescalation', 'escalation'],
            'product': ['plus', 'pos', 'markets', 'shipping'],
            'performance': ['escalation', 'deescalation', 'live-assist'],
            'leadership': ['coaching', 'documentation'],
            'cross-functional': ['documentation', 'data-analysis']
        };

        const relevantSkillIds = categorySkillMap[category] || [];
        
        return this.skills
            .filter(s => relevantSkillIds.includes(s.id) && s.level <= 2)
            .sort((a, b) => a.level - b.level)
            .slice(0, 3);
    }

    addSuggestedMilestone(goalId, milestoneTitle) {
        const goal = this.goals.find(g => g.id === goalId);
        if (!goal) return;

        if (!goal.milestones) goal.milestones = [];
        
        const exists = goal.milestones.some(m => m.title.toLowerCase() === milestoneTitle.toLowerCase());
        if (exists) {
            this.showNotification('This milestone already exists', 'warning');
            return;
        }

        goal.milestones.push({
            id: Date.now().toString(),
            title: milestoneTitle,
            completed: false,
            createdAt: new Date().toISOString()
        });

        this.saveGoals();
        this.showNotification('Milestone added to your goal!', 'success');
    }

    getDailyTip() {
        const allTips = [];
        const strategies = this.getStrategiesDatabase();
        
        Object.keys(strategies).forEach(category => {
            strategies[category].generalTips.forEach(tip => {
                allTips.push({ tip, category: strategies[category].title, icon: strategies[category].icon });
            });
        });

        const today = new Date();
        const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
        const tipIndex = dayOfYear % allTips.length;
        
        return allTips[tipIndex];
    }

    // ==========================================
    // TIER 2 SKILLS TRACKING
    // ==========================================

    getDefaultT2Skills() {
        return [
            { id: 'payments', name: 'Shopify Payments', category: 'technical', description: 'Payout issues, verification, disputes, processor knowledge' },
            { id: 'plus', name: 'Plus Support', category: 'product', description: 'Plus-specific features, B2B, wholesale, scripts' },
            { id: 'api', name: 'API & Webhooks', category: 'technical', description: 'API troubleshooting, webhook configuration, app integrations' },
            { id: 'pos', name: 'POS Systems', category: 'product', description: 'Retail POS, hardware troubleshooting, inventory sync' },
            { id: 'billing', name: 'Billing & Subscriptions', category: 'technical', description: 'Subscription issues, billing cycles, charge disputes' },
            { id: 'markets', name: 'Markets & International', category: 'product', description: 'Multi-currency, duties, international selling' },
            { id: 'shipping', name: 'Shipping & Fulfillment', category: 'product', description: 'Carrier integrations, fulfillment workflows, label issues' },
            { id: 'apps', name: 'Apps & Integrations', category: 'technical', description: 'Third-party apps, embedded apps, OAuth flows' },
            { id: 'themes', name: 'Theme Development', category: 'technical', description: 'Liquid, theme architecture, customization' },
            { id: 'escalation', name: 'Escalation Handling', category: 'soft-skills', description: 'Complex case management, internal routing, urgency assessment' },
            { id: 'deescalation', name: 'De-escalation', category: 'soft-skills', description: 'Managing difficult conversations, empathy, resolution' },
            { id: 'coaching', name: 'Coaching & Mentoring', category: 'leadership', description: 'Training peers, knowledge sharing, buddy support' },
            { id: 'documentation', name: 'Documentation', category: 'cross-functional', description: 'KB articles, process docs, SOPs' },
            { id: 'data-analysis', name: 'Data Analysis', category: 'cross-functional', description: 'Looker, metrics interpretation, trend identification' },
            { id: 'live-assist', name: 'Live Assist', category: 'technical', description: 'Real-time support for frontline, quick decision making' }
        ];
    }

    initializeDefaultSkills() {
        if (this.skills.length === 0) {
            const defaults = this.getDefaultT2Skills();
            this.skills = defaults.map(skill => ({
                ...skill,
                level: 1,
                lastAssessed: null,
                history: []
            }));
            this.saveSkills();
        }
    }

    renderSkills() {
        const container = document.getElementById('skillsContainer');
        if (!container) return;

        const categories = {
            technical: { label: 'Technical Skills', skills: [] },
            product: { label: 'Product Knowledge', skills: [] },
            'soft-skills': { label: 'Soft Skills', skills: [] },
            leadership: { label: 'Leadership', skills: [] },
            'cross-functional': { label: 'Cross-Functional', skills: [] }
        };

        this.skills.forEach(skill => {
            if (categories[skill.category]) {
                categories[skill.category].skills.push(skill);
            }
        });

        let html = '';
        Object.keys(categories).forEach(catKey => {
            const cat = categories[catKey];
            if (cat.skills.length === 0) return;

            html += `
                <div class="skill-category">
                    <h3>${this.sanitize(cat.label)}</h3>
                    <div class="skills-grid">
                        ${cat.skills.map(skill => this.renderSkillCard(skill)).join('')}
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        this.renderSkillsSummary();
    }

    renderSkillCard(skill) {
        const levelLabels = ['', 'Beginner', 'Developing', 'Competent', 'Proficient', 'Expert'];
        const levelColors = ['', '#e5484d', '#f49342', '#ffc53d', '#00a47c', '#5e6ad2'];
        
        return `
            <div class="skill-card" onclick="app.openSkillAssessment('${skill.id}')">
                <div class="skill-header">
                    <h4>${this.sanitize(skill.name)}</h4>
                    <span class="skill-level" style="background: ${levelColors[skill.level]}">
                        ${levelLabels[skill.level]}
                    </span>
                </div>
                <p class="skill-description">${this.sanitize(skill.description)}</p>
                <div class="skill-meter">
                    ${[1,2,3,4,5].map(i => `
                        <div class="skill-dot ${i <= skill.level ? 'filled' : ''}" 
                             style="${i <= skill.level ? `background: ${levelColors[skill.level]}` : ''}"></div>
                    `).join('')}
                </div>
                ${skill.lastAssessed ? `
                    <span class="skill-last-assessed">Last assessed: ${new Date(skill.lastAssessed).toLocaleDateString()}</span>
                ` : ''}
            </div>
        `;
    }

    renderSkillsSummary() {
        const container = document.getElementById('skillsSummary');
        if (!container) return;

        const total = this.skills.length;
        const avgLevel = total > 0 ? (this.skills.reduce((sum, s) => sum + s.level, 0) / total).toFixed(1) : 0;
        const expertCount = this.skills.filter(s => s.level >= 4).length;
        const needsWorkCount = this.skills.filter(s => s.level <= 2).length;

        container.innerHTML = `
            <div class="skills-summary-grid">
                <div class="summary-stat">
                    <span class="summary-number">${avgLevel}</span>
                    <span class="summary-label">Avg. Level</span>
                </div>
                <div class="summary-stat">
                    <span class="summary-number">${expertCount}</span>
                    <span class="summary-label">Proficient+</span>
                </div>
                <div class="summary-stat">
                    <span class="summary-number">${needsWorkCount}</span>
                    <span class="summary-label">Developing</span>
                </div>
            </div>
        `;
    }

    openSkillAssessment(skillId) {
        const skill = this.skills.find(s => s.id === skillId);
        if (!skill) return;

        const modal = document.getElementById('skillAssessmentModal');
        document.getElementById('assessmentSkillName').textContent = skill.name;
        document.getElementById('assessmentSkillDescription').textContent = skill.description;
        document.getElementById('skillAssessmentForm').dataset.skillId = skillId;

        document.querySelectorAll('input[name="skillLevel"]').forEach(input => {
            input.checked = parseInt(input.value) === skill.level;
        });

        this.renderSkillHistory(skill);
        modal.classList.add('active');
    }

    closeSkillAssessmentModal() {
        document.getElementById('skillAssessmentModal').classList.remove('active');
    }

    renderSkillHistory(skill) {
        const container = document.getElementById('skillHistory');
        
        if (!skill.history || skill.history.length === 0) {
            container.innerHTML = '<p class="empty-history">No assessment history yet.</p>';
            return;
        }

        const levelLabels = ['', 'Beginner', 'Developing', 'Competent', 'Proficient', 'Expert'];
        
        container.innerHTML = skill.history.slice(-5).reverse().map(entry => `
            <div class="history-entry">
                <span class="history-date">${new Date(entry.date).toLocaleDateString()}</span>
                <span class="history-level">${levelLabels[entry.level]}</span>
                ${entry.notes ? `<span class="history-notes">${this.sanitize(entry.notes)}</span>` : ''}
            </div>
        `).join('');
    }

    handleSkillAssessment() {
        const form = document.getElementById('skillAssessmentForm');
        const skillId = form.dataset.skillId;
        const skill = this.skills.find(s => s.id === skillId);
        
        if (!skill) return;

        const newLevel = parseInt(document.querySelector('input[name="skillLevel"]:checked')?.value || skill.level);
        const notes = document.getElementById('assessmentNotes')?.value.trim() || '';

        if (!skill.history) skill.history = [];
        skill.history.push({
            date: new Date().toISOString(),
            level: newLevel,
            previousLevel: skill.level,
            notes: notes
        });

        skill.level = newLevel;
        skill.lastAssessed = new Date().toISOString();

        this.saveSkills();
        this.closeSkillAssessmentModal();
        this.renderSkills();
        this.recordDailyProgress();
        
        this.showNotification('Skill assessment saved!', 'success');
    }

    // ==========================================
    // LEARNING LOG
    // ==========================================

    openLearningModal() {
        document.getElementById('learningModal').classList.add('active');
    }

    closeLearningModal() {
        document.getElementById('learningModal').classList.remove('active');
        document.getElementById('learningForm').reset();
    }

    handleLearningSubmit() {
        const entry = {
            id: Date.now().toString(),
            title: document.getElementById('learningTitle').value.trim(),
            type: document.getElementById('learningType').value,
            source: document.getElementById('learningSource').value.trim(),
            notes: document.getElementById('learningNotes').value.trim(),
            relatedSkills: Array.from(document.querySelectorAll('input[name="relatedSkills"]:checked')).map(el => el.value),
            completedAt: new Date().toISOString(),
            duration: document.getElementById('learningDuration').value
        };

        this.learningLog.push(entry);
        this.saveLearningLog();
        this.closeLearningModal();
        this.renderLearningLog();
        
        this.showNotification('Learning entry added!', 'success');
    }

    renderLearningLog() {
        const container = document.getElementById('learningContainer');
        if (!container) return;

        if (this.learningLog.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📚</div>
                    <h3>No learning entries yet</h3>
                    <p>Track courses, certifications, articles, and other learning activities!</p>
                    <button class="btn btn-primary" onclick="app.openLearningModal()">Add Learning Entry</button>
                </div>
            `;
            return;
        }

        const typeIcons = {
            course: '🎓',
            certification: '📜',
            article: '📄',
            video: '🎬',
            workshop: '🛠️',
            shadowing: '👥',
            other: '📌'
        };

        const sortedLog = [...this.learningLog].sort((a, b) => 
            new Date(b.completedAt) - new Date(a.completedAt)
        );

        container.innerHTML = `
            <div class="learning-stats">
                <div class="learning-stat">
                    <span class="stat-number">${this.learningLog.length}</span>
                    <span class="stat-label">Total Entries</span>
                </div>
                <div class="learning-stat">
                    <span class="stat-number">${this.learningLog.filter(l => l.type === 'certification').length}</span>
                    <span class="stat-label">Certifications</span>
                </div>
                <div class="learning-stat">
                    <span class="stat-number">${this.getTotalLearningHours()}</span>
                    <span class="stat-label">Hours Logged</span>
                </div>
            </div>
            <div class="learning-list">
                ${sortedLog.map(entry => `
                    <div class="learning-entry">
                        <div class="learning-icon">${typeIcons[entry.type] || '📌'}</div>
                        <div class="learning-content">
                            <h4>${this.sanitize(entry.title)}</h4>
                            <div class="learning-meta">
                                <span>${this.sanitize(entry.type.charAt(0).toUpperCase() + entry.type.slice(1))}</span>
                                ${entry.source ? `<span>• ${this.sanitize(entry.source)}</span>` : ''}
                                ${entry.duration ? `<span>• ${this.sanitize(entry.duration)}</span>` : ''}
                                <span>• ${new Date(entry.completedAt).toLocaleDateString()}</span>
                            </div>
                            ${entry.notes ? `<p class="learning-notes">${this.sanitize(entry.notes)}</p>` : ''}
                            ${entry.relatedSkills && entry.relatedSkills.length > 0 ? `
                                <div class="path-tags">
                                    ${entry.relatedSkills.map(skillId => {
                                        const skill = this.skills.find(s => s.id === skillId);
                                        return skill ? `<span class="path-tag">${this.sanitize(skill.name)}</span>` : '';
                                    }).join('')}
                                </div>
                            ` : ''}
                        </div>
                        <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deleteLearningEntry('${entry.id}')">×</button>
                    </div>
                `).join('')}
            </div>
        `;
    }

    getTotalLearningHours() {
        const durationMap = {
            '15min': 0.25,
            '30min': 0.5,
            '1hr': 1,
            '2hr': 2,
            '4hr': 4,
            '8hr': 8,
            'multi-day': 16
        };
        
        return this.learningLog.reduce((sum, entry) => {
            return sum + (durationMap[entry.duration] || 0);
        }, 0);
    }

    deleteLearningEntry(entryId) {
        this.showConfirm(
            'Delete Entry',
            'Are you sure you want to delete this learning entry?',
            () => {
                this.learningLog = this.learningLog.filter(l => l.id !== entryId);
                this.saveLearningLog();
                this.renderLearningLog();
                this.showNotification('Entry deleted', 'info');
            }
        );
    }

    // ==========================================
    // PROGRESS HISTORY
    // ==========================================

    recordDailyProgress() {
        const today = new Date().toISOString().split('T')[0];
        const existingEntry = this.progressHistory.find(p => p.date === today);
        
        const snapshot = {
            date: today,
            goalsActive: this.goals.filter(g => g.status === 'active').length,
            goalsCompleted: this.goals.filter(g => g.status === 'completed').length,
            avgProgress: this.goals.length > 0 
                ? Math.round(this.goals.reduce((sum, g) => sum + g.progress, 0) / this.goals.length)
                : 0,
            avgSkillLevel: this.skills.length > 0
                ? (this.skills.reduce((sum, s) => sum + s.level, 0) / this.skills.length).toFixed(1)
                : 0,
            learningEntries: this.learningLog.length,
            reflections: this.reflections.length
        };

        if (existingEntry) {
            Object.assign(existingEntry, snapshot);
        } else {
            this.progressHistory.push(snapshot);
        }

        if (this.progressHistory.length > 365) {
            this.progressHistory = this.progressHistory.slice(-365);
        }

        this.saveProgressHistory();
    }

    // ==========================================
    // DASHBOARD UPDATES
    // ==========================================

    updateDashboard() {
        const activeGoals = this.goals.filter(g => g.status === 'active').length;
        const completedGoals = this.goals.filter(g => g.status === 'completed').length;
        const avgProgress = this.goals.length > 0 
            ? Math.round(this.goals.reduce((sum, g) => sum + g.progress, 0) / this.goals.length)
            : 0;

        document.getElementById('activeGoalsCount').textContent = activeGoals;
        document.getElementById('completedGoalsCount').textContent = completedGoals;
        document.getElementById('overallProgress').textContent = avgProgress + '%';

        const streakCount = this.calculateStreak();
        document.getElementById('streakCount').textContent = streakCount;

        if (this.currentUser) {
            document.getElementById('welcomeText').textContent = `Welcome back, ${this.sanitize(this.currentUser.name)}!`;
            const avatar = document.querySelector('.avatar');
            if (avatar) {
                avatar.textContent = this.currentUser.name.charAt(0).toUpperCase();
            }
        }

        this.updateRecentGoals();
        this.updateSuggestedPaths();
        this.updateDailyTip();
    }

    updateDailyTip() {
        const container = document.getElementById('dailyTipContainer');
        if (!container) return;

        const tip = this.getDailyTip();
        container.innerHTML = `
            <div class="daily-tip">
                <span class="tip-icon">${tip.icon}</span>
                <div class="tip-content">
                    <span class="tip-category">${this.sanitize(tip.category)}</span>
                    <p class="tip-text">${this.sanitize(tip.tip)}</p>
                </div>
            </div>
        `;
    }

    calculateStreak() {
        if (this.progressHistory.length === 0) return 0;
        
        let streak = 0;
        const today = new Date();
        
        for (let i = 0; i < 30; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateStr = checkDate.toISOString().split('T')[0];
            
            const hasActivity = this.progressHistory.some(p => p.date === dateStr);
            if (hasActivity || i === 0) {
                streak++;
            } else {
                break;
            }
        }
        
        return streak;
    }

    updateRecentGoals() {
        const container = document.getElementById('recentGoalsList');
        const recentGoals = this.goals.filter(g => g.status === 'active').slice(0, 3);

        if (recentGoals.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>No active goals yet. Start by creating your first goal!</p>
                    <button class="btn btn-primary" onclick="app.navigateToSection('goals')">Create Goal</button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        recentGoals.forEach(goal => {
            const goalItem = document.createElement('div');
            goalItem.className = 'goal-item';
            goalItem.innerHTML = `
                <div class="goal-item-content">
                    <h4>${this.sanitize(goal.title)}</h4>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${goal.progress}%"></div>
                    </div>
                </div>
            `;
            container.appendChild(goalItem);
        });
    }

    updateSuggestedPaths() {
        const container = document.getElementById('suggestedPathsList');

        if (!this.currentUser) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>Complete your profile to get personalized suggestions!</p>
                    <button class="btn btn-secondary" onclick="app.navigateToSection('profile')">Complete Profile</button>
                </div>
            `;
            return;
        }

        const suggestions = [
            '🎯 Create a technical learning goal',
            '📈 Set a performance target',
            '👥 Plan to mentor someone',
        ];

        container.innerHTML = suggestions.map(s => `<p style="padding: 12px; border-left: 3px solid var(--primary-color); margin-bottom: 12px; background: var(--bg-secondary); border-radius: 6px;">${this.sanitize(s)}</p>`).join('');
    }

    // ==========================================
    // CAREER PATHS
    // ==========================================

    loadCareerPaths() {
        this.careerPaths = [
            {
                title: 'Technical Support Specialist',
                description: 'Deep dive into complex technical issues, work with APIs, and become the go-to expert for escalations.',
                tags: ['Technical', 'Problem Solving', 'APIs'],
                skills: ['API Troubleshooting', 'Log Analysis', 'Technical Writing']
            },
            {
                title: 'Support Team Lead',
                description: 'Guide a team of support advisors, manage workflows, and drive team performance.',
                tags: ['Leadership', 'Management', 'Coaching'],
                skills: ['People Management', 'Performance Analysis', 'Strategic Planning']
            },
            {
                title: 'Plus Support Specialist',
                description: 'Support enterprise merchants with complex requirements and high-value accounts.',
                tags: ['Enterprise', 'Plus', 'High Touch'],
                skills: ['Account Management', 'Business Strategy', 'Custom Solutions']
            },
            {
                title: 'Support Operations Analyst',
                description: 'Optimize processes, analyze metrics, and improve team efficiency through data.',
                tags: ['Operations', 'Data', 'Process'],
                skills: ['Data Analysis', 'Process Design', 'Automation']
            },
            {
                title: 'Product Support Partner',
                description: 'Bridge support and product teams, influence roadmaps with merchant insights.',
                tags: ['Product', 'Cross-Functional', 'Strategy'],
                skills: ['Product Knowledge', 'Stakeholder Management', 'User Research']
            },
            {
                title: 'Merchant Success Partner',
                description: 'Proactively help merchants grow their business and maximize Shopify value.',
                tags: ['Business Growth', 'Consulting', 'Success'],
                skills: ['Business Analysis', 'Consulting', 'Relationship Building']
            }
        ];
    }

    renderExplorePaths() {
        const container = document.getElementById('pathsGrid');
        container.innerHTML = '';

        this.careerPaths.forEach(path => {
            const pathCard = document.createElement('div');
            pathCard.className = 'path-card';
            pathCard.innerHTML = `
                <h4>${this.sanitize(path.title)}</h4>
                <p>${this.sanitize(path.description)}</p>
                <div style="margin: 16px 0;">
                    <strong style="font-size: 14px;">Key Skills:</strong>
                    <ul style="margin-top: 8px; padding-left: 20px; font-size: 14px;">
                        ${path.skills.map(skill => `<li style="margin-bottom: 4px; color: var(--text-secondary);">${this.sanitize(skill)}</li>`).join('')}
                    </ul>
                </div>
                <div class="path-tags">
                    ${path.tags.map(tag => `<span class="path-tag">${this.sanitize(tag)}</span>`).join('')}
                </div>
                <button class="btn btn-primary" style="margin-top: 16px; width: 100%;" onclick="app.explorePathDetails('${this.sanitize(path.title)}')">
                    Learn More
                </button>
            `;
            container.appendChild(pathCard);
        });
    }

    explorePathDetails(pathTitle) {
        this.showNotification(`More details about ${pathTitle} coming soon! This will show required skills, timeline, and current openings.`, 'info', 4000);
    }

    // ==========================================
    // JOB OPPORTUNITIES
    // ==========================================

    async loadJobOpportunities() {
        const container = document.getElementById('opportunitiesContainer');
        container.innerHTML = `
            <div class="loading-state">
                <div class="spinner"></div>
                <p>Loading opportunities from Shopify's internal job board...</p>
            </div>
        `;

        setTimeout(() => {
            this.displayJobOpportunities();
        }, 1500);
    }

    displayJobOpportunities() {
        const container = document.getElementById('opportunitiesContainer');
        
        const jobs = [
            {
                title: 'Senior Support Advisor - Payments',
                department: 'Support',
                location: 'Remote',
                type: 'Full-time',
                description: 'We\'re looking for experienced support advisors to join our Payments team and help merchants navigate complex payment scenarios.',
                posted: '2 days ago',
                url: 'https://app.ashbyhq.com/internal/job-board'
            },
            {
                title: 'Support Operations Specialist',
                department: 'Operations',
                location: 'Toronto, ON',
                type: 'Full-time',
                description: 'Drive operational excellence and process improvements across our global support organization.',
                posted: '1 week ago',
                url: 'https://app.ashbyhq.com/internal/job-board'
            },
            {
                title: 'Technical Support Engineer',
                department: 'Support',
                location: 'Remote',
                type: 'Full-time',
                description: 'Join our technical support team to solve complex API and integration challenges for merchants.',
                posted: '3 days ago',
                url: 'https://app.ashbyhq.com/internal/job-board'
            },
            {
                title: 'Support Team Lead',
                department: 'Support',
                location: 'Ottawa, ON',
                type: 'Full-time',
                description: 'Lead a team of support advisors while continuing to deliver exceptional merchant experiences.',
                posted: '5 days ago',
                url: 'https://app.ashbyhq.com/internal/job-board'
            }
        ];

        container.innerHTML = '';
        
        if (jobs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">💼</div>
                    <h3>No opportunities found</h3>
                    <p>Check back later or adjust your filters.</p>
                </div>
            `;
            return;
        }

        jobs.forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'job-card';
            jobCard.innerHTML = `
                <h4>${this.sanitize(job.title)}</h4>
                <div class="job-meta">
                    <span>📍 ${this.sanitize(job.location)}</span>
                    <span>🏢 ${this.sanitize(job.department)}</span>
                    <span>⏰ ${this.sanitize(job.posted)}</span>
                </div>
                <p class="job-description">${this.sanitize(job.description)}</p>
                <div class="job-actions">
                    <a href="${this.sanitize(job.url)}" target="_blank" class="btn btn-primary">View on Ashby</a>
                    <button class="btn btn-secondary" onclick="app.saveJob('${this.sanitize(job.title)}')">Save for Later</button>
                </div>
            `;
            container.appendChild(jobCard);
        });

        const note = document.createElement('div');
        note.className = 'card';
        note.style.background = 'var(--bg-secondary)';
        note.style.marginTop = '24px';
        note.innerHTML = `
            <p style="margin: 0; color: var(--text-secondary);">
                <strong>Note:</strong> These are sample opportunities. The full version will integrate with 
                <a href="https://app.ashbyhq.com/internal/job-board" target="_blank" style="color: var(--primary-color);">Shopify's internal job board</a> 
                to display live postings.
            </p>
        `;
        container.appendChild(note);
    }

    saveJob(jobTitle) {
        this.showNotification(`"${jobTitle}" saved to your opportunities list!`, 'success');
    }

    // ==========================================
    // PROGRESS & REFLECTIONS
    // ==========================================

    renderProgress() {
        this.renderProgressSummary();
        this.renderMilestones();
        this.renderReflections();
        this.renderProgressTimeline();
    }

    renderProgressSummary() {
        const container = document.getElementById('progressSummary');
        const total = this.goals.length;
        const active = this.goals.filter(g => g.status === 'active').length;
        const completed = this.goals.filter(g => g.status === 'completed').length;
        
        if (total === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Create some goals to see your progress summary!</p>';
            return;
        }

        const categories = {};
        this.goals.forEach(goal => {
            if (!categories[goal.category]) {
                categories[goal.category] = { total: 0, completed: 0, avgProgress: 0 };
            }
            categories[goal.category].total++;
            if (goal.status === 'completed') {
                categories[goal.category].completed++;
            }
            categories[goal.category].avgProgress += goal.progress;
        });

        Object.keys(categories).forEach(cat => {
            categories[cat].avgProgress = Math.round(categories[cat].avgProgress / categories[cat].total);
        });

        container.innerHTML = `
            <div style="margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span><strong>Overall Progress</strong></span>
                    <span>${Math.round((completed / total) * 100)}%</span>
                </div>
                <div class="progress-bar" style="height: 12px;">
                    <div class="progress-fill" style="width: ${(completed / total) * 100}%"></div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; margin-top: 24px;">
                ${Object.keys(categories).map(cat => `
                    <div style="padding: 16px; background: var(--bg-secondary); border-radius: var(--radius-md);">
                        <h4 style="font-size: 14px; margin-bottom: 8px;">${this.sanitize(this.getCategoryLabel(cat))}</h4>
                        <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 8px;">
                            ${categories[cat].completed} of ${categories[cat].total} completed
                        </p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${categories[cat].avgProgress}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderMilestones() {
        const container = document.getElementById('milestonesList');
        const milestones = this.goals
            .filter(g => g.status === 'completed')
            .map(g => ({
                title: g.title,
                date: g.completedAt || g.createdAt,
                category: g.category
            }));

        if (milestones.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Complete goals to see your milestones here!</p>';
            return;
        }

        container.innerHTML = milestones.map(m => `
            <div style="padding: 16px; border-left: 4px solid var(--success-color); background: var(--bg-secondary); border-radius: 8px; margin-bottom: 12px;">
                <h4 style="margin-bottom: 4px;">✅ ${this.sanitize(m.title)}</h4>
                <p style="font-size: 14px; color: var(--text-secondary);">
                    ${new Date(m.date).toLocaleDateString()} • ${this.sanitize(this.getCategoryLabel(m.category))}
                </p>
            </div>
        `).join('');
    }

    renderReflections() {
        const container = document.getElementById('reflectionsList');

        if (this.reflections.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary); margin-top: 16px;">No reflections yet. Click "Add Reflection" to document your learning journey!</p>';
            return;
        }

        const sortedReflections = [...this.reflections].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );

        container.innerHTML = sortedReflections.map(r => `
            <div class="card reflection-card" style="margin-top: 16px;">
                <div class="reflection-header">
                    <h4>${this.sanitize(r.title)}</h4>
                    <button class="btn btn-secondary btn-sm btn-danger-text" onclick="app.deleteReflection('${r.id}')">×</button>
                </div>
                <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 12px;">
                    ${new Date(r.date).toLocaleDateString()}
                </p>
                <p style="color: var(--text-secondary);">${this.sanitize(r.content)}</p>
            </div>
        `).join('');
    }

    deleteReflection(reflectionId) {
        this.showConfirm(
            'Delete Reflection',
            'Are you sure you want to delete this reflection?',
            () => {
                this.reflections = this.reflections.filter(r => r.id !== reflectionId);
                this.saveReflections();
                this.renderReflections();
                this.showNotification('Reflection deleted', 'info');
            }
        );
    }

    renderProgressTimeline() {
        const container = document.getElementById('progressTimeline');
        if (!container) return;

        if (this.progressHistory.length < 2) {
            container.innerHTML = '<p style="color: var(--text-secondary);">Progress timeline will appear after a few days of activity.</p>';
            return;
        }

        const recent = this.progressHistory.slice(-14);
        const maxProgress = Math.max(...recent.map(p => p.avgProgress), 100);

        container.innerHTML = `
            <div class="timeline-chart">
                ${recent.map((entry, i) => `
                    <div class="timeline-bar" title="${entry.date}: ${entry.avgProgress}% progress">
                        <div class="bar-fill" style="height: ${(entry.avgProgress / maxProgress) * 100}%"></div>
                        <span class="bar-label">${new Date(entry.date).getDate()}</span>
                    </div>
                `).join('')}
            </div>
            <p class="timeline-caption">Goal progress over the last ${recent.length} days</p>
        `;
    }
}

// ==========================================
// GLOBAL FUNCTIONS (for onclick handlers)
// ==========================================

function navigateTo(section) {
    app.navigateToSection(section);
}

function closeGoalModal() {
    app.closeGoalModal();
}

function closeHelpModal() {
    app.closeHelpModal();
}

function closeGuideModal() {
    app.closeGuideModal();
}

function closeReflectionModal() {
    app.closeReflectionModal();
}

function closeMilestoneModal() {
    app.closeMilestoneModal();
}

function addMilestone() {
    const goalId = document.getElementById('milestoneForm').dataset.goalId;
    app.addMilestone(goalId);
}

function closeConfirmModal() {
    app.closeConfirmModal();
}

function closePromptModal() {
    app.closePromptModal();
}

function closeSkillAssessmentModal() {
    app.closeSkillAssessmentModal();
}

function closeLearningModal() {
    app.closeLearningModal();
}

function closeStrategiesModal() {
    app.closeStrategiesModal();
}

function closeCoachyGoalModal() {
    app.closeCoachyGoalModal();
}

function closeCoachyTipsModal() {
    app.closeCoachyTipsModal();
}

function closePlaybookModal() {
    app.closePlaybookModal();
}

// ==========================================
// INITIALIZE APP
// ==========================================

let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new DevCompass();
});

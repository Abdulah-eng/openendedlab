// ============================================
// Task List Management Application
// Dual Mode: Zen (Minimalist) & Power (Engaging)
// ============================================

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.currentMode = 'zen'; // 'zen' or 'power'
        this.gamification = {
            points: 0,
            streak: 0,
            level: 1,
            completed: 0,
            lastCompletedDate: null
        };
        
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.render();
        this.updateGamificationDisplay();
        this.checkStreak();
    }

    // ============================================
    // Mode Switching
    // ============================================
    setupEventListeners() {
        const modeToggle = document.getElementById('modeToggle');
        const taskForm = document.getElementById('taskForm');
        const taskInput = document.getElementById('taskInput');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const clearCompleted = document.getElementById('clearCompleted');
        const clearAll = document.getElementById('clearAll');

        modeToggle.addEventListener('click', () => this.toggleMode());
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask(taskInput.value.trim());
            taskInput.value = '';
        });

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.render();
            });
        });

        clearCompleted.addEventListener('click', () => this.clearCompleted());
        clearAll.addEventListener('click', () => this.clearAll());
    }

    toggleMode() {
        this.currentMode = this.currentMode === 'zen' ? 'power' : 'zen';
        const container = document.getElementById('appContainer');
        const modeLabel = document.getElementById('modeLabel');
        
        container.classList.remove('zen-mode', 'power-mode');
        container.classList.add(`${this.currentMode}-mode`);
        modeLabel.textContent = this.currentMode === 'zen' ? 'Zen' : 'Power';
        
        this.saveToStorage();
    }

    // ============================================
    // Task Management
    // ============================================
    addTask(text) {
        if (!text) return;

        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.render();
        this.saveToStorage();
        
        // Power mode animation
        if (this.currentMode === 'power') {
            this.showAchievement('Task added! 🎯');
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        task.completed = !task.completed;
        
        if (task.completed) {
            this.handleTaskCompletion();
        } else {
            // Deduct points if uncompleting (only in power mode)
            if (this.currentMode === 'power') {
                this.gamification.points = Math.max(0, this.gamification.points - 5);
            }
        }

        this.render();
        this.updateGamificationDisplay();
        this.saveToStorage();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.render();
        this.saveToStorage();
    }

    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        this.tasks = this.tasks.filter(t => !t.completed);
        this.render();
        this.saveToStorage();
        
        if (this.currentMode === 'power' && completedCount > 0) {
            this.showAchievement(`Cleared ${completedCount} task${completedCount > 1 ? 's' : ''}! 🧹`);
        }
    }

    clearAll() {
        if (this.tasks.length === 0) return;
        
        if (confirm('Are you sure you want to clear all tasks?')) {
            this.tasks = [];
            this.render();
            this.saveToStorage();
            
            if (this.currentMode === 'power') {
                this.showAchievement('Fresh start! 🌟');
            }
        }
    }

    // ============================================
    // Gamification System
    // ============================================
    handleTaskCompletion() {
        if (this.currentMode !== 'power') return;

        // Award points
        const basePoints = 10;
        const bonusPoints = Math.floor(Math.random() * 5) + 1; // 1-5 bonus points
        this.gamification.points += basePoints + bonusPoints;
        this.gamification.completed += 1;

        // Check for level up
        const newLevel = Math.floor(this.gamification.points / 100) + 1;
        if (newLevel > this.gamification.level) {
            this.gamification.level = newLevel;
            this.showAchievement(`Level Up! 🚀 Level ${newLevel}`);
        } else {
            this.showAchievement(`+${basePoints + bonusPoints} points! ⭐`);
        }

        // Update streak
        this.updateStreak();
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastDate = this.gamification.lastCompletedDate 
            ? new Date(this.gamification.lastCompletedDate).toDateString()
            : null;

        if (lastDate === today) {
            // Already completed today, no streak change
            return;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (lastDate === yesterdayStr || lastDate === null) {
            // Continue or start streak
            this.gamification.streak += 1;
            this.gamification.lastCompletedDate = today;
        } else {
            // Streak broken, restart
            this.gamification.streak = 1;
            this.gamification.lastCompletedDate = today;
        }

        // Streak milestones
        if (this.gamification.streak > 0 && this.gamification.streak % 7 === 0) {
            this.showAchievement(`${this.gamification.streak} day streak! 🔥`);
        }
    }

    checkStreak() {
        if (this.currentMode !== 'power') return;

        const today = new Date().toDateString();
        const lastDate = this.gamification.lastCompletedDate 
            ? new Date(this.gamification.lastCompletedDate).toDateString()
            : null;

        if (lastDate && lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();

            if (lastDate !== yesterdayStr) {
                // Streak broken
                this.gamification.streak = 0;
            }
        }
    }

    showAchievement(message) {
        if (this.currentMode !== 'power') return;

        const badge = document.getElementById('achievementBadge');
        const text = document.getElementById('achievementText');
        
        text.textContent = message;
        badge.classList.add('show');

        setTimeout(() => {
            badge.classList.remove('show');
        }, 3000);
    }

    updateGamificationDisplay() {
        document.getElementById('pointsValue').textContent = this.gamification.points;
        document.getElementById('streakValue').textContent = this.gamification.streak;
        document.getElementById('levelValue').textContent = this.gamification.level;
        document.getElementById('completedValue').textContent = this.gamification.completed;
    }

    // ============================================
    // Rendering
    // ============================================
    render() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            taskList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        taskList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
        
        // Attach event listeners to new task items
        filteredTasks.forEach(task => {
            const checkbox = document.querySelector(`[data-task-id="${task.id}"] .task-checkbox`);
            const deleteBtn = document.querySelector(`[data-task-id="${task.id}"] .task-delete`);
            
            if (checkbox) {
                checkbox.addEventListener('click', () => this.toggleTask(task.id));
            }
            
            if (deleteBtn) {
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.deleteTask(task.id);
                });
            }
        });
    }

    createTaskHTML(task) {
        return `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}"></div>
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="task-delete" aria-label="Delete task">×</button>
            </li>
        `;
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'active':
                return this.tasks.filter(t => !t.completed);
            case 'completed':
                return this.tasks.filter(t => t.completed);
            default:
                return this.tasks;
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ============================================
    // Local Storage
    // ============================================
    saveToStorage() {
        const data = {
            tasks: this.tasks,
            currentMode: this.currentMode,
            currentFilter: this.currentFilter,
            gamification: this.gamification
        };
        localStorage.setItem('taskManagerData', JSON.stringify(data));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('taskManagerData');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.tasks = data.tasks || [];
                this.currentMode = data.currentMode || 'zen';
                this.currentFilter = data.currentFilter || 'all';
                this.gamification = data.gamification || {
                    points: 0,
                    streak: 0,
                    level: 1,
                    completed: 0,
                    lastCompletedDate: null
                };
            } catch (e) {
                console.error('Error loading from storage:', e);
            }
        }
        
        // Apply saved mode
        const container = document.getElementById('appContainer');
        const modeLabel = document.getElementById('modeLabel');
        container.classList.remove('zen-mode', 'power-mode');
        container.classList.add(`${this.currentMode}-mode`);
        modeLabel.textContent = this.currentMode === 'zen' ? 'Zen' : 'Power';
    }
}

// ============================================
// Initialize Application
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});


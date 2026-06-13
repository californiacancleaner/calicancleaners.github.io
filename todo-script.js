// Todo App - Local Storage Functionality

// Initialize app
class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.storageKey = 'todoList';
        
        // Cache DOM elements
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
        this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
        this.deleteAllBtn = document.getElementById('deleteAllBtn');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        
        // Bind methods
        this.addTask = this.addTask.bind(this);
        this.render = this.render.bind(this);
        this.toggleTask = this.toggleTask.bind(this);
        this.deleteTask = this.deleteTask.bind(this);
        this.clearCompleted = this.clearCompleted.bind(this);
        this.deleteAll = this.deleteAll.bind(this);
        this.setFilter = this.setFilter.bind(this);
        
        // Initialize
        this.init();
    }

    init() {
        // Load tasks from local storage
        this.loadTasks();
        
        // Set up event listeners
        this.addTaskBtn.addEventListener('click', this.addTask);
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        
        this.clearCompletedBtn.addEventListener('click', this.clearCompleted);
        this.deleteAllBtn.addEventListener('click', this.deleteAll);
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.setFilter(btn.dataset.filter);
            });
        });
        
        // Initial render
        this.render();
    }

    // Load tasks from local storage
    loadTasks() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            try {
                this.tasks = JSON.parse(stored);
            } catch (error) {
                console.error('Error loading tasks:', error);
                this.tasks = [];
            }
        }
    }

    // Save tasks to local storage
    saveTasks() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            alert('Failed to save tasks. Your browser storage might be full.');
        }
    }

    // Add a new task
    addTask() {
        const text = this.taskInput.value.trim();
        const priority = this.prioritySelect.value;

        if (text === '') {
            this.taskInput.focus();
            return;
        }

        const task = {
            id: Date.now(),
            text: text,
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();

        // Clear input
        this.taskInput.value = '';
        this.taskInput.focus();
        this.prioritySelect.value = 'medium';
    }

    // Toggle task completion
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    // Delete a task
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
    }

    // Clear completed tasks
    clearCompleted() {
        if (confirm('Are you sure you want to delete all completed tasks?')) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveTasks();
            this.render();
        }
    }

    // Delete all tasks
    deleteAll() {
        if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) {
            this.tasks = [];
            this.saveTasks();
            this.render();
        }
    }

    // Set filter
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active button
        this.filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });
        
        this.render();
    }

    // Filter tasks based on current filter
    getFilteredTasks() {
        return this.tasks.filter(task => {
            switch (this.currentFilter) {
                case 'pending':
                    return !task.completed;
                case 'completed':
                    return task.completed;
                case 'high':
                    return task.priority === 'high';
                case 'medium':
                    return task.priority === 'medium';
                case 'low':
                    return task.priority === 'low';
                case 'all':
                default:
                    return true;
            }
        });
    }

    // Format date
    formatDate(isoString) {
        const date = new Date(isoString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today at ' + date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }

    // Update statistics
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.pendingTasksEl.textContent = pending;
    }

    // Render tasks
    render() {
        const filteredTasks = this.getFilteredTasks();

        // Clear task list
        this.taskList.innerHTML = '';

        // Show/hide empty state
        if (filteredTasks.length === 0) {
            this.emptyState.classList.add('show');
        } else {
            this.emptyState.classList.remove('show');
        }

        // Render tasks
        filteredTasks.forEach(task => {
            const taskEl = document.createElement('li');
            taskEl.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority`;
            
            const priorityLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
            
            taskEl.innerHTML = `
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    data-id="${task.id}"
                >
                <div class="task-content">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-meta">
                        <span class="priority-badge ${task.priority}">${priorityLabel}</span>
                        <span class="task-date">${this.formatDate(task.createdAt)}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn edit" title="Edit task" data-id="${task.id}">✏️</button>
                    <button class="task-btn delete" title="Delete task" data-id="${task.id}">🗑️</button>
                </div>
            `;

            // Add event listeners
            const checkbox = taskEl.querySelector('.task-checkbox');
            checkbox.addEventListener('change', () => {
                this.toggleTask(task.id);
            });

            const deleteBtn = taskEl.querySelector('.task-btn.delete');
            deleteBtn.addEventListener('click', () => {
                this.deleteTask(task.id);
            });

            const editBtn = taskEl.querySelector('.task-btn.edit');
            editBtn.addEventListener('click', () => {
                this.editTask(task.id);
            });

            this.taskList.appendChild(taskEl);
        });

        // Update statistics
        this.updateStats();
    }

    // Edit task
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const newText = prompt('Edit your task:', task.text);
            if (newText !== null && newText.trim() !== '') {
                task.text = newText.trim();
                this.saveTasks();
                this.render();
            }
        }
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
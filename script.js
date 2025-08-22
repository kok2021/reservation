// Application TeamTasks - Gestion de tâches d'équipe
class TeamTasks {
    constructor() {
        this.tasks = [];
        this.currentEditId = null;
        this.taskToDelete = null;
        this.filters = {
            status: 'all',
            priority: 'all',
            assignee: '',
            date: 'all'
        };
        
        this.init();
    }

    // Initialisation de l'application
    init() {
        this.loadTasks();
        this.setupEventListeners();
        this.renderTasks();
        this.updateStats();
        this.loadSampleData();
    }

    // Configuration des écouteurs d'événements
    setupEventListeners() {
        // Formulaire d'ajout/modification de tâche
        const taskForm = document.getElementById('taskForm');
        if (taskForm) {
        taskForm.addEventListener('submit', (e) => this.handleTaskSubmit(e));
        }

        // Bouton d'annulation d'édition
        const cancelEditBtn = document.getElementById('cancelEdit');
        if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', () => this.cancelEdit());
        }

        // Filtres
        const statusFilter = document.getElementById('statusFilter');
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
            this.filters.status = e.target.value;
            this.renderTasks();
        });
        }

        const priorityFilter = document.getElementById('priorityFilter');
        if (priorityFilter) {
            priorityFilter.addEventListener('change', (e) => {
            this.filters.priority = e.target.value;
            this.renderTasks();
        });
        }

        const assigneeFilter = document.getElementById('assigneeFilter');
        if (assigneeFilter) {
            assigneeFilter.addEventListener('input', (e) => {
            this.filters.assignee = e.target.value.toLowerCase();
            this.renderTasks();
        });
        }

        const dateFilter = document.getElementById('dateFilter');
        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
            this.filters.date = e.target.value;
            this.renderTasks();
        });
        }

        // Modal de suppression
        const confirmDelete = document.getElementById('confirmDelete');
        if (confirmDelete) {
            confirmDelete.addEventListener('click', () => {
            this.deleteTask(this.taskToDelete);
            this.closeModal();
        });
        }

        const cancelDelete = document.getElementById('cancelDelete');
        if (cancelDelete) {
            cancelDelete.addEventListener('click', () => {
            this.closeModal();
        });
        }

        // Fermer la modal en cliquant à l'extérieur
        const deleteModal = document.getElementById('deleteModal');
        if (deleteModal) {
            deleteModal.addEventListener('click', (e) => {
            if (e.target.id === 'deleteModal') {
                this.closeModal();
            }
        });
        }
    }

    // Gestion de la soumission du formulaire
    handleTaskSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const isEditing = !!this.currentEditId;
        const taskData = {
            title: formData.get('title').trim(),
            description: formData.get('description').trim(),
            priority: formData.get('priority'),
            deadline: formData.get('deadline'),
            assignee: formData.get('assignee').trim(),
            status: 'à faire',
            createdAt: new Date().toISOString(),
            id: this.currentEditId || this.generateId()
        };

        if (!taskData.title) {
            this.showNotification('Le titre est obligatoire', 'error');
            return;
        }

        if (isEditing) {
            // Modification d'une tâche existante
            this.updateTask(taskData);
            this.currentEditId = null;
            const cancelEditBtn = document.getElementById('cancelEdit');
            if (cancelEditBtn) {
                cancelEditBtn.style.display = 'none';
            }
            const submitBtn = e.target.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> Ajouter la tâche';
            }
            this.showNotification('Tâche modifiée avec succès !', 'success');
        } else {
            // Ajout d'une nouvelle tâche
            this.addTask(taskData);
            this.showNotification('Tâche ajoutée avec succès !', 'success');
        }

        // Réinitialiser le formulaire
        e.target.reset();
        
        // Faire défiler vers la nouvelle tâche si c'est un ajout
        if (!isEditing) {
            this.scrollToNewTask(taskData.id);
        }
    }

    // Faire défiler vers une nouvelle tâche
    scrollToNewTask(taskId) {
        // Attendre que le DOM soit mis à jour
        setTimeout(() => {
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskElement) {
                // Ajouter une classe temporaire pour l'animation
                taskElement.classList.add('new-task-highlight');
                
                // Faire défiler vers la tâche
                taskElement.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                
                // Supprimer la classe de surbrillance après l'animation
                setTimeout(() => {
                    taskElement.classList.remove('new-task-highlight');
                }, 2000);
            }
        }, 100);
    }

    // Ajouter une nouvelle tâche
    addTask(taskData) {
        console.log('🔍 Debug: Ajout de tâche:', taskData);
        console.log('🔍 Debug: Nombre de tâches avant ajout:', this.tasks.length);
        
        this.tasks.push(taskData);
        
        console.log('🔍 Debug: Nombre de tâches après ajout:', this.tasks.length);
        console.log('🔍 Debug: Tâches actuelles:', this.tasks);
        
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        
        console.log('🔍 Debug: Rendu et stats mis à jour');
    }

    // Modifier une tâche existante
    updateTask(taskData) {
        const index = this.tasks.findIndex(task => task.id === taskData.id);
        if (index !== -1) {
            this.tasks[index] = { ...this.tasks[index], ...taskData };
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    // Supprimer une tâche
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.showNotification('Tâche supprimée avec succès !', 'success');
    }

    // Éditer une tâche
    editTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            this.currentEditId = taskId;

        // Remplir le formulaire avec les données de la tâche
            const form = document.getElementById('taskForm');
            if (form) {
                form.querySelector('#taskTitle').value = task.title;
                form.querySelector('#taskDescription').value = task.description;
                form.querySelector('#taskPriority').value = task.priority;
                form.querySelector('#taskDeadline').value = task.deadline;
                form.querySelector('#taskAssignee').value = task.assignee;
                
                // Changer le bouton de soumission
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> Modifier la tâche';
                }
                
                // Afficher le bouton d'annulation
                const cancelEditBtn = document.getElementById('cancelEdit');
                if (cancelEditBtn) {
                    cancelEditBtn.style.display = 'inline-block';
                }
            }
        }
    }

    // Annuler l'édition
    cancelEdit() {
        this.currentEditId = null;
        const form = document.getElementById('taskForm');
        if (form) {
            form.reset();
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> Ajouter la tâche';
            }
        }
        
        const cancelEditBtn = document.getElementById('cancelEdit');
        if (cancelEditBtn) {
            cancelEditBtn.style.display = 'none';
        }
    }

    // Changer le statut d'une tâche
    changeTaskStatus(taskId, newStatus) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    // Obtenir les tâches filtrées
    getFilteredTasks() {
        let filtered = [...this.tasks];

            // Filtre par statut
        if (this.filters.status !== 'all') {
            filtered = filtered.filter(task => task.status === this.filters.status);
            }

            // Filtre par priorité
        if (this.filters.priority !== 'all') {
            filtered = filtered.filter(task => task.priority === this.filters.priority);
            }

            // Filtre par assigné
        if (this.filters.assignee) {
            filtered = filtered.filter(task => 
                task.assignee.toLowerCase().includes(this.filters.assignee)
            );
            }

            // Filtre par date
        if (this.filters.date !== 'all') {
                const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            filtered = filtered.filter(task => {
                if (!task.deadline) return true;
                
                const deadline = new Date(task.deadline);
                deadline.setHours(0, 0, 0, 0);

                switch (this.filters.date) {
                    case 'today':
                        return deadline.getTime() === today.getTime();
                    case 'week':
                        const weekEnd = new Date(today);
                        weekEnd.setDate(today.getDate() + 7);
                        return deadline >= today && deadline <= weekEnd;
                    case 'overdue':
                        return deadline < today && task.status !== 'terminé';
                    default:
                        return true;
                }
            });
        }

        return filtered;
    }

    // Afficher les tâches
    renderTasks() {
        console.log('🔍 Debug: renderTasks() appelée');
        console.log('🔍 Debug: this.tasks:', this.tasks);
        
        const tasksList = document.getElementById('tasksList');
        const noTasks = document.getElementById('noTasks');
        
        console.log('🔍 Debug: tasksList element:', tasksList);
        console.log('🔍 Debug: noTasks element:', noTasks);
        
        if (!tasksList) {
            console.error('❌ Debug: tasksList non trouvé !');
            return;
        }
        
        const filteredTasks = this.getFilteredTasks();
        console.log('🔍 Debug: Tâches filtrées:', filteredTasks);

        if (filteredTasks.length === 0) {
            console.log('🔍 Debug: Aucune tâche filtrée, affichage du message "aucune tâche"');
            tasksList.innerHTML = '';
            if (noTasks) {
                noTasks.style.display = 'block';
            }
        } else {
            console.log('🔍 Debug: Affichage de', filteredTasks.length, 'tâches');
            if (noTasks) {
                noTasks.style.display = 'none';
            }
            const htmlContent = filteredTasks.map(task => this.createTaskHTML(task)).join('');
            console.log('🔍 Debug: HTML généré:', htmlContent.substring(0, 200) + '...');
            tasksList.innerHTML = htmlContent;
        }
    }

    // Afficher le tableau de bord des tâches
    showTasksDashboard() {
        const dashboardHTML = this.createTasksDashboardHTML();
        
        // Créer ou mettre à jour le tableau de bord
        let dashboardContainer = document.getElementById('tasksDashboard');
        if (!dashboardContainer) {
            dashboardContainer = document.createElement('div');
            dashboardContainer.id = 'tasksDashboard';
            dashboardContainer.className = 'tasks-dashboard';
            document.querySelector('.tasks-section').appendChild(dashboardContainer);
        }
        
        dashboardContainer.innerHTML = dashboardHTML;
        dashboardContainer.style.display = 'block';
        
        // Masquer la liste normale
        const tasksList = document.getElementById('tasksList');
        if (tasksList) {
            tasksList.style.display = 'none';
        }
        
        // Masquer le message "aucune tâche"
        const noTasks = document.getElementById('noTasks');
        if (noTasks) {
            noTasks.style.display = 'none';
        }
        
        // Ajouter les écouteurs d'événements pour le tableau de bord
        this.setupDashboardEventListeners();
    }

    // Créer le HTML du tableau de bord
    createTasksDashboardHTML() {
        const allTasks = [...this.tasks];
        const totalTasks = allTasks.length;
        const pendingTasks = allTasks.filter(task => task.status === 'à faire').length;
        const inProgressTasks = allTasks.filter(task => task.status === 'en cours').length;
        const completedTasks = allTasks.filter(task => task.status === 'terminé').length;
        const overdueTasks = allTasks.filter(task => 
            task.deadline && new Date(task.deadline) < new Date() && task.status !== 'terminé'
        ).length;

        return `
            <div class="dashboard-header">
                <h3><i class="fas fa-table"></i> Tableau de Bord des Tâches</h3>
                <div class="dashboard-controls">
                    <button onclick="teamTasks.hideTasksDashboard()" class="btn btn-secondary btn-sm">
                        <i class="fas fa-eye-slash"></i> Masquer le Tableau
                    </button>
                    <button onclick="teamTasks.exportTasksToCSV()" class="btn btn-success btn-sm">
                        <i class="fas fa-download"></i> Exporter CSV
                    </button>
                </div>
            </div>
            
            <div class="dashboard-summary">
                <div class="summary-card total">
                    <i class="fas fa-tasks"></i>
                    <div class="summary-info">
                        <span class="summary-number">${totalTasks}</span>
                        <span class="summary-label">Total</span>
                    </div>
                </div>
                <div class="summary-card pending">
                    <i class="fas fa-clock"></i>
                    <div class="summary-info">
                        <span class="summary-number">${pendingTasks}</span>
                        <span class="summary-label">À faire</span>
                    </div>
                </div>
                <div class="summary-card in-progress">
                    <i class="fas fa-spinner"></i>
                    <div class="summary-info">
                        <span class="summary-number">${inProgressTasks}</span>
                        <span class="summary-label">En cours</span>
                    </div>
                </div>
                <div class="summary-card completed">
                    <i class="fas fa-check-circle"></i>
                    <div class="summary-info">
                        <span class="summary-number">${completedTasks}</span>
                        <span class="summary-label">Terminées</span>
                    </div>
                </div>
                <div class="summary-card overdue">
                    <i class="fas fa-exclamation-triangle"></i>
                    <div class="summary-info">
                        <span class="summary-number">${overdueTasks}</span>
                        <span class="summary-label">En retard</span>
                    </div>
                </div>
            </div>
            
            <div class="dashboard-filters">
                <div class="filter-group">
                    <label for="dashboardStatusFilter">Statut:</label>
                    <select id="dashboardStatusFilter" onchange="teamTasks.filterDashboard()">
                        <option value="all">Tous les statuts</option>
                        <option value="à faire">À faire</option>
                        <option value="en cours">En cours</option>
                        <option value="terminé">Terminé</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label for="dashboardPriorityFilter">Priorité:</label>
                    <select id="dashboardPriorityFilter" onchange="teamTasks.filterDashboard()">
                        <option value="all">Toutes les priorités</option>
                        <option value="basse">Basse</option>
                        <option value="moyenne">Moyenne</option>
                        <option value="haute">Haute</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label for="dashboardAssigneeFilter">Assigné à:</label>
                    <input type="text" id="dashboardAssigneeFilter" placeholder="Rechercher par nom..." oninput="teamTasks.filterDashboard()">
                </div>
                <div class="filter-group">
                    <label for="dashboardSearch">Recherche:</label>
                    <input type="text" id="dashboardSearch" placeholder="Rechercher dans le titre..." oninput="teamTasks.filterDashboard()">
                </div>
                <div class="filter-group">
                    <label for="dashboardSort">Trier par:</label>
                    <select id="dashboardSort" onchange="teamTasks.filterDashboard()">
                        <option value="createdAt-desc">Plus récentes</option>
                        <option value="createdAt-asc">Plus anciennes</option>
                        <option value="deadline-asc">Date limite ↑</option>
                        <option value="deadline-desc">Date limite ↓</option>
                        <option value="priority-desc">Priorité (Haute → Basse)</option>
                        <option value="priority-asc">Priorité (Basse → Haute)</option>
                        <option value="title-asc">Titre A-Z</option>
                        <option value="title-desc">Titre Z-A</option>
                    </select>
                </div>
            </div>
            
            <div class="dashboard-table-container">
                <table class="dashboard-table">
                    <thead>
                        <tr>
                            <th>Titre</th>
                            <th>Description</th>
                            <th>Priorité</th>
                            <th>Statut</th>
                            <th>Assigné à</th>
                            <th>Date limite</th>
                            <th>Créée le</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="dashboardTableBody">
                        ${this.createDashboardTableRows(allTasks)}
                    </tbody>
                </table>
            </div>
            
            <div class="dashboard-footer">
                <p>Affichage de <strong>${allTasks.length}</strong> tâches sur <strong>${totalTasks}</strong> au total</p>
            </div>
        `;
    }

    // Créer les lignes du tableau
    createDashboardTableRows(tasks) {
        if (tasks.length === 0) {
            return '<tr><td colspan="8" class="no-tasks-message">Aucune tâche trouvée</td></tr>';
        }
        
        return tasks.map(task => {
            const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'terminé';
            const overdueClass = isOverdue ? 'overdue-row' : '';
            const completedClass = task.status === 'terminé' ? 'completed-row' : '';
            
            return `
                <tr class="${overdueClass} ${completedClass}" data-task-id="${task.id}">
                    <td class="task-title-cell">
                        <strong>${this.escapeHtml(task.title)}</strong>
                        ${isOverdue ? '<span class="overdue-badge">En retard</span>' : ''}
                    </td>
                    <td class="task-description-cell">
                        ${task.description ? this.escapeHtml(task.description.substring(0, 100)) + (task.description.length > 100 ? '...' : '') : '<em>Aucune description</em>'}
                    </td>
                    <td class="task-priority-cell">
                        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    </td>
                    <td class="task-status-cell">
                        <span class="status-badge status-${task.status.replace(' ', '-')}">${task.status}</span>
                    </td>
                    <td class="task-assignee-cell">
                        ${task.assignee ? this.escapeHtml(task.assignee) : '<em>Non assigné</em>'}
                    </td>
                    <td class="task-deadline-cell">
                        ${task.deadline ? this.formatDate(task.deadline) : '<em>Aucune</em>'}
                    </td>
                    <td class="task-created-cell">
                        ${this.formatDate(task.createdAt)}
                    </td>
                    <td class="task-actions-cell">
                        <button onclick="teamTasks.editTask('${task.id}')" class="btn btn-secondary btn-sm" title="Modifier">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="teamTasks.showDeleteModal('${task.id}')" class="btn btn-danger btn-sm" title="Supprimer">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button onclick="teamTasks.toggleTaskStatus('${task.id}')" class="btn btn-info btn-sm" title="Changer statut">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Masquer le tableau de bord
    hideTasksDashboard() {
        const dashboardContainer = document.getElementById('tasksDashboard');
        if (dashboardContainer) {
            dashboardContainer.style.display = 'none';
        }
        
        // Réafficher la liste normale
        const tasksList = document.getElementById('tasksList');
        if (tasksList) {
            tasksList.style.display = 'block';
        }
        
        // Réafficher le message "aucune tâche" si nécessaire
        this.renderTasks();
    }

    // Filtrer le tableau de bord
    filterDashboard() {
        const statusFilter = document.getElementById('dashboardStatusFilter').value;
        const priorityFilter = document.getElementById('dashboardPriorityFilter').value;
        const assigneeFilter = document.getElementById('dashboardAssigneeFilter').value.toLowerCase();
        const searchFilter = document.getElementById('dashboardSearch').value.toLowerCase();
        const sortBy = document.getElementById('dashboardSort').value;
        
        let filteredTasks = [...this.tasks];
        
        // Filtre par statut
        if (statusFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => task.status === statusFilter);
        }
        
        // Filtre par priorité
        if (priorityFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => task.priority === priorityFilter);
        }
        
        // Filtre par assigné
        if (assigneeFilter) {
            filteredTasks = filteredTasks.filter(task => 
                task.assignee && task.assignee.toLowerCase().includes(assigneeFilter)
            );
        }
        
        // Filtre par recherche dans le titre
        if (searchFilter) {
            filteredTasks = filteredTasks.filter(task => 
                task.title.toLowerCase().includes(searchFilter) || 
                (task.description && task.description.toLowerCase().includes(searchFilter))
            );
        }
        
        // Tri
        filteredTasks.sort((a, b) => {
            switch (sortBy) {
                case 'createdAt-desc':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                case 'createdAt-asc':
                    return new Date(a.createdAt) - new Date(b.createdAt);
                case 'deadline-asc':
                    if (!a.deadline && !b.deadline) return 0;
                    if (!a.deadline) return 1;
                    if (!b.deadline) return -1;
                    return new Date(a.deadline) - new Date(b.deadline);
                case 'deadline-desc':
                    if (!a.deadline && !b.deadline) return 0;
                    if (!a.deadline) return 1;
                    if (!b.deadline) return -1;
                    return new Date(b.deadline) - new Date(a.deadline);
                case 'priority-desc':
                    const priorityOrder = { 'haute': 3, 'moyenne': 2, 'basse': 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'priority-asc':
                    const priorityOrderAsc = { 'haute': 3, 'moyenne': 2, 'basse': 1 };
                    return priorityOrderAsc[a.priority] - priorityOrderAsc[b.priority];
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'title-desc':
                    return b.title.localeCompare(a.title);
                default:
                    return 0;
            }
        });
        
        // Mettre à jour le tableau
        const tableBody = document.getElementById('dashboardTableBody');
        if (tableBody) {
            tableBody.innerHTML = this.createDashboardTableRows(filteredTasks);
        }
        
        // Mettre à jour le footer
        const footer = document.querySelector('.dashboard-footer p');
        if (footer) {
            footer.innerHTML = `Affichage de <strong>${filteredTasks.length}</strong> tâches sur <strong>${this.tasks.length}</strong> au total`;
        }
    }

    // Basculer le statut d'une tâche
    toggleTaskStatus(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            const statuses = ['à faire', 'en cours', 'terminé'];
            const currentIndex = statuses.indexOf(task.status);
            const nextIndex = (currentIndex + 1) % statuses.length;
            task.status = statuses[nextIndex];
            
            this.saveTasks();
            this.updateStats();
            this.filterDashboard(); // Rafraîchir le tableau de bord
            
            this.showNotification(`Statut de la tâche "${task.title}" changé vers "${task.status}"`, 'success');
        }
    }

    // Exporter les tâches en CSV
    exportTasksToCSV() {
        const headers = ['Titre', 'Description', 'Priorité', 'Statut', 'Assigné à', 'Date limite', 'Créée le'];
        const csvContent = [
            headers.join(','),
            ...this.tasks.map(task => [
                `"${task.title.replace(/"/g, '""')}"`,
                `"${(task.description || '').replace(/"/g, '""')}"`,
                task.priority,
                task.status,
                `"${(task.assignee || '').replace(/"/g, '""')}"`,
                task.deadline || '',
                task.createdAt
            ].join(','))
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `teamtasks_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('Export CSV réussi !', 'success');
    }

    // Configuration des écouteurs d'événements pour le tableau de bord
    setupDashboardEventListeners() {
        // Les écouteurs sont déjà configurés dans le HTML généré
        // Cette méthode peut être étendue pour des fonctionnalités supplémentaires
    }

    // Créer le HTML d'une tâche
    createTaskHTML(task) {
        const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'terminé';
        const overdueClass = isOverdue ? 'overdue' : '';
        const completedClass = task.status === 'terminé' ? 'completed' : '';

        return `
            <div class="task-item ${completedClass} ${overdueClass}" data-task-id="${task.id}">
                <div class="task-header">
                    <h4 class="task-title">${this.escapeHtml(task.title)}</h4>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                </div>
                
                ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
                
                <div class="task-meta">
                    ${task.assignee ? `
                        <div class="task-meta-item">
                            <i class="fas fa-user"></i>
                            <span>${this.escapeHtml(task.assignee)}</span>
                        </div>
                    ` : ''}
                    
                    ${task.deadline ? `
                        <div class="task-meta-item">
                            <i class="fas fa-calendar"></i>
                            <span>${this.formatDate(task.deadline)}</span>
                        </div>
                    ` : ''}
                    
                    <div class="task-meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${this.formatDate(task.createdAt)}</span>
                    </div>
                </div>
                
                <div class="task-actions">
                    <div class="task-status">
                        <select onchange="teamTasks.changeTaskStatus('${task.id}', this.value)">
                            <option value="à faire" ${task.status === 'à faire' ? 'selected' : ''}>À faire</option>
                            <option value="en cours" ${task.status === 'en cours' ? 'selected' : ''}>En cours</option>
                            <option value="terminé" ${task.status === 'terminé' ? 'selected' : ''}>Terminé</option>
                        </select>
                    </div>
                    
                    <button onclick="teamTasks.editTask('${task.id}')" class="btn btn-secondary btn-sm">
                        <i class="fas fa-edit"></i>
                    </button>
                    
                    <button onclick="teamTasks.showDeleteModal('${task.id}')" class="btn btn-danger btn-sm">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }

    // Mettre à jour les statistiques
    updateStats() {
        const totalTasks = this.tasks.length;
        const pendingTasks = this.tasks.filter(task => task.status === 'à faire').length;
        const inProgressTasks = this.tasks.filter(task => task.status === 'en cours').length;
        const completedTasks = this.tasks.filter(task => task.status === 'terminé').length;

        const totalElement = document.getElementById('totalTasks');
        if (totalElement) totalElement.textContent = totalTasks;
        
        const pendingElement = document.getElementById('pendingTasks');
        if (pendingElement) pendingElement.textContent = pendingTasks;
        
        const inProgressElement = document.getElementById('inProgressTasks');
        if (inProgressElement) inProgressElement.textContent = inProgressTasks;
        
        const completedElement = document.getElementById('completedTasks');
        if (completedElement) completedElement.textContent = completedTasks;
    }

    // Afficher la modal de suppression
    showDeleteModal(taskId) {
        this.taskToDelete = taskId;
        const modal = document.getElementById('deleteModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    // Fermer la modal
    closeModal() {
        const modal = document.getElementById('deleteModal');
        if (modal) {
            modal.style.display = 'none';
        }
        this.taskToDelete = null;
    }

    // Sauvegarder les tâches dans le localStorage
    saveTasks() {
        try {
        localStorage.setItem('teamTasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Erreur lors de la sauvegarde:', error);
        }
    }

    // Charger les tâches depuis le localStorage
    loadTasks() {
        try {
            const saved = localStorage.getItem('teamTasks');
            if (saved) {
                this.tasks = JSON.parse(saved);
            }
        } catch (error) {
            console.error('Erreur lors du chargement:', error);
            this.tasks = [];
        }
    }

    // Charger des données d'exemple
    loadSampleData() {
        if (this.tasks.length === 0) {
            const sampleTasks = [
                {
                    id: this.generateId(),
                    title: 'Bienvenue dans TeamTasks !',
                    description: 'Cette est une tâche d\'exemple. Vous pouvez la modifier, la supprimer ou en créer de nouvelles.',
                    priority: 'moyenne',
                    deadline: this.getDateInDays(7),
                    assignee: 'Votre équipe',
                    status: 'à faire',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Organiser une réunion d\'équipe',
                    description: 'Planifier et organiser la prochaine réunion d\'équipe hebdomadaire.',
                    priority: 'haute',
                    deadline: this.getDateInDays(2),
                    assignee: 'Chef de projet',
                    status: 'en cours',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Réviser la documentation',
                    description: 'Mettre à jour et réviser la documentation du projet.',
                    priority: 'basse',
                    deadline: this.getDateInDays(14),
                    assignee: 'Documentaliste',
                    status: 'terminé',
                    createdAt: new Date().toISOString()
                }
            ];
            
            this.tasks = sampleTasks;
            this.saveTasks();
        }
    }

    // Utilitaires
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    formatDate(dateString) {
        if (!dateString) return 'Non définie';
        try {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        } catch (error) {
            return 'Date invalide';
        }
    }

    getDateInDays(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.toISOString().split('T')[0];
    }

    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message, type = 'info') {
        // Créer une notification temporaire
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Styles pour la notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Supprimer la notification après 3 secondes
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Styles CSS pour les animations de notification
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Initialisation de l'application
let teamTasks;
document.addEventListener('DOMContentLoaded', () => {
    teamTasks = new TeamTasks();
});

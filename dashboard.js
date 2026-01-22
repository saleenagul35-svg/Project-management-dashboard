// // Project Management Dashboard - JavaScript
// document.addEventListener('DOMContentLoaded', function() {
//     // DOM Elements
//     const projectsContainer = document.getElementById('projects-container');
//     const addProjectBtn = document.getElementById('add-project-btn');
//     const projectForm = document.getElementById('project-form');
//     const addProjectModal = document.getElementById('add-project-modal');
//     const closeModalButtons = document.querySelectorAll('.close-modal');
//     const themeToggle = document.getElementById('theme-toggle');
//     const searchInput = document.getElementById('search-input');
//     const statusFilter = document.getElementById('status-filter');
//     const sortBy = document.getElementById('sort-by');
//     const currentYear = document.getElementById('current-year');

//     // Stats elements
//     const totalProjectsEl = document.getElementById('total-projects');
//     const completedProjectsEl = document.getElementById('completed-projects');
//     const inprogressProjectsEl = document.getElementById('inprogress-projects');
//     const overdueProjectsEl = document.getElementById('overdue-projects');
//     const progressFill = document.getElementById('progress-fill');
//     const progressPercentage = document.getElementById('progress-percentage');

//     // Set current year in footer
//     currentYear.textContent = new Date().getFullYear();

//     // Projects array (will be loaded from localStorage)
//     let projects = [];

//     // Initialize the app
//     function init() {
//         loadProjectsFromStorage();
//         renderProjects();
//         updateStats();

//         // Set default deadline to tomorrow
//         const tomorrow = new Date();
//         tomorrow.setDate(tomorrow.getDate() + 1);
//         document.getElementById('project-deadline').valueAsDate = tomorrow;
//     }

//     // Load projects from localStorage
//     function loadProjectsFromStorage() {
//         const storedProjects = localStorage.getItem('projectDashboard');
//         if (storedProjects) {
//             projects = JSON.parse(storedProjects);
//         }
//     }

//     // Save projects to localStorage
//     function saveProjectsToStorage() {
//         localStorage.setItem('projectDashboard', JSON.stringify(projects));
//     }

//     // Render projects to the DOM
//     function renderProjects() {
//         // Filter projects based on search and status filter
//         let filteredProjects = filterProjects();

//         // Sort projects based on selected sort option
//         filteredProjects = sortProjects(filteredProjects);

//         // Clear the projects container
//         projectsContainer.innerHTML = '';

//         // Check if there are no projects
//         if (filteredProjects.length === 0) {
//             const emptyState = document.createElement('div');
//             emptyState.className = 'empty-state';
//             emptyState.innerHTML = `
//                 <i class="fas fa-clipboard-list"></i>
//                 <h3>No projects found</h3>
//                 <p>Try adjusting your search or filter</p>
//             `;
//             projectsContainer.appendChild(emptyState);
//             return;
//         }

//         // Create and append project cards
//         filteredProjects.forEach(project => {
//             const projectCard = createProjectCard(project);
//             projectsContainer.appendChild(projectCard);
//         });
//     }

//     // Filter projects based on search input and status filter
//     function filterProjects() {
//         const searchTerm = searchInput.value.toLowerCase();
//         const statusValue = statusFilter.value;

//         return projects.filter(project => {
//             // Filter by search term
//             const matchesSearch = project.name.toLowerCase().includes(searchTerm) || 
//                                  project.description.toLowerCase().includes(searchTerm);

//             // Filter by status
//             const matchesStatus = statusValue === 'all' || project.status === statusValue;

//             return matchesSearch && matchesStatus;
//         });
//     }

//     // Sort projects based on selected sort option
//     function sortProjects(projectsArray) {
//         const sortValue = sortBy.value;

//         return [...projectsArray].sort((a, b) => {
//             switch(sortValue) {
//                 case 'deadline-asc':
//                     return new Date(a.deadline) - new Date(b.deadline);
//                 case 'deadline-desc':
//                     return new Date(b.deadline) - new Date(a.deadline);
//                 case 'priority':
//                     const priorityOrder = { 'urgent': 0, 'high': 1, 'medium': 2, 'low': 3 };
//                     return priorityOrder[a.priority] - priorityOrder[b.priority];
//                 case 'name':
//                     return a.name.localeCompare(b.name);
//                 default:
//                     return 0;
//             }
//         });
//     }

//     // Create a project card element
//     function createProjectCard(project) {
//         const card = document.createElement('div');
//         card.className = `project-card priority-${project.priority}`;

//         // Check if project is overdue
//         const today = new Date();
//         const deadline = new Date(project.deadline);
//         const isOverdue = deadline < today && project.status !== 'completed';

//         if (isOverdue) {
//             card.classList.add('overdue');
//         }

//         // Format the deadline for display
//         const formattedDeadline = formatDate(project.deadline);

//         // Status display text
//         const statusText = {
//             'todo': 'To Do',
//             'inprogress': 'In Progress',
//             'completed': 'Completed'
//         }[project.status];

//         card.innerHTML = `
//             <div class="project-header">
//                 <div>
//                     <h3 class="project-name">${project.name}</h3>
//                     <span class="project-priority priority-${project.priority}">${project.priority.toUpperCase()}</span>
//                 </div>
//             </div>

//             <p class="project-description">${project.description}</p>

//             <div class="project-meta">
//                 <div class="project-deadline">
//                     <i class="far fa-calendar-alt"></i>
//                     <span>Deadline: <strong>${formattedDeadline}</strong></span>
//                 </div>

//                 <div class="project-status">
//                     <i class="fas fa-chart-line"></i>
//                     <span>Status: <span class="status-badge status-${project.status}">${statusText}</span></span>
//                 </div>
//             </div>

//             <div class="project-actions">
//                 <button class="action-btn edit-btn" data-id="${project.id}">
//                     <i class="fas fa-edit"></i> Edit
//                 </button>
//                 <button class="action-btn delete-btn" data-id="${project.id}">
//                     <i class="fas fa-trash-alt"></i> Delete
//                 </button>
//             </div>
//         `;

//         // Add event listeners to action buttons
//         card.querySelector('.edit-btn').addEventListener('click', () => editProject(project.id));
//         card.querySelector('.delete-btn').addEventListener('click', () => deleteProject(project.id));

//         return card;
//     }

//     // Format date for display
//     function formatDate(dateString) {
//         const options = { year: 'numeric', month: 'short', day: 'numeric' };
//         return new Date(dateString).toLocaleDateString('en-US', options);
//     }

//     // Update dashboard statistics
//     function updateStats() {
//         const total = projects.length;
//         const completed = projects.filter(p => p.status === 'completed').length;
//         const inProgress = projects.filter(p => p.status === 'inprogress').length;

//         // Calculate overdue projects
//         const today = new Date();
//         const overdue = projects.filter(p => {
//             const deadline = new Date(p.deadline);
//             return deadline < today && p.status !== 'completed';
//         }).length;

//         // Update DOM elements
//         totalProjectsEl.textContent = total;
//         completedProjectsEl.textContent = completed;
//         inprogressProjectsEl.textContent = inProgress;
//         overdueProjectsEl.textContent = overdue;

//         // Calculate and update progress bar
//         const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
//         progressFill.style.width = `${progress}%`;
//         progressPercentage.textContent = `${progress}%`;
//     }

//     // Add a new project
//     function addProject(projectData) {
//         // Generate a unique ID
//         const id = Date.now().toString();

//         // Create new project object
//         const newProject = {
//             id: id,
//             name: projectData.name,
//             description: projectData.description || 'No description provided',
//             priority: projectData.priority,
//             deadline: projectData.deadline,
//             status: projectData.status,
//             createdAt: new Date().toISOString()
//         };

//         // Add to projects array
//         projects.unshift(newProject);

//         // Save to localStorage
//         saveProjectsToStorage();

//         // Re-render projects and update stats
//         renderProjects();
//         updateStats();

//         // Show success animation on the new card
//         setTimeout(() => {
//             const newCard = document.querySelector(`[data-id="${id}"]`)?.closest('.project-card');
//             if (newCard) {
//                 newCard.style.animation = 'cardFadeIn 0.5s';
//                 newCard.style.transform = 'scale(1.05)';
//                 setTimeout(() => {
//                     newCard.style.transform = 'scale(1)';
//                 }, 300);
//             }
//         }, 100);
//     }

//     // Edit a project
//     function editProject(projectId) {
//         const project = projects.find(p => p.id === projectId);
//         if (!project) return;

//         // Populate form with project data
//         document.getElementById('project-name').value = project.name;
//         document.getElementById('project-description').value = project.description;
//         document.getElementById('project-priority').value = project.priority;
//         document.getElementById('project-deadline').value = project.deadline;
//         document.getElementById('project-status').value = project.status;

//         // Change form to edit mode
//         projectForm.dataset.editId = projectId;
//         document.querySelector('.modal-header h2').textContent = 'Edit Project';
//         document.querySelector('.modal-body button[type="submit"]').textContent = 'Update Project';

//         // Show modal
//         addProjectModal.style.display = 'flex';
//     }

//     // Update an existing project
//     function updateProject(projectId, projectData) {
//         const projectIndex = projects.findIndex(p => p.id === projectId);
//         if (projectIndex === -1) return;

//         // Update project
//         projects[projectIndex] = {
//             ...projects[projectIndex],
//             name: projectData.name,
//             description: projectData.description || 'No description provided',
//             priority: projectData.priority,
//             deadline: projectData.deadline,
//             status: projectData.status
//         };

//         // Save to localStorage
//         saveProjectsToStorage();

//         // Re-render projects and update stats
//         renderProjects();
//         updateStats();
//     }

//     // Delete a project
//     function deleteProject(projectId) {
//         if (!confirm('Are you sure you want to delete this project?')) return;

//         // Find project index
//         const projectIndex = projects.findIndex(p => p.id === projectId);
//         if (projectIndex === -1) return;

//         // Get the card element for animation
//         const card = document.querySelector(`[data-id="${projectId}"]`)?.closest('.project-card');

//         // Animate card removal
//         if (card) {
//             card.style.transform = 'scale(0.9)';
//             card.style.opacity = '0';

//             setTimeout(() => {
//                 // Remove from projects array
//                 projects.splice(projectIndex, 1);

//                 // Save to localStorage
//                 saveProjectsToStorage();

//                 // Re-render projects and update stats
//                 renderProjects();
//                 updateStats();
//             }, 300);
//         } else {
//             // Fallback if card not found
//             projects.splice(projectIndex, 1);
//             saveProjectsToStorage();
//             renderProjects();
//             updateStats();
//         }
//     }

//     // Event Listeners

//     // Open add project modal
//     addProjectBtn.addEventListener('click', () => {
//         // Reset form
//         projectForm.reset();
//         delete projectForm.dataset.editId;

//         // Set default deadline to tomorrow
//         const tomorrow = new Date();
//         tomorrow.setDate(tomorrow.getDate() + 1);
//         document.getElementById('project-deadline').valueAsDate = tomorrow;

//         // Set default status to "todo"
//         document.getElementById('project-status').value = 'todo';

//         // Update modal title and button
//         document.querySelector('.modal-header h2').textContent = 'Add New Project';
//         document.querySelector('.modal-body button[type="submit"]').textContent = 'Add Project';

//         // Show modal
//         addProjectModal.style.display = 'flex';
//     });

//     // Close modal
//     closeModalButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             addProjectModal.style.display = 'none';
//         });
//     });

//     // Close modal when clicking outside
//     addProjectModal.addEventListener('click', (e) => {
//         if (e.target === addProjectModal) {
//             addProjectModal.style.display = 'none';
//         }
//     });

//     // Handle form submission
//     projectForm.addEventListener('submit', (e) => {
//         e.preventDefault();

//         // Get form data
//         const projectData = {
//             name: document.getElementById('project-name').value.trim(),
//             description: document.getElementById('project-description').value.trim(),
//             priority: document.getElementById('project-priority').value,
//             deadline: document.getElementById('project-deadline').value,
//             status: document.getElementById('project-status').value
//         };

//         // Validate form
//         if (!projectData.name) {
//             alert('Project name is required');
//             return;
//         }

//         // Check if we're editing or adding
//         const editId = projectForm.dataset.editId;

//         if (editId) {
//             // Update existing project
//             updateProject(editId, projectData);
//         } else {
//             // Add new project
//             addProject(projectData);
//         }

//         // Close modal
//         addProjectModal.style.display = 'none';
//     });

//     // Toggle dark/light theme
//     themeToggle.addEventListener('click', () => {
//         document.body.classList.toggle('dark-theme');

//         // Update button text and icon
//         const isDark = document.body.classList.contains('dark-theme');
//         themeToggle.innerHTML = isDark 
//             ? '<i class="fas fa-sun"></i> Light Mode' 
//             : '<i class="fas fa-moon"></i> Dark Mode';

//         // Save theme preference to localStorage
//         localStorage.setItem('projectDashboardTheme', isDark ? 'dark' : 'light');
//     });

//     // Load saved theme preference
//     const savedTheme = localStorage.getItem('projectDashboardTheme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-theme');
//         themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
//     }

//     // Real-time filtering and sorting
//     searchInput.addEventListener('input', renderProjects);
//     statusFilter.addEventListener('change', renderProjects);
//     sortBy.addEventListener('change', renderProjects);

//     // Initialize the app
//     init();
// });






document.addEventListener("DOMContentLoaded", function () {

    let totalProjects;
    let completedProjects;
    let inprogressProjects;
    let overdueProjects;
    let projectCard;
    let filteredArray;
    let progressFill = document.getElementById("progress-fill");
    let progressPercentage = document.getElementById("progress-percentage")
    let array = [];
    let projects_grid;
    let today = new Date();
    let end;
    let currentYear = document.getElementById("current-year");
    currentYear.textContent = new Date().getFullYear();



    const themeToggle = document.getElementById('theme-toggle');

    // Toggle dark/light theme
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');

        const isDark = document.body.classList.contains('dark-theme');
        themeToggle.innerHTML = isDark
            ? '<i class="fas fa-sun"></i> Light Mode'
            : '<i class="fas fa-moon"></i> Dark Mode';

        localStorage.setItem('projectDashboardTheme', isDark ? 'dark' : 'light');
    });

    const savedTheme = localStorage.getItem('projectDashboardTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    }

    // array of projects
    let projectsArray = JSON.parse(localStorage.getItem("projectArray")) || [];

    let addProjectBtn = document.getElementById("add-project-btn");
    addProjectBtn.addEventListener("click", function () {
        document.getElementById("add-project-modal").classList.remove("hide");
    });

    let project_form = document.getElementById("project-form");

    project_form.addEventListener("submit", function (event) {
        event.preventDefault();

        let inputs = document.querySelectorAll(".same");
        let projectsObject = {};

        inputs.forEach(element => {
            projectsObject[element.name] = element.value;
        });
        projectsObject.id = Date.now();
        projectsArray.push(projectsObject);
        localStorage.setItem("projectArray", JSON.stringify(projectsArray));
        array = JSON.parse(localStorage.getItem("projectArray")) || [];
        addingProjects(array);

        document.getElementById("add-project-modal").classList.add("hide");
        inputs.forEach(element => {
            element.value = "";
        });
    });

    let closeModal = document.querySelectorAll(".close-modal");
    closeModal.forEach(element =>
        element.addEventListener("click", function () {
            document.getElementById("add-project-modal").classList.add("hide");
        }));
    array = JSON.parse(localStorage.getItem("projectArray")) || [];
    // addingProjects
    function addingProjects(arr) {

        // ✅ FIX 1: prevent null


        projects_grid = document.getElementById("projects-container");
        projects_grid.innerHTML = "";

        arr.forEach(element => {
            projectCard = document.createElement("div");
            projectCard.classList.add("project-card");

            projectCard.dataset.id = element.id
            projectCard.innerHTML = `
                <div class="project-header">
                    <div>
                        <h3 class="project-name">${element.projectName}</h3>
                        <span class="project-priority priority-${element.projectPriority}">
                            ${element.projectPriority.toUpperCase()}
                        </span>
                    </div>
                </div>

                <p class="project-description">Description: ${element.projectDescription}</p>

                <div class="project-meta">
                    <div class="project-deadline">
                        <i class="far fa-calendar-alt"></i>
                        <span>Deadline: <strong>${element.projectDeadline}</strong></span>
                    </div>
                    <div class="project-status">
                        <i class="fas fa-chart-line"></i>
                        <span>Status:
                            <span class="status-badge status-${element.projectStatus}">
                                ${element.projectStatus}
                            </span>
                        </span>
                    </div>
                </div>
               
              
                 <button class="action-btn delete-btn" >
                     <i class="fas fa-trash-alt"></i> Delete
                 </button>
                
            `;
            end = new Date(element.projectDeadline);
            if (today > end && element.projectStatus !== "completed") {
                projectCard.classList.add("overdue");
            }
            projects_grid.appendChild(projectCard);
        });

        // ✅ FIX 2: call ONCE, outside loop
        upgradingCounting(array);

    }

    // upgradingCounting
    function upgradingCounting(arr) {

        totalProjects = document.getElementById("total-projects");
        let inprogressCount = 0;
        let completedCount = 0;
        let overdueCount = 0;
        totalProjects.textContent = arr.length;

        arr.forEach(element => {
            if (element.projectStatus === "inprogress") {
                inprogressCount++;
            } else if (element.projectStatus === "completed") {
                completedCount++;
            }
            end = new Date(element.projectDeadline);
            if (today > end && element.projectStatus !== "completed") {
                overdueCount++

            }

        });

        completedProjects = document.getElementById("completed-projects");
        completedProjects.textContent = completedCount;

        inprogressProjects = document.getElementById("inprogress-projects");
        inprogressProjects.textContent = inprogressCount;

        overdueProjects = document.getElementById("overdue-projects");
        overdueProjects.textContent = overdueCount;


        if (completedCount > 0) {
            progressFill.style.width = ((completedCount / array.length) * 100) + "%"
            progressPercentage.textContent = Math.floor((completedCount / array.length) * 100) + "%"
        } else {
            progressPercentage.textContent = "0%"
        }
    }

    addingProjects(array); // initial render
    // progressFill


    let searchInput = document.getElementById("search-input");
    searchInput.oninput = function (event) {

        let searchedValue = this.value.toLowerCase();
        console.log(searchedValue);
        if (searchedValue === "") {
            addingProjects(array);
            return;
        }
        else {
            filteredArray = array.filter((element) => {
                return element.projectName.toLowerCase().includes(searchedValue)
            })
            if (filteredArray.length > 0) {
                addingProjects(filteredArray);
            } else {
                projects_grid.innerHTML = `<div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>No projects yet</h3>
                <p>Add your first project to get started!</p>
            </div>`}
        }

    };
    // sorting status based
    let statusFilter = document.getElementById("status-filter");
    statusFilter.onchange = function () {
        let SatutsValue = this.value.toLowerCase();
        if (SatutsValue === "") {
            addingProjects(array);
            return;
        } else if (SatutsValue === "all") {
            addingProjects(array);
            return;
        }
        else {
            StatusArray = array.filter(element =>
                element.projectStatus.toLowerCase().includes(SatutsValue)
            )
            if (StatusArray.length > 0) {
                addingProjects(StatusArray);
            } else {
                projects_grid.innerHTML = `<div class="empty-state">
                <i class="fas fa-clipboard-list"></i>
                <h3>No projects Found</h3>
                
            </div>`}
        }
    }
    // sorting deadline based 
    let sortBy = document.getElementById("sort-by");
    sortBy.addEventListener("change", function () {
       
        let SortValue = this.value.toLowerCase();
        if (SortValue === "deadlineasc") {
            array = array.sort(function (a, b) {
               
                return new Date(a.projectDeadline) - new Date(b.projectDeadline);
            })
            addingProjects(array);
        }
        if(SortValue==="deadlinedesc"){
            array = array.sort(function(a,b){
                return new Date(b.projectDeadline)-new Date(a.projectDeadline)
            })
            addingProjects(array)
        }
    })
    // delete function



    projects_grid.addEventListener("click", function (e) {
        if (e.target.classList.contains("delete-btn")) {
            let deletingCard = e.target.closest(".project-card");
            let id = Number(deletingCard.dataset.id);
            array = array.filter(e =>
                e.id !== id
            )
            addingProjects(array)
            projectsArray = array;
            localStorage.setItem("projectArray", JSON.stringify(projectsArray));
        }
    })



});





// --- 1. MODO OSCURO / CLARO ---
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');

function initTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
        themeIcon.className = 'fa-solid fa-sun';
        themeText.textContent = 'Modo Claro';
    }
}
initTheme();

themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    themeText.textContent = isDark ? 'Modo Claro' : 'Modo Oscuro';
    updateChartTheme();
});

// --- 2. GESTOR DE TAREAS (INTERACTIVIDAD JS) ---
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const pendingTasksCount = document.getElementById('pendingTasksCount');
const completedTasksCount = document.getElementById('completedTasksCount');

let tasks = [
    { id: 1, text: 'Diseñar mockup de la interfaz', completed: true },
    { id: 2, text: 'Implementar código JavaScript', completed: false },
    { id: 3, text: 'Revisar responsividad CSS', completed: false }
];

function renderTasks() {
    taskList.innerHTML = '';
    let pending = 0;
    let completed = 0;

    tasks.forEach(task => {
        if (task.completed) completed++; else pending++;

        const li = document.createElement('li');
        li.className = `flex items-center justify-between p-3 rounded-xl border text-sm transition ${
            task.completed 
                ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-400 line-through' 
                : 'bg-white dark:bg-slate-700/40 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200'
        }`;

        li.innerHTML = `
            <div class="flex items-center gap-3 overflow-hidden">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-600 cursor-pointer">
                <span class="truncate">${escapeHtml(task.text)}</span>
            </div>
            <button onclick="deleteTask(${task.id})" class="text-slate-400 hover:text-red-500 transition px-1">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        taskList.appendChild(li);
    });

    pendingTasksCount.textContent = pending;
    completedTasksCount.textContent = `${completed} completadas`;
}

function addTask(text) {
    const newTask = { id: Date.now(), text, completed: false };
    tasks.push(newTask);
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

document.getElementById('clearCompleted').addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    renderTasks();
});

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (text) {
        addTask(text);
        taskInput.value = '';
    }
});

function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

// Inicializar render de tareas
renderTasks();

// --- 3. GRÁFICO DINÁMICO (CHART.JS) ---
const ctx = document.getElementById('activityChart').getContext('2d');

let chartData = [12, 19, 15, 25, 22, 30, 28];

const chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
        datasets: [{
            label: 'Productividad',
            data: chartData,
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#6366f1',
            pointRadius: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#94a3b8' }
            },
            y: {
                grid: { color: 'rgba(148, 163, 184, 0.1)' },
                ticks: { color: '#94a3b8' }
            }
        }
    }
});

document.getElementById('randomizeChart').addEventListener('click', () => {
    chart.data.datasets[0].data = Array.from({ length: 7 }, () => Math.floor(Math.random() * 30) + 5);
    chart.update();
});

function updateChartTheme() {
    chart.update();
}
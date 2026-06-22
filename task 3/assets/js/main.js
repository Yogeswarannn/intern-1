// JavaScript for To-Do List
document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const filterButtons = document.querySelector('.filters');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    // Render tasks on page load
    renderTasks();

    // Add new task
    taskForm.addEventListener('submit', e => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text !== '') {
            addTask(text);
            taskInput.value = '';
        }
    });

    // Handle task list clicks (for complete/delete)
    taskList.addEventListener('click', e => {
        if (e.target.matches('input[type="checkbox"]')) {
            const id = e.target.closest('li').dataset.id;
            toggleComplete(id);
        }

        if (e.target.matches('.delete-btn')) {
            const id = e.target.closest('li').dataset.id;
            deleteTask(id);
        }
    });

    // Handle filter clicks
    filterButtons.addEventListener('click', e => {
        if (e.target.tagName === 'BUTTON') {
            currentFilter = e.target.dataset.filter;
            document.querySelector('.filters .active').classList.remove('active');
            e.target.classList.add('active');
            renderTasks();
        }
    });

    function addTask(text) {
        const task = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };
        tasks.push(task);
        saveAndRender();
    }

    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveAndRender();
    }

    function toggleComplete(id) {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveAndRender();
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        const filteredTasks = tasks.filter(task => {
            if (currentFilter === 'active') {
                return !task.completed;
            }
            if (currentFilter === 'completed') {
                return task.completed;
            }
            return true; // 'all'
        });

        taskList.innerHTML = '';
        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.dataset.id = task.id;
            if (task.completed) {
                li.classList.add('completed');
            }

            li.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span>${task.text}</span>
                <button class="delete-btn">Delete</button>
            `;
            taskList.appendChild(li);
        });
    }

    function saveAndRender() {
        saveTasks();
        renderTasks();
    }
});

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Haetaan tallennetut tehtävät selaimen muistista tai luodaan tyhjä lista
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Tallennetaan lista localStorageen
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Piirretään tehtävälista näkyviin sivulle
function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) {
            li.classList.add('completed');
        }

        const span = document.createElement('span');
        span.textContent = task.text;
        span.className = 'task-text';
        span.addEventListener('click', () => toggleTask(index));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Poista';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Lisätään uusi tehtävä
function addTask(event) {
    event.preventDefault(); // Estää sivun uudelleenlatautumisen lomaketta lähetettäessä
    const text = taskInput.value.trim();
    
    if (text !== '') {
        tasks.push({ text: text, completed: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
}

// Merkitään tehtävä tehdyksi tai tekemättömäksi
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Poistetaan tehtävä listalta
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Kuunnellaan lomakkeen lähetystä (napin painallus tai Enter)
taskForm.addEventListener('submit', addTask);

// Näytetään tallennetut tehtävät heti, kun sivu avataan
renderTasks();
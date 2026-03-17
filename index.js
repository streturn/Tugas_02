// ===== script.js =====
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `${task.completed ? 'completed' : ''} ${task.highlight ? 'highlight' : ''}`;

    const span = document.createElement('span');
    span.textContent = task.text;
    span.onclick = () => toggleComplete(index);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const highlightBtn = document.createElement('button');
    highlightBtn.textContent = '⭐';
    highlightBtn.className = 'small-btn';
    highlightBtn.onclick = () => toggleHighlight(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.className = 'small-btn delete';
    deleteBtn.onclick = () => deleteTask(index);

    actions.appendChild(highlightBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false, highlight: false });
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function toggleHighlight(index) {
  tasks[index].highlight = !tasks[index].highlight;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

renderTasks();

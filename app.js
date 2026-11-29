const storageKey = 'todo-tasks';
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const error = document.querySelector('#task-error');
const taskList = document.querySelector('#task-list');
const tasks = JSON.parse(localStorage.getItem(storageKey) ?? '[]');

function appendTask(task) {
  const item = document.createElement('li');
  item.textContent = task.title;
  taskList.append(item);
}

tasks.forEach(appendTask);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();

  if (!title) {
    titleInput.setAttribute('aria-invalid', 'true');
    error.textContent = 'Enter a task title.';
    titleInput.focus();
    return;
  }

  titleInput.removeAttribute('aria-invalid');
  const task = { title, completed: false };
  try {
    localStorage.setItem(storageKey, JSON.stringify([...tasks, task]));
  } catch {
    error.textContent = 'The task could not be saved.';
    return;
  }

  tasks.push(task);
  appendTask(task);
  error.textContent = '';
  form.reset();
  titleInput.focus();
});

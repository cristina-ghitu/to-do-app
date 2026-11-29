const storageKey = 'todo-tasks';
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const error = document.querySelector('#task-error');
const taskList = document.querySelector('#task-list');
const tasks = JSON.parse(localStorage.getItem(storageKey) ?? '[]');

function appendTask(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  const title = document.createElement('span');
  const status = document.createElement('span');

  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  title.textContent = task.title;
  status.className = 'task-status';
  status.setAttribute('role', 'alert');

  checkbox.addEventListener('change', () => {
    const previousStatus = task.completed;
    task.completed = checkbox.checked;
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch {
      task.completed = previousStatus;
      checkbox.checked = previousStatus;
      status.textContent = 'The task status could not be saved.';
      return;
    }
    status.textContent = '';
  });

  label.append(checkbox, title);
  item.append(label, status);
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

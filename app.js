const storageKey = 'todo-tasks';
const form = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const error = document.querySelector('#task-error');
const taskList = document.querySelector('#task-list');
const deletionMessage = document.querySelector('#deletion-message');
const tasks = JSON.parse(localStorage.getItem(storageKey) ?? '[]');

function appendTask(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  const title = document.createElement('span');
  const status = document.createElement('span');
  const deleteButton = document.createElement('button');

  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  title.textContent = task.title;
  status.className = 'task-status';
  status.setAttribute('role', 'alert');
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  deleteButton.setAttribute('aria-label', `Delete task: ${task.title}`);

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

  deleteButton.addEventListener('click', () => {
    deletionMessage.textContent = '';
    if (!window.confirm(`Delete “${task.title}”?`)) {
      return;
    }

    const remainingTasks = tasks.filter((entry) => entry !== task);
    try {
      localStorage.setItem(storageKey, JSON.stringify(remainingTasks));
    } catch {
      status.textContent = 'The task could not be deleted.';
      return;
    }

    tasks.splice(tasks.indexOf(task), 1);
    const nearbyTask = item.nextElementSibling ?? item.previousElementSibling;
    item.remove();
    const nextFocus = nearbyTask?.querySelector('button') ?? titleInput;
    nextFocus.focus();
    deletionMessage.textContent = `Deleted “${task.title}”.`;
  });

  label.append(checkbox, title);
  item.append(label, deleteButton, status);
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

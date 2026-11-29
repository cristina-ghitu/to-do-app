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
  const editButton = document.createElement('button');
  const editForm = document.createElement('form');
  const editInput = document.createElement('input');
  const saveButton = document.createElement('button');
  const cancelButton = document.createElement('button');

  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  status.className = 'task-status';
  status.setAttribute('role', 'alert');
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  editButton.type = 'button';
  editButton.textContent = 'Edit';
  editButton.hidden = task.completed;
  editForm.className = 'task-edit form-row';
  editForm.hidden = true;
  editInput.type = 'text';
  editInput.setAttribute('aria-label', 'Task title');
  saveButton.type = 'submit';
  saveButton.textContent = 'Save';
  cancelButton.type = 'button';
  cancelButton.textContent = 'Cancel';

  function updateTitle() {
    title.textContent = task.title;
    deleteButton.setAttribute('aria-label', `Delete task: ${task.title}`);
    editButton.setAttribute('aria-label', `Edit task: ${task.title}`);
  }

  function closeEditor() {
    editForm.hidden = true;
    label.hidden = false;
    editButton.hidden = false;
    status.textContent = '';
    editButton.focus();
  }

  updateTitle();

  editButton.addEventListener('click', () => {
    editInput.value = task.title;
    editInput.removeAttribute('aria-invalid');
    status.textContent = '';
    label.hidden = true;
    editButton.hidden = true;
    editForm.hidden = false;
    editInput.focus();
  });

  cancelButton.addEventListener('click', closeEditor);

  editForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const newTitle = editInput.value.trim();

    if (!newTitle) {
      editInput.setAttribute('aria-invalid', 'true');
      status.textContent = 'Enter a task title.';
      editInput.focus();
      return;
    }

    editInput.removeAttribute('aria-invalid');
    if (newTitle !== task.title) {
      const previousTitle = task.title;
      task.title = newTitle;
      try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
      } catch {
        task.title = previousTitle;
        status.textContent = 'The task title could not be saved.';
        return;
      }
      updateTitle();
    }

    closeEditor();
  });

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
    editButton.hidden = task.completed;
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
  editForm.append(editInput, saveButton, cancelButton);
  item.append(label, deleteButton, editButton, editForm, status);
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

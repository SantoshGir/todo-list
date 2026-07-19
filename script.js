const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const counter = document.querySelector('#counter');
const filterButtons = document.querySelectorAll('.filter-btn');
const filterGroup = document.querySelector('.filters');

const state = {
  tasks: [],
  filter: 'all',
};

function createTaskElement(task) {
  const item = document.createElement('li');
  item.className = 'task-item';

  if (task.completed) {
    item.classList.add('completed');
  }

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.dataset.taskId = task.id;
  checkbox.setAttribute('aria-label', `Mark ${task.text} as ${task.completed ? 'active' : 'completed'}`);

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Delete';
  deleteButton.dataset.taskId = task.id;

  item.appendChild(checkbox);
  item.appendChild(text);
  item.appendChild(deleteButton);

  return item;
}

function updateCounter() {
  const remaining = state.tasks.filter((task) => !task.completed).length;
  counter.textContent = `${remaining} task${remaining === 1 ? '' : 's'} remaining`;
}

function highlightActiveFilter() {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === state.filter);
  });
}

function renderList() {
  const visibleTasks = state.tasks.filter((task) => {
    if (state.filter === 'active') {
      return !task.completed;
    }

    if (state.filter === 'completed') {
      return task.completed;
    }

    return true;
  });

  list.replaceChildren();

  visibleTasks.forEach((task) => {
    list.appendChild(createTaskElement(task));
  });

  updateCounter();
  highlightActiveFilter();
}

function addTask(text) {
  const trimmedText = text.trim();

  if (!trimmedText) {
    return;
  }

  state.tasks.unshift({
    id: Date.now() + Math.random(),
    text: trimmedText,
    completed: false,
  });

  renderList();
}

function toggleTask(taskId) {
  state.tasks = state.tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  renderList();
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  renderList();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

list.addEventListener('change', (event) => {
  const checkbox = event.target;

  if (checkbox.matches('input[type="checkbox"]')) {
    toggleTask(Number(checkbox.dataset.taskId));
  }
});

list.addEventListener('click', (event) => {
  const deleteButton = event.target.closest('button.delete-btn');

  if (deleteButton) {
    deleteTask(Number(deleteButton.dataset.taskId));
  }
});

filterGroup.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');

  if (!button) {
    return;
  }

  state.filter = button.dataset.filter;
  renderList();
});

renderList();

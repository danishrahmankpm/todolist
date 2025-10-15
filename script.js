const list = document.getElementById('todoList');
const filter = document.getElementById('filter');
const search = document.getElementById('search');
const clearCompleted = document.getElementById('clearCompleted');
const addBtn = document.getElementById('addBtn');

// Modal elements
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalInput = document.getElementById('modalInput');
const cancelBtn = document.getElementById('cancelBtn');
const applyBtn = document.getElementById('applyBtn');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let editIndex = null;

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  const query = search.value.toLowerCase();
  const view = filter.value;
  list.innerHTML = '';

  const filtered = todos
    .filter(t => t.text.toLowerCase().includes(query))
    .filter(t => view === 'all' || (view === 'active' && !t.done) || (view === 'completed' && t.done));

  const emptyState = document.querySelector('.empty-state');

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    filtered.forEach((todo, i) => {
      const li = document.createElement('li');
      li.className = todo.done ? 'completed' : '';
      li.innerHTML = `
        <input type="checkbox" ${todo.done ? 'checked' : ''}>
        <span>${todo.text}</span>
        <div class="actions">
          <button class="edit">✏️</button>
          <button class="delete">🗑️</button>
        </div>
      `;
      li.querySelector('input').addEventListener('change', () => {
        todo.done = !todo.done;
        save();
        render();
      });
      li.querySelector('.edit').addEventListener('click', () => openModal('Edit Note', i));
      li.querySelector('.delete').addEventListener('click', () => {
        todos.splice(i, 1);
        save();
        render();
      });
      list.appendChild(li);
    });
  }
}


function openModal(title, index = null) {
  modalTitle.textContent = title;
  modal.classList.remove('hidden');
  modalInput.value = index !== null ? todos[index].text : '';
  editIndex = index;
  modalInput.focus();
}

function closeModal() {
  modal.classList.add('hidden');
  modalInput.value = '';
  editIndex = null;
}

applyBtn.addEventListener('click', () => {
  const text = modalInput.value.trim();
  if (!text) return;

  if (editIndex !== null) {
    // Editing existing task
    todos[editIndex].text = text;
  } else {
    // Adding new task
    todos.push({ text, done: false });
  }

  save();
  render();
  closeModal();
});

cancelBtn.addEventListener('click', closeModal);
addBtn.addEventListener('click', () => openModal('New Note'));

clearCompleted.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  save();
  render();
});

search.addEventListener('input', render);
filter.addEventListener('change', render);

render();

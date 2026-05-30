const STORAGE_KEY = 'notes';

let notes = [];
let editingId = null;

// ── Storage ───────────────────────────────────────────────────

function loadNotes() {
  const raw = localStorage.getItem(STORAGE_KEY);
  notes = raw ? JSON.parse(raw) : [];
}

function persistNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// ── Render ────────────────────────────────────────────────────

function renderSidebar() {
  const list = document.getElementById('notes-list');
  list.innerHTML = '';

  if (notes.length === 0) {
    list.innerHTML = '<li class="note-item-empty">No notes yet. Write your first one!</li>';
    return;
  }

  // Newest first
  [...notes].reverse().forEach(note => {
    const li = document.createElement('li');
    li.className = 'note-item';

    const preview = document.createElement('div');
    preview.className = 'note-preview';
    preview.innerHTML = `
      <span class="note-preview-title">${escapeHtml(note.title || 'Untitled')}</span>
      <p class="note-preview-body">${escapeHtml(note.body)}</p>
    `;

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => startEdit(note.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteNote(note.id));

    li.appendChild(preview);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// ── Editor ────────────────────────────────────────────────────

function startEdit(id) {
  const note = notes.find(n => n.id === id);
  if (!note) return;

  editingId = id;
  document.getElementById('note-title').value = note.title;
  document.getElementById('note-body').value = note.body;
  document.getElementById('editing-label').textContent = 'Editing note';
  document.getElementById('save-btn').textContent = 'Update';
  document.getElementById('cancel-btn').classList.remove('hidden');
  document.getElementById('note-body').focus();
}

function saveNote() {
  const title = document.getElementById('note-title').value.trim();
  const body = document.getElementById('note-body').value.trim();

  if (!title && !body) {
    document.getElementById('save-error').classList.remove('hidden');
    return;
  }
  document.getElementById('save-error').classList.add('hidden');

  if (editingId) {
    const note = notes.find(n => n.id === editingId);
    if (note) {
      note.title = title;
      note.body = body;
      note.updatedAt = Date.now();
    }
  } else {
    notes.push({
      id: crypto.randomUUID(),
      title,
      body,
      color: '#ffffff',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  }

  persistNotes();
  renderSidebar();
  resetEditor();
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  if (editingId === id) resetEditor();
  persistNotes();
  renderSidebar();
}

function resetEditor() {
  editingId = null;
  document.getElementById('note-title').value = '';
  document.getElementById('note-body').value = '';
  document.getElementById('editing-label').textContent = '';
  document.getElementById('save-btn').textContent = 'Save';
  document.getElementById('cancel-btn').classList.add('hidden');
  document.getElementById('save-error').classList.add('hidden');
}

// ── Events ────────────────────────────────────────────────────

document.getElementById('save-btn').addEventListener('click', saveNote);

document.getElementById('cancel-btn').addEventListener('click', resetEditor);

// Ctrl+Enter saves from anywhere inside the card
document.getElementById('editor-card').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.ctrlKey) saveNote();
});

// ── Helpers ───────────────────────────────────────────────────

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Theme ─────────────────────────────────────────────────────

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  document.getElementById('theme-toggle').textContent = dark ? 'Light' : 'Dark';
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyTheme(dark);
});

// ── Init ──────────────────────────────────────────────────────

applyTheme(localStorage.getItem('theme') === 'dark');
loadNotes();
renderSidebar();

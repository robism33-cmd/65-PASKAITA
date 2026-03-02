/* ===== LocalStorage (viskas laikoma čia) ===== */
const LS_KEYS = {
  state: "todo_app_state_v1",
};

const DEFAULT_STATE = {
  draft: "", // įvesties lauko tekstas
  filter: "all", // all | active | done
  todos: [], // { id, text, done, createdAt }
};

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEYS.state);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);

    // Minimalus "schema" apsaugos sluoksnis
    return {
      draft: typeof parsed.draft === "string" ? parsed.draft : "",
      filter: ["all", "active", "done"].includes(parsed.filter)
        ? parsed.filter
        : "all",
      todos: Array.isArray(parsed.todos)
        ? parsed.todos.map(normalizeTodo).filter(Boolean)
        : [],
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(next) {
  localStorage.setItem(LS_KEYS.state, JSON.stringify(next));
}

function normalizeTodo(t) {
  if (!t || typeof t !== "object") return null;
  const id = typeof t.id === "string" ? t.id : null;
  const text = typeof t.text === "string" ? t.text : "";
  const done = !!t.done;
  const createdAt = typeof t.createdAt === "number" ? t.createdAt : Date.now();
  if (!id) return null;
  return { id, text, done, createdAt };
}

function uid() {
  // modernu: crypto.randomUUID; fallback: timestamp+random
  return (
    crypto?.randomUUID?.() ??
    `${Date.now()}_${Math.random().toString(16).slice(2)}`
  );
}

/* ===== DOM ===== */
const els = {
  form: document.getElementById("todoForm"),
  input: document.getElementById("todoInput"),
  addBtn: document.getElementById("addBtn"),
  list: document.getElementById("todoList"),
  empty: document.getElementById("emptyState"),
  stats: document.getElementById("stats"),
  filterChips: Array.from(document.querySelectorAll(".chip[data-filter]")),
  clearDoneBtn: document.getElementById("clearDoneBtn"),
};

let state = loadState();

/* ===== Render ===== */
function getVisibleTodos() {
  const all = state.todos.slice().sort((a, b) => b.createdAt - a.createdAt);

  if (state.filter === "active") return all.filter((t) => !t.done);
  if (state.filter === "done") return all.filter((t) => t.done);
  return all;
}

function render() {
  // Input (imamas iš localStorage state)
  els.input.value = state.draft;

  // Filter UI
  els.filterChips.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === state.filter);
  });

  // List
  const visible = getVisibleTodos();
  els.list.innerHTML = "";

  visible.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "item" + (todo.done ? " is-done" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", "Pažymėti kaip atliktą");

    const text = document.createElement("div");
    text.className = "text";
    text.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "icon-btn";
    editBtn.title = "Redaguoti";
    editBtn.setAttribute("aria-label", "Redaguoti užduotį");
    editBtn.innerHTML = "✏️";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "icon-btn danger";
    delBtn.title = "Ištrinti";
    delBtn.setAttribute("aria-label", "Ištrinti užduotį");
    delBtn.innerHTML = "🗑️";

    actions.append(editBtn, delBtn);
    li.append(checkbox, text, actions);
    els.list.appendChild(li);

    // Events
    checkbox.addEventListener("change", () => {
      state.todos = state.todos.map((t) =>
        t.id === todo.id ? { ...t, done: checkbox.checked } : t
      );
      saveState(state);
      render();
    });

    delBtn.addEventListener("click", () => {
      state.todos = state.todos.filter((t) => t.id !== todo.id);
      saveState(state);
      render();
    });

    editBtn.addEventListener("click", () => {
      const next = prompt("Redaguoti užduotį:", todo.text);
      if (next === null) return;
      const trimmed = next.trim();
      if (!trimmed) return;

      state.todos = state.todos.map((t) =>
        t.id === todo.id ? { ...t, text: trimmed } : t
      );
      saveState(state);
      render();
    });
  });

  // Empty state
  els.empty.style.display = visible.length ? "none" : "block";

  // Stats
  const total = state.todos.length;
  const done = state.todos.filter((t) => t.done).length;
  const active = total - done;
  els.stats.textContent = `Viso: ${total} • Aktyvūs: ${active} • Atlikti: ${done}`;

  // Clear done enable/disable
  els.clearDoneBtn.disabled = done === 0;
}

/* ===== Actions ===== */
function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  state.todos.unshift({
    id: uid(),
    text: trimmed,
    done: false,
    createdAt: Date.now(),
  });

  // draft išvalymas irgi per localStorage
  state.draft = "";
  saveState(state);
  render();
}

/* ===== Wiring ===== */
els.input.addEventListener("input", (e) => {
  state.draft = e.target.value; // viskas keliauja į localStorage state
  saveState(state);
});

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(state.draft); // naudojam tai, kas state'e (iš localStorage)
});

els.filterChips.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    saveState(state);
    render();
  });
});

els.clearDoneBtn.addEventListener("click", () => {
  state.todos = state.todos.filter((t) => !t.done);
  saveState(state);
  render();
});

/* ===== Init ===== */
render();

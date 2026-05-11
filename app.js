/* ============================================================
   LIFT — Workout Tracker
   app.js
   ============================================================ */

'use strict';

// ============================================================
// DEFAULT DATA
// ============================================================

const DEFAULT_EXERCISES = [
  // Back
  { id: 'ex-pull-up',           name: 'Pull Up',                          category: 'Back' },
  { id: 'ex-bent-over-row-db',  name: 'Bent Over One Arm Row (Dumbbell)', category: 'Back' },
  { id: 'ex-back-extension',    name: 'Back Extension (Machine)',          category: 'Back' },
  { id: 'ex-lat-pulldown',      name: 'Lat Pulldown (Cable)',              category: 'Back' },
  { id: 'ex-seated-cable-row',  name: 'Seated Cable Row',                  category: 'Back' },
  { id: 'ex-deadlift',          name: 'Deadlift (Barbell)',                category: 'Back' },
  { id: 'ex-tbar-row',          name: 'T-Bar Row',                         category: 'Back' },
  // Chest
  { id: 'ex-bench-press',       name: 'Bench Press (Barbell)',             category: 'Chest' },
  { id: 'ex-chest-dip',         name: 'Chest Dip',                         category: 'Chest' },
  { id: 'ex-chest-fly-db',      name: 'Chest Fly (Dumbbell)',              category: 'Chest' },
  { id: 'ex-incline-bench-db',  name: 'Incline Bench Press (Dumbbell)',    category: 'Chest' },
  { id: 'ex-incline-bench-bb',  name: 'Incline Bench Press (Barbell)',     category: 'Chest' },
  { id: 'ex-cable-fly',         name: 'Cable Fly',                         category: 'Chest' },
  { id: 'ex-pushup',            name: 'Push Up',                           category: 'Chest' },
  // Arms
  { id: 'ex-bicep-curl-db',     name: 'Bicep Curl (Dumbbell)',             category: 'Arms' },
  { id: 'ex-bicep-curl-bb',     name: 'Bicep Curl (Barbell)',              category: 'Arms' },
  { id: 'ex-hammer-curl',       name: 'Hammer Curl (Dumbbell)',            category: 'Arms' },
  { id: 'ex-tricep-pushdown',   name: 'Tricep Pushdown (Cable)',           category: 'Arms' },
  { id: 'ex-skull-crusher',     name: 'Skull Crusher (Barbell)',           category: 'Arms' },
  { id: 'ex-overhead-tri-ext',  name: 'Overhead Tricep Extension (DB)',    category: 'Arms' },
  { id: 'ex-preacher-curl',     name: 'Preacher Curl (Machine)',           category: 'Arms' },
  // Legs
  { id: 'ex-squat',             name: 'Squat (Barbell)',                   category: 'Legs' },
  { id: 'ex-lunge-db',          name: 'Lunge (Dumbbell)',                  category: 'Legs' },
  { id: 'ex-leg-press',         name: 'Leg Press (Machine)',               category: 'Legs' },
  { id: 'ex-leg-extension',     name: 'Leg Extension (Machine)',           category: 'Legs' },
  { id: 'ex-leg-curl',          name: 'Leg Curl (Machine)',                category: 'Legs' },
  { id: 'ex-rdl',               name: 'Romanian Deadlift (Barbell)',       category: 'Legs' },
  { id: 'ex-calf-raise',        name: 'Calf Raise (Machine)',              category: 'Legs' },
  { id: 'ex-hip-thrust',        name: 'Hip Thrust (Barbell)',              category: 'Legs' },
  // Shoulders
  { id: 'ex-ohp-db',            name: 'Seated Overhead Press (Dumbbell)',  category: 'Shoulders' },
  { id: 'ex-ohp-bb',            name: 'Overhead Press (Barbell)',          category: 'Shoulders' },
  { id: 'ex-lateral-raise',     name: 'Lateral Raise (Dumbbell)',          category: 'Shoulders' },
  { id: 'ex-face-pull',         name: 'Face Pull (Cable)',                 category: 'Shoulders' },
  { id: 'ex-front-raise',       name: 'Front Raise (Dumbbell)',            category: 'Shoulders' },
  { id: 'ex-shrug',             name: 'Shrug (Dumbbell)',                  category: 'Shoulders' },
  // Core
  { id: 'ex-plank',             name: 'Plank',                             category: 'Core' },
  { id: 'ex-crunch',            name: 'Crunch',                            category: 'Core' },
  { id: 'ex-russian-twist',     name: 'Russian Twist',                     category: 'Core' },
  { id: 'ex-hanging-leg-raise', name: 'Hanging Leg Raise',                 category: 'Core' },
  { id: 'ex-ab-wheel',          name: 'Ab Wheel Rollout',                  category: 'Core' },
];

const DEFAULT_WORKOUTS = [
  {
    id: 'wk-back-bi',
    name: 'Back and Bi',
    exercises: [
      { exerciseId: 'ex-pull-up',          sets: 4, reps: 10, restSeconds: 120 },
      { exerciseId: 'ex-bent-over-row-db', sets: 3, reps: 10, restSeconds: 120 },
      { exerciseId: 'ex-back-extension',   sets: 3, reps: 12, restSeconds: 90  },
      { exerciseId: 'ex-bicep-curl-db',    sets: 4, reps: 10, restSeconds: 90  },
      { exerciseId: 'ex-lat-pulldown',     sets: 3, reps: 10, restSeconds: 120 },
    ],
  },
  {
    id: 'wk-chest-tri',
    name: 'Chest And Tri',
    exercises: [
      { exerciseId: 'ex-bench-press',      sets: 4, reps: 8,  restSeconds: 180 },
      { exerciseId: 'ex-chest-dip',        sets: 3, reps: 10, restSeconds: 120 },
      { exerciseId: 'ex-chest-fly-db',     sets: 3, reps: 12, restSeconds: 90  },
      { exerciseId: 'ex-incline-bench-db', sets: 3, reps: 10, restSeconds: 120 },
    ],
  },
  {
    id: 'wk-legs-shoulders',
    name: 'Legs And Shoulders',
    exercises: [
      { exerciseId: 'ex-squat',            sets: 4, reps: 8,  restSeconds: 180 },
      { exerciseId: 'ex-ohp-db',           sets: 3, reps: 10, restSeconds: 120 },
      { exerciseId: 'ex-lunge-db',         sets: 3, reps: 12, restSeconds: 90  },
    ],
  },
];

// ============================================================
// STATE
// ============================================================

let state = {
  exercises: [],
  workouts: [],
  sessions: [],
  currentView: 'workouts',
  activeWorkout: null,
};

// Timer handles (module-level so they can be cleared)
let workoutTimerInterval = null;
let restTimerInterval    = null;
let restTimerRemaining   = 0;

// Workout editor state
let editingWorkoutId = null;
let editorExercises  = [];

// Exercise picker callback
let pickerCallback = null;

// Currently open swipe-to-delete row
let openSwipeRow = null;

// ============================================================
// STORAGE
// ============================================================

function loadData() {
  try {
    const raw = localStorage.getItem('lift-v1');
    if (raw) {
      const data = JSON.parse(raw);
      state.exercises = data.exercises?.length ? data.exercises : [...DEFAULT_EXERCISES];
      state.workouts  = data.workouts?.length  ? data.workouts  : [...DEFAULT_WORKOUTS];
      state.sessions  = data.sessions  || [];
    } else {
      state.exercises = [...DEFAULT_EXERCISES];
      state.workouts  = [...DEFAULT_WORKOUTS];
      state.sessions  = [];
      saveData();
    }
  } catch (e) {
    state.exercises = [...DEFAULT_EXERCISES];
    state.workouts  = [...DEFAULT_WORKOUTS];
    state.sessions  = [];
  }
}

function saveData() {
  localStorage.setItem('lift-v1', JSON.stringify({
    exercises: state.exercises,
    workouts:  state.workouts,
    sessions:  state.sessions,
  }));
}

// ============================================================
// UTILITIES
// ============================================================

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function timeAgo(iso) {
  const diff = Math.floor((Date.now() - new Date(iso)) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7)  return `${diff} days ago`;
  if (diff < 14) return '1 week ago';
  if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
  return `${Math.floor(diff / 30)} months ago`;
}

function formatDuration(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatElapsed(startMs) {
  const e = Math.floor((Date.now() - startMs) / 1000);
  const h = Math.floor(e / 3600);
  const m = Math.floor((e % 3600) / 60);
  const s = e % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function getExercise(id) {
  return state.exercises.find(e => e.id === id) || null;
}

function getLastSession(workoutId) {
  return state.sessions
    .filter(s => s.workoutId === workoutId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0] || null;
}

function getLastExerciseData(workoutId, exerciseId) {
  const s = getLastSession(workoutId);
  return s ? (s.exercises.find(e => e.exerciseId === exerciseId) || null) : null;
}

// ============================================================
// NAVIGATION
// ============================================================

function navigate(view) {
  state.currentView = view;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const viewEl = document.getElementById(`view-${view}`);
  if (viewEl) viewEl.classList.add('active');

  const navEl = document.querySelector(`.nav-item[data-view="${view}"]`);
  if (navEl) navEl.classList.add('active');

  if (view === 'workouts')  renderWorkoutsView();
  if (view === 'history')   renderHistoryView();
  if (view === 'exercises') renderExercisesView();
}

// ============================================================
// MODAL SYSTEM
// ============================================================

function openModal(id) {
  document.getElementById('modal-backdrop').classList.remove('hidden');
  const m = document.getElementById(id);
  m.classList.remove('hidden');
  // force reflow so CSS transition fires
  m.getBoundingClientRect();
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  const anyOpen = document.querySelectorAll('.modal:not(.hidden)').length > 0;
  if (!anyOpen) document.getElementById('modal-backdrop').classList.add('hidden');
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
  document.getElementById('modal-backdrop').classList.add('hidden');
}

// ============================================================
// WORKOUTS VIEW
// ============================================================

function renderWorkoutsView() {
  const container = document.getElementById('workouts-list');
  if (!state.workouts.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No workouts yet.</p>
        <button class="btn-primary" onclick="openWorkoutEditor()">Create Workout</button>
      </div>`;
    return;
  }

  container.innerHTML = state.workouts.map(workout => {
    const last     = getLastSession(workout.id);
    const lastStr  = last ? timeAgo(last.date) : 'Never';
    const names    = workout.exercises.map(e => getExercise(e.exerciseId)?.name || '').filter(Boolean).join(', ');
    const preview  = names.length > 70 ? names.slice(0, 67) + '…' : names;

    return `
      <div class="workout-card" onclick="openWorkoutDetail('${workout.id}')">
        <div class="workout-card-header">
          <h3 class="workout-card-name">${workout.name}</h3>
          <button class="btn-dots" onclick="event.stopPropagation(); openWorkoutActionSheet('${workout.id}')" aria-label="Options">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <circle cx="10" cy="4"  r="1.5"/>
              <circle cx="10" cy="10" r="1.5"/>
              <circle cx="10" cy="16" r="1.5"/>
            </svg>
          </button>
        </div>
        <p class="workout-card-exercises">${preview}</p>
        <p class="workout-card-date">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${lastStr}
        </p>
      </div>`;
  }).join('');
}

// ============================================================
// WORKOUT DETAIL MODAL
// ============================================================

function openWorkoutDetail(workoutId) {
  const workout = state.workouts.find(w => w.id === workoutId);
  if (!workout) return;

  const last = getLastSession(workoutId);
  document.getElementById('detail-workout-name').textContent  = workout.name;
  document.getElementById('detail-last-performed').textContent = `Last performed: ${last ? timeAgo(last.date) : 'Never'}`;

  document.getElementById('detail-exercises-list').innerHTML = workout.exercises.map(ex => {
    const exercise = getExercise(ex.exerciseId);
    if (!exercise) return '';
    return `
      <div class="detail-exercise-row">
        <div class="detail-exercise-info">
          <span class="detail-exercise-count">${ex.sets}×</span>
          <div>
            <div class="detail-exercise-name">${exercise.name}</div>
            <div class="detail-exercise-category">${exercise.category}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  document.getElementById('btn-start-workout').onclick = () => {
    closeAllModals();
    startWorkout(workoutId);
  };

  document.getElementById('btn-edit-workout-detail').onclick = () => {
    closeModal('modal-workout-detail');
    openWorkoutEditor(workoutId);
  };

  openModal('modal-workout-detail');
}

// ============================================================
// WORKOUT ACTION SHEET
// ============================================================

function openWorkoutActionSheet(workoutId) {
  const workout = state.workouts.find(w => w.id === workoutId);
  if (!workout) return;

  document.getElementById('action-sheet-body').innerHTML = `
    <div style="padding: 14px 16px 4px; text-align:center;">
      <p style="font-weight:600; font-size:15px; margin:0 0 2px;">${workout.name}</p>
    </div>
    <button class="action-sheet-item" onclick="closeAllModals(); startWorkout('${workoutId}')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      Start Workout
    </button>
    <button class="action-sheet-item" onclick="closeAllModals(); openWorkoutEditor('${workoutId}')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      Edit Workout
    </button>
    <button class="action-sheet-item danger" onclick="closeAllModals(); deleteWorkout('${workoutId}')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
      Delete Workout
    </button>`;

  openModal('modal-action-sheet');
}

function deleteWorkout(workoutId) {
  const workout = state.workouts.find(w => w.id === workoutId);
  if (!workout) return;
  if (!confirm(`Delete "${workout.name}"? This cannot be undone.`)) return;
  state.workouts = state.workouts.filter(w => w.id !== workoutId);
  saveData();
  renderWorkoutsView();
}

// ============================================================
// WORKOUT EDITOR
// ============================================================

function openWorkoutEditor(workoutId = null) {
  editingWorkoutId = workoutId;

  if (workoutId) {
    const w = state.workouts.find(w => w.id === workoutId);
    document.getElementById('editor-title').textContent       = 'Edit Workout';
    document.getElementById('editor-workout-name').value      = w.name;
    editorExercises = w.exercises.map(e => ({ ...e }));
    document.getElementById('editor-delete-section').classList.remove('hidden');
  } else {
    document.getElementById('editor-title').textContent       = 'New Workout';
    document.getElementById('editor-workout-name').value      = '';
    editorExercises = [];
    document.getElementById('editor-delete-section').classList.add('hidden');
  }

  renderEditorExercises();
  openModal('modal-edit-workout');
}

function renderEditorExercises() {
  const container = document.getElementById('editor-exercises-list');
  if (!editorExercises.length) {
    container.innerHTML = `<p class="empty-hint">Add exercises below to build your workout.</p>`;
    return;
  }

  container.innerHTML = editorExercises.map((ex, i) => {
    const exercise = getExercise(ex.exerciseId);
    if (!exercise) return '';
    return `
      <div class="editor-exercise-row">
        <div class="editor-exercise-name">${exercise.name}</div>
        <div class="editor-exercise-controls">
          <div class="editor-control-group">
            <label>Sets</label>
            <input type="number" class="editor-input" value="${ex.sets}" min="1" max="20" inputmode="numeric"
              oninput="editorExercises[${i}].sets = parseInt(this.value)||1">
          </div>
          <div class="editor-control-group">
            <label>Reps</label>
            <input type="number" class="editor-input" value="${ex.reps}" min="1" max="100" inputmode="numeric"
              oninput="editorExercises[${i}].reps = parseInt(this.value)||1">
          </div>
          <div class="editor-control-group">
            <label>Rest(s)</label>
            <input type="number" class="editor-input" value="${ex.restSeconds}" min="0" max="600" step="15" inputmode="numeric"
              oninput="editorExercises[${i}].restSeconds = parseInt(this.value)||0">
          </div>
          <button class="btn-remove-exercise" onclick="removeEditorExercise(${i})" aria-label="Remove">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>`;
  }).join('');
}

function removeEditorExercise(index) {
  editorExercises.splice(index, 1);
  renderEditorExercises();
}

function saveWorkout() {
  const name = document.getElementById('editor-workout-name').value.trim();
  if (!name)                   { alert('Please enter a workout name.'); return; }
  if (!editorExercises.length) { alert('Add at least one exercise.');   return; }

  if (editingWorkoutId) {
    const idx = state.workouts.findIndex(w => w.id === editingWorkoutId);
    state.workouts[idx] = { ...state.workouts[idx], name, exercises: editorExercises };
  } else {
    state.workouts.push({ id: uid(), name, exercises: editorExercises });
  }

  saveData();
  closeModal('modal-edit-workout');
  renderWorkoutsView();
}

// ============================================================
// EXERCISE PICKER
// ============================================================

function openExercisePicker(callback) {
  pickerCallback = callback;
  document.getElementById('exercise-picker-search').value = '';
  renderExercisePicker('');
  openModal('modal-exercise-picker');
}

function renderExercisePicker(filter) {
  const q    = (filter || '').toLowerCase();
  const cats = [...new Set(state.exercises.map(e => e.category))].sort();
  const container = document.getElementById('exercise-picker-list');
  let html = '';

  for (const cat of cats) {
    const items = state.exercises.filter(e =>
      e.category === cat && (!q || e.name.toLowerCase().includes(q))
    );
    if (!items.length) continue;
    html += `<div class="picker-category">${cat}</div>`;
    html += items.map(e => `
      <div class="picker-exercise-row" onclick="selectFromPicker('${e.id}')">
        ${e.name}
      </div>`).join('');
  }

  container.innerHTML = html || '<p class="empty-hint">No exercises found.</p>';
}

function selectFromPicker(exerciseId) {
  closeModal('modal-exercise-picker');
  if (pickerCallback) {
    pickerCallback(exerciseId);
    pickerCallback = null;
  }
}

// ============================================================
// EXERCISE LIBRARY (VIEW)
// ============================================================

function renderExercisesView() {
  const container = document.getElementById('exercises-list');
  const cats      = [...new Set(state.exercises.map(e => e.category))].sort();
  let html = '';

  for (const cat of cats) {
    const items = state.exercises.filter(e => e.category === cat);
    html += `<div class="category-header">${cat}</div>`;
    html += items.map(e => `
      <div class="exercise-row">
        <span class="exercise-row-name">${e.name}</span>
        <button class="btn-icon btn-small" onclick="openExerciseEditor('${e.id}')" aria-label="Edit">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
      </div>`).join('');
  }

  container.innerHTML = html;
}

function openExerciseEditor(exerciseId = null) {
  if (exerciseId) {
    const ex = state.exercises.find(e => e.id === exerciseId);
    document.getElementById('exercise-editor-title').textContent    = 'Edit Exercise';
    document.getElementById('exercise-editor-id').value             = exerciseId;
    document.getElementById('exercise-editor-name').value           = ex.name;
    document.getElementById('exercise-editor-category').value       = ex.category;
    document.getElementById('exercise-delete-section').classList.remove('hidden');
  } else {
    document.getElementById('exercise-editor-title').textContent    = 'New Exercise';
    document.getElementById('exercise-editor-id').value             = '';
    document.getElementById('exercise-editor-name').value           = '';
    document.getElementById('exercise-editor-category').value       = '';
    document.getElementById('exercise-delete-section').classList.add('hidden');
  }
  openModal('modal-exercise-editor');
}

function saveExercise() {
  const id       = document.getElementById('exercise-editor-id').value;
  const name     = document.getElementById('exercise-editor-name').value.trim();
  const category = document.getElementById('exercise-editor-category').value;

  if (!name)     { alert('Please enter a name.'); return; }
  if (!category) { alert('Please select a category.'); return; }

  if (id) {
    const idx = state.exercises.findIndex(e => e.id === id);
    state.exercises[idx] = { id, name, category };
  } else {
    state.exercises.push({ id: uid(), name, category });
  }

  saveData();
  closeModal('modal-exercise-editor');
  if (state.currentView === 'exercises') renderExercisesView();
}

function deleteExercise() {
  const id = document.getElementById('exercise-editor-id').value;
  if (!id) return;
  const ex = state.exercises.find(e => e.id === id);
  if (!confirm(`Delete "${ex?.name}"?`)) return;
  state.exercises = state.exercises.filter(e => e.id !== id);
  saveData();
  closeModal('modal-exercise-editor');
  renderExercisesView();
}

// ============================================================
// START WORKOUT
// ============================================================

function startWorkout(workoutId) {
  const workout = state.workouts.find(w => w.id === workoutId);
  if (!workout) return;

  state.activeWorkout = {
    workoutId,
    workoutName: workout.name,
    startTime:   Date.now(),
    exercises:   workout.exercises.map(ex => {
      const exercise = getExercise(ex.exerciseId);
      const lastData = getLastExerciseData(workoutId, ex.exerciseId);

      const sets = Array.from({ length: ex.sets }, (_, i) => {
        const lastSet = lastData?.sets?.[i];
        return {
          weight:    lastSet?.weight ?? 0,
          reps:      ex.reps,
          completed: false,
        };
      });

      return {
        exerciseId:   ex.exerciseId,
        exerciseName: exercise?.name || 'Unknown',
        defaultReps:  ex.reps,
        restSeconds:  ex.restSeconds,
        lastData,
        sets,
      };
    }),
  };

  const overlay = document.getElementById('view-active-workout');
  overlay.classList.remove('hidden');
  overlay.getBoundingClientRect(); // trigger reflow for CSS transition

  renderActiveWorkout();
  startWorkoutTimer();
}

// ============================================================
// ACTIVE WORKOUT RENDER
// ============================================================

function renderActiveWorkout() {
  const aw  = state.activeWorkout;
  if (!aw) return;

  const dateStr = new Date(aw.startTime).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });

  let html = `
    <div class="aw-header-info">
      <h2 class="aw-workout-name">${aw.workoutName}</h2>
      <div class="aw-meta">${dateStr}</div>
    </div>`;

  aw.exercises.forEach((ex, exIdx) => {
    html += `
      <div class="aw-exercise" id="aw-ex-${exIdx}">
        <div class="aw-exercise-header">
          <h3 class="aw-exercise-name">${ex.exerciseName}</h3>
        </div>
        <div class="sets-header-row">
          <span>Set</span><span>Previous</span><span>lbs</span><span>Reps</span><span></span>
        </div>
        <div class="sets-body" id="aw-sets-${exIdx}">
          ${buildSetRows(ex, exIdx)}
        </div>
        <div class="aw-exercise-footer">
          <button class="btn-add-set" onclick="addSet(${exIdx})">
            + Add Set (${formatDuration(ex.restSeconds)})
          </button>
        </div>
      </div>`;
  });

  document.getElementById('active-workout-content').innerHTML = html;

  // Init swipe-to-delete on all set bodies
  aw.exercises.forEach((_, exIdx) => {
    const body = document.getElementById(`aw-sets-${exIdx}`);
    if (body) initSwipeToDelete(body);
  });

  // Close any open swipe row when tapping the content area
  document.getElementById('active-workout-content').addEventListener('touchstart', e => {
    if (openSwipeRow && !openSwipeRow.contains(e.target)) closeSwipeRow(openSwipeRow);
  }, { passive: true });
}

function buildSetRows(ex, exIdx) {
  return ex.sets.map((set, si) => {
    const lastSet = ex.lastData?.sets?.[si];
    const prevTxt = lastSet
      ? (lastSet.weight > 0 ? `${lastSet.weight}×${lastSet.reps}` : `${lastSet.reps} reps`)
      : '—';

    return `
      <div class="set-row-wrap" id="aw-set-wrap-${exIdx}-${si}">
        <div class="set-delete-bg">
          <button class="set-delete-btn" onclick="deleteSet(${exIdx},${si})" aria-label="Delete set">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
          </button>
        </div>
        <div class="set-row-content${set.completed ? ' set-completed' : ''}" id="aw-set-${exIdx}-${si}">
          <span class="set-num">${si + 1}</span>
          <span class="set-prev">${prevTxt}</span>
          <input type="number" class="set-input" value="${set.weight || ''}"
            placeholder="0" min="0" step="2.5" inputmode="decimal"
            onchange="updateSetWeight(${exIdx},${si},this.value)">
          <input type="number" class="set-input" value="${set.reps}"
            min="1" inputmode="numeric"
            onchange="updateSetReps(${exIdx},${si},this.value)">
          <button class="set-check${set.completed ? ' checked' : ''}"
            onclick="toggleSet(${exIdx},${si})" aria-label="Complete set">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
// SET INTERACTIONS
// ============================================================

function updateSetWeight(exIdx, si, value) {
  state.activeWorkout.exercises[exIdx].sets[si].weight = parseFloat(value) || 0;
}

function updateSetReps(exIdx, si, value) {
  state.activeWorkout.exercises[exIdx].sets[si].reps = parseInt(value) || 0;
}

function toggleSet(exIdx, si) {
  // Read current field values before toggling
  const weightInput = document.querySelector(`#aw-set-${exIdx}-${si} input[type=number]:nth-child(1)`);
  const repsInput   = document.querySelector(`#aw-set-${exIdx}-${si} .set-input-cell:nth-child(4) input`);

  // Update from DOM in case user typed but didn't blur
  const wRow = document.getElementById(`aw-set-${exIdx}-${si}`);
  if (wRow) {
    const inputs = wRow.querySelectorAll('.set-input');
    if (inputs[0]) state.activeWorkout.exercises[exIdx].sets[si].weight = parseFloat(inputs[0].value) || 0;
    if (inputs[1]) state.activeWorkout.exercises[exIdx].sets[si].reps   = parseInt(inputs[1].value)   || 0;
  }

  const set = state.activeWorkout.exercises[exIdx].sets[si];
  set.completed = !set.completed;

  // id is on the inner content div
  const row = document.getElementById(`aw-set-${exIdx}-${si}`);
  if (!row) return;

  row.classList.toggle('set-completed', set.completed);
  const btn = row.querySelector('.set-check');
  btn.classList.toggle('checked', set.completed);

  if (set.completed) {
    const restSecs = state.activeWorkout.exercises[exIdx].restSeconds;
    if (restSecs > 0) startRestTimer(restSecs);
  }
}

function addSet(exIdx) {
  const ex      = state.activeWorkout.exercises[exIdx];
  const lastSet = ex.sets[ex.sets.length - 1];
  ex.sets.push({
    weight:    lastSet?.weight ?? 0,
    reps:      lastSet?.reps   ?? ex.defaultReps,
    completed: false,
  });
  const tbody = document.getElementById(`aw-sets-${exIdx}`);
  if (tbody) {
    tbody.innerHTML = buildSetRows(ex, exIdx);
    initSwipeToDelete(tbody);
  }
}

// ============================================================
// DELETE SET
// ============================================================

function deleteSet(exIdx, si) {
  state.activeWorkout.exercises[exIdx].sets.splice(si, 1);
  openSwipeRow = null;
  const body = document.getElementById(`aw-sets-${exIdx}`);
  if (body) {
    body.innerHTML = buildSetRows(state.activeWorkout.exercises[exIdx], exIdx);
    initSwipeToDelete(body);
  }
}

// ============================================================
// SWIPE TO DELETE
// ============================================================

const SWIPE_REVEAL_W = 72;
const SWIPE_THRESHOLD = 44;

function closeSwipeRow(wrap) {
  if (!wrap) return;
  const content = wrap.querySelector('.set-row-content');
  if (content) {
    content.style.transition = 'transform 0.22s cubic-bezier(0.32, 0.72, 0, 1)';
    content.style.transform  = 'translateX(0)';
  }
  if (openSwipeRow === wrap) openSwipeRow = null;
}

function initSwipeToDelete(container) {
  if (!container) return;
  container.querySelectorAll('.set-row-wrap').forEach(wrap => {
    let startX = 0, startY = 0, tracking = false, startedOpen = false;

    wrap.addEventListener('touchstart', e => {
      startX      = e.touches[0].clientX;
      startY      = e.touches[0].clientY;
      tracking    = true;
      startedOpen = (openSwipeRow === wrap);
    }, { passive: true });

    wrap.addEventListener('touchmove', e => {
      if (!tracking) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      // Let vertical scroll win
      if (Math.abs(dy) > Math.abs(dx) + 4) { tracking = false; return; }

      const content = wrap.querySelector('.set-row-content');
      if (!content) return;
      content.style.transition = 'none';

      if (startedOpen) {
        // Swiping right to close from open state
        const offset = Math.min(0, dx - SWIPE_REVEAL_W);
        content.style.transform = `translateX(${offset}px)`;
      } else {
        // Swiping left to open
        if (dx > 0) return;
        const offset = Math.max(dx, -SWIPE_REVEAL_W);
        content.style.transform = `translateX(${offset}px)`;
      }
    }, { passive: true });

    wrap.addEventListener('touchend', e => {
      if (!tracking) return;
      tracking = false;
      const endX = e.changedTouches[0].clientX;
      const dx   = endX - startX;
      const content = wrap.querySelector('.set-row-content');
      if (!content) return;
      content.style.transition = 'transform 0.22s cubic-bezier(0.32, 0.72, 0, 1)';

      if (startedOpen) {
        // Close if swiped back right enough
        if (dx > SWIPE_THRESHOLD / 2) {
          closeSwipeRow(wrap);
        } else {
          content.style.transform = `translateX(-${SWIPE_REVEAL_W}px)`;
        }
      } else {
        if (dx < -SWIPE_THRESHOLD) {
          // Close any other open row first
          if (openSwipeRow && openSwipeRow !== wrap) closeSwipeRow(openSwipeRow);
          content.style.transform = `translateX(-${SWIPE_REVEAL_W}px)`;
          openSwipeRow = wrap;
        } else {
          content.style.transform = 'translateX(0)';
        }
      }
    });
  });
}

// ============================================================
// REST TIMER
// ============================================================

function startRestTimer(seconds) {
  if (restTimerInterval) {
    clearInterval(restTimerInterval);
    restTimerInterval = null;
  }

  restTimerRemaining = seconds;
  renderRestTimer();

  restTimerInterval = setInterval(() => {
    restTimerRemaining--;
    const el = document.getElementById('rest-timer-time');
    if (el) el.textContent = formatDuration(restTimerRemaining);

    if (restTimerRemaining <= 0) {
      clearInterval(restTimerInterval);
      restTimerInterval = null;
      removeRestTimerBar();
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
  }, 1000);
}

function renderRestTimer() {
  removeRestTimerBar();
  const bar = document.createElement('div');
  bar.id        = 'rest-timer-bar';
  bar.className = 'rest-timer-bar';
  bar.innerHTML = `
    <span class="rest-timer-label">Rest</span>
    <span class="rest-timer-time" id="rest-timer-time">${formatDuration(restTimerRemaining)}</span>
    <button class="rest-timer-skip" onclick="skipRestTimer()">Skip</button>`;

  // Insert right below the top bar
  const overlay  = document.getElementById('view-active-workout');
  const topBar   = overlay.querySelector('.aw-top-bar');
  topBar.insertAdjacentElement('afterend', bar);
}

function removeRestTimerBar() {
  const el = document.getElementById('rest-timer-bar');
  if (el) el.remove();
}

function skipRestTimer() {
  if (restTimerInterval) { clearInterval(restTimerInterval); restTimerInterval = null; }
  removeRestTimerBar();
}

// ============================================================
// WORKOUT TIMER
// ============================================================

function startWorkoutTimer() {
  if (workoutTimerInterval) clearInterval(workoutTimerInterval);
  workoutTimerInterval = setInterval(() => {
    const el = document.getElementById('workout-elapsed');
    if (el && state.activeWorkout) el.textContent = formatElapsed(state.activeWorkout.startTime);
  }, 1000);
}

function stopWorkoutTimer() {
  if (workoutTimerInterval) { clearInterval(workoutTimerInterval); workoutTimerInterval = null; }
}

// ============================================================
// FINISH / CANCEL WORKOUT
// ============================================================

function finishWorkout() {
  const aw = state.activeWorkout;
  if (!aw) return;

  const completedSets = aw.exercises.flatMap(e => e.sets).filter(s => s.completed).length;
  const totalSets     = aw.exercises.flatMap(e => e.sets).length;

  if (completedSets === 0) {
    if (!confirm('No sets completed. Discard workout?')) return;
    cancelWorkout(true);
    return;
  }
  if (completedSets < totalSets) {
    if (!confirm(`${completedSets} of ${totalSets} sets completed. Finish anyway?`)) return;
  }

  const duration = Math.floor((Date.now() - aw.startTime) / 1000);
  const session = {
    id:          uid(),
    workoutId:   aw.workoutId,
    workoutName: aw.workoutName,
    date:        new Date(aw.startTime).toISOString(),
    duration,
    exercises:   aw.exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      sets:       ex.sets.map(s => ({ weight: s.weight, reps: s.reps, completed: s.completed })),
    })),
  };

  state.sessions.push(session);
  saveData();

  cleanupWorkout();
  navigate('history');
}

function cancelWorkout(skipConfirm = false) {
  if (!state.activeWorkout) return;
  if (!skipConfirm && !confirm('Cancel workout? Progress will be lost.')) return;
  cleanupWorkout();
  navigate('workouts');
}

function cleanupWorkout() {
  stopWorkoutTimer();
  if (restTimerInterval) { clearInterval(restTimerInterval); restTimerInterval = null; }
  removeRestTimerBar();
  state.activeWorkout = null;
  document.getElementById('view-active-workout').classList.add('hidden');
}

// ============================================================
// HISTORY VIEW
// ============================================================

function renderHistoryView() {
  const container = document.getElementById('history-list');
  if (!state.sessions.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No sessions yet.</p>
        <p class="text-secondary" style="font-size:14px">Finish a workout to see it here.</p>
      </div>`;
    return;
  }

  const sorted = [...state.sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

  container.innerHTML = sorted.map(session => {
    const sets   = session.exercises.reduce((n, e) => n + e.sets.filter(s => s.completed).length, 0);
    const vol    = session.exercises.reduce((n, e) =>
      n + e.sets.filter(s => s.completed).reduce((v, s) => v + (s.weight * s.reps), 0), 0);
    const dur    = formatDuration(session.duration);

    return `
      <div class="history-card" onclick="openSessionDetail('${session.id}')">
        <div class="history-card-header">
          <h3 class="history-card-name">${session.workoutName}</h3>
          <span class="history-card-date">${formatDate(session.date)}</span>
        </div>
        <div class="history-card-stats">
          <span>${sets} sets</span>
          ${vol > 0 ? `<span>${vol.toLocaleString()} lbs</span>` : ''}
          <span>${dur}</span>
        </div>
      </div>`;
  }).join('');
}

function openSessionDetail(sessionId) {
  const session = state.sessions.find(s => s.id === sessionId);
  if (!session) return;

  document.getElementById('session-detail-title').textContent    = session.workoutName;
  document.getElementById('session-detail-date').textContent     = formatDate(session.date);
  document.getElementById('session-detail-duration').textContent = formatDuration(session.duration);

  document.getElementById('session-detail-body').innerHTML = session.exercises.map(ex => {
    const exercise = getExercise(ex.exerciseId);
    const done     = ex.sets.filter(s => s.completed);
    if (!done.length) return '';
    return `
      <div class="session-exercise">
        <h4>${exercise?.name || 'Unknown'}</h4>
        <div class="session-sets">
          ${done.map((s, i) => `
            <span class="session-set-badge">
              ${s.weight > 0 ? `${s.weight}lb × ` : ''}${s.reps} reps
            </span>`).join('')}
        </div>
      </div>`;
  }).join('');

  openModal('modal-session-detail');
}

// ============================================================
// EVENT LISTENERS
// ============================================================

function setupListeners() {
  // Bottom nav
  document.querySelectorAll('.nav-item').forEach(btn =>
    btn.addEventListener('click', () => navigate(btn.dataset.view))
  );

  // Backdrop tap → close modals (but not if active workout overlay is the issue)
  document.getElementById('modal-backdrop').addEventListener('click', closeAllModals);

  // Header buttons
  document.getElementById('btn-add-workout').addEventListener('click', () => openWorkoutEditor());
  document.getElementById('btn-add-exercise').addEventListener('click', () => openExerciseEditor());

  // Workout detail
  document.getElementById('btn-close-detail').addEventListener('click', () => closeModal('modal-workout-detail'));

  // Workout editor
  document.getElementById('btn-cancel-edit').addEventListener('click', () => closeModal('modal-edit-workout'));
  document.getElementById('btn-save-workout').addEventListener('click', saveWorkout);
  document.getElementById('btn-add-exercise-to-workout').addEventListener('click', () => {
    openExercisePicker(exerciseId => {
      if (editorExercises.some(e => e.exerciseId === exerciseId)) {
        alert('Already added. Change sets/reps above.');
        return;
      }
      editorExercises.push({ exerciseId, sets: 3, reps: 10, restSeconds: 120 });
      renderEditorExercises();
    });
  });
  document.getElementById('btn-delete-workout').addEventListener('click', () => {
    if (!editingWorkoutId) return;
    const w = state.workouts.find(w => w.id === editingWorkoutId);
    if (!confirm(`Delete "${w?.name}"?`)) return;
    state.workouts = state.workouts.filter(w => w.id !== editingWorkoutId);
    saveData();
    closeModal('modal-edit-workout');
    renderWorkoutsView();
  });

  // Exercise picker
  document.getElementById('btn-close-picker').addEventListener('click', () => closeModal('modal-exercise-picker'));
  document.getElementById('exercise-picker-search').addEventListener('input', e =>
    renderExercisePicker(e.target.value)
  );

  // Exercise editor
  document.getElementById('btn-cancel-exercise').addEventListener('click', () => closeModal('modal-exercise-editor'));
  document.getElementById('btn-save-exercise').addEventListener('click', saveExercise);
  document.getElementById('btn-delete-exercise').addEventListener('click', deleteExercise);

  // Active workout
  document.getElementById('btn-finish-workout').addEventListener('click', finishWorkout);
  document.getElementById('btn-cancel-workout').addEventListener('click', () => cancelWorkout());

  // Session detail
  document.getElementById('btn-close-session').addEventListener('click', () => closeModal('modal-session-detail'));

  // Action sheet cancel
  document.getElementById('btn-close-action-sheet').addEventListener('click', () => closeModal('modal-action-sheet'));
}

// ============================================================
// INIT
// ============================================================

function init() {
  loadData();
  setupListeners();
  navigate('workouts');

  // Register service worker for offline / PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);

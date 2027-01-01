const TASKS_KEY = "todo-app.tasks";
const THEME_KEY = "todo-app.theme";

// localStorage can be blocked, full or hold invalid data. None of that may break
// the app: it then starts with the defaults and works without saving.
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // not saved
  }
}

function isTask(item) {
  return (
    typeof item?.task === "string" &&
    item.task.trim() !== "" &&
    typeof item.isComplete === "boolean"
  );
}

export function loadTasks() {
  const saved = read(TASKS_KEY);
  if (!Array.isArray(saved)) return [];
  // New ids, so that invalid or duplicate saved ids cannot mix up two tasks
  return saved.filter(isTask).map(({ task, isComplete }, index) => ({
    task,
    id: index,
    isComplete,
  }));
}

export function saveTasks(tasks) {
  write(TASKS_KEY, tasks);
}

export function loadIsDarkMode() {
  return read(THEME_KEY) === "dark";
}

export function saveIsDarkMode(isDarkMode) {
  write(THEME_KEY, isDarkMode ? "dark" : "light");
}

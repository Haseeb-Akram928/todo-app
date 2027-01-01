export default function Footer({
  todoList,
  filter,
  setFilter,
  clearCompleted,
}) {
  const activeTasks = todoList.filter((task) => !task.isComplete);

  return (
    <footer className="footer">
      <p className="total_length" role="status">
        {activeTasks.length} {activeTasks.length === 1 ? "item" : "items"} left
      </p>
      <div className="mid-btns">
        <button
          type="button"
          className="btn"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          type="button"
          className="btn"
          aria-pressed={filter === "active"}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          type="button"
          className="btn"
          aria-pressed={filter === "completed"}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
      <div className="clear_comp">
        <button
          type="button"
          className="btn"
          onClick={clearCompleted}
          disabled={!todoList.some((task) => task.isComplete)}
        >
          Clear Completed
        </button>
      </div>
    </footer>
  );
}

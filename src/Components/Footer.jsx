export default function Footer({ todoList, setFilter, clearCompleted }) {
  const activeTasks = todoList.filter((task) => !task.isComplete);

  return (
    <footer className="footer">
      <p className="total_length">
        {activeTasks.length ? activeTasks.length : ""}
      </p>
      <div className="mid_btns">
        <button className="btn" onClick={() => setFilter("all")}>
          All
        </button>
        <button className="btn" onClick={() => setFilter("active")}>
          Active
        </button>
        <button className="btn" onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>
      <div className="clear_comp">
        <button
          className="btn"
          onClick={clearCompleted}
          disabled={!todoList.some((task) => task.isComplete)}
        >
          Clear Complete
        </button>
      </div>
    </footer>
  );
}

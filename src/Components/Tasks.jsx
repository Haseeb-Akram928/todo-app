import Task from "./Task";
import Footer from "./Footer";

export default function Tasks({
  todoList,
  handleDeletedTask,
  handleCompletedTask,
  allTasks,
  filter,
  setFilter,
  clearCompleted,
}) {
  return (
    <>
      {allTasks.length === 0 ? null : (
        <div className="task-container">
          {todoList.length === 0 && (
            <p className="empty-message">No {filter} tasks</p>
          )}
          {todoList.map((task) => (
            <Task
              key={task.id}
              {...task}
              handleDeletedTask={handleDeletedTask}
              handleCompletedTask={handleCompletedTask}
            />
          ))}
          <Footer
            todoList={allTasks}
            filter={filter}
            setFilter={setFilter}
            clearCompleted={clearCompleted}
          />
        </div>
      )}
    </>
  );
}

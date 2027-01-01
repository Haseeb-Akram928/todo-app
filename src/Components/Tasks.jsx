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
      {todoList.length === 0 ? null : (
        <div className="task-container">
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

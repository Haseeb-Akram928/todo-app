import { useState, useEffect } from "react";
import Header from "./Components/Header";
import Input from "./Components/Input";
import Tasks from "./Components/Tasks";
import {
  loadIsDarkMode,
  loadTasks,
  saveIsDarkMode,
  saveTasks,
} from "./storage";
import "./App.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(loadIsDarkMode);
  const [todoList, setTodoList] = useState(loadTasks);
  const [taskText, setTaskText] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTodos = todoList.filter((task) => {
    if (filter === "active") return !task.isComplete;
    if (filter === "completed") return task.isComplete;
    return true;
  });

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
    saveIsDarkMode(isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    saveTasks(todoList);
  }, [todoList]);

  function handleAddTask() {
    const task = taskText.trim();
    if (task === "") return;
    const newTask = {
      task,
      id: Date.now(),
      isComplete: false,
    };
    setTodoList((prevTasks) => [...prevTasks, newTask]);
    // The filter is hidden while the list is empty, it must not hide the first task
    if (todoList.length === 0) setFilter("all");
    setTaskText("");
  }

  function handleDeletedTask(id) {
    setTodoList((tasks) => tasks.filter((task) => task.id !== id));
  }

  function handleCompletedTask(id) {
    const updatedTasks = todoList.map((task) =>
      task.id === id ? { ...task, isComplete: !task.isComplete } : task
    );

    setTodoList(updatedTasks);
  }

  function clearCompleted() {
    setTodoList((prev) => prev.filter((task) => !task.isComplete));
  }
  return (
    <div className="container">
      <div
        className={`upper_section ${
          isDarkMode ? "upperSecdark" : "upperSeclight"
        }`}
      ></div>
      <div className="lower_section"></div>
      <div className="app_container">
        <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        <Input
          taskText={taskText}
          setTaskText={setTaskText}
          handleAddTask={handleAddTask}
        />
        <Tasks
          todoList={filteredTodos} //using filtered list
          handleDeletedTask={handleDeletedTask}
          handleCompletedTask={handleCompletedTask}
          allTasks={todoList}
          filter={filter}
          setFilter={setFilter}
          clearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
}

export default App;

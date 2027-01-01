import circle from "../assets/images/circle.svg";
export default function Input({ taskText, setTaskText, handleAddTask }) {
  return (
    <div className="input-container">
      <img src={circle} alt="" className="icon" />
      <input
        type="text"
        aria-label="New todo"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        onKeyDown={(e) => {
          // Enter also confirms IME input (e.g. Japanese), which must not submit
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            handleAddTask();
          }
        }}
        placeholder="Create a new todo..."
      />
    </div>
  );
}

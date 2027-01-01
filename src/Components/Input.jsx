import circle from "../assets/images/circle.svg";
export default function Input({ taskText, setTaskText, handleAddTask }) {
  return (
    <div className="input-container">
      <img src={circle} alt="icon" className="icon" />
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && taskText.trim !== "") {
            handleAddTask();
          }
        }}
        placeholder="Creae a new todo..."
      />
    </div>
  );
}

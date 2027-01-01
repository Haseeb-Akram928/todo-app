import circle from "../assets/images/circle.svg";
import cross from "../assets/images/icon-cross.svg";
import check from "../assets/images/icon-check.svg";
export default function Task({
  task,
  id,
  isComplete,
  handleDeletedTask,
  handleCompletedTask,
}) {
  return (
    <div className="task">
      <div className="utility-div">
        <img
          src={isComplete ? check : circle}
          alt="circle"
          className={`${isComplete ? "check-icon" : "circle-icon"}`}
          onClick={() => handleCompletedTask(id)}
        />
        <p className={`task-text ${isComplete ? "task-text-active" : ""}`}>
          {task}
        </p>
      </div>

      <img
        src={cross}
        alt="delete"
        className="cross-icon"
        onClick={() => handleDeletedTask(id)}
      />
    </div>
  );
}

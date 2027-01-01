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
        <button
          type="button"
          role="checkbox"
          aria-checked={isComplete}
          aria-label={`Complete ${task}`}
          className="icon-btn"
          onClick={() => handleCompletedTask(id)}
        >
          <img
            src={isComplete ? check : circle}
            alt=""
            className={`${isComplete ? "check-icon" : "circle-icon"}`}
          />
        </button>
        <p className={`task-text ${isComplete ? "task-text-active" : ""}`}>
          {task}
        </p>
      </div>

      <button
        type="button"
        className="icon-btn"
        aria-label={`Delete ${task}`}
        onClick={() => handleDeletedTask(id)}
      >
        <img src={cross} alt="" className="cross-icon" />
      </button>
    </div>
  );
}

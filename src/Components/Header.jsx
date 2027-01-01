import sun from "../assets/images/icon-sun.svg";
import moon from "../assets/images/icon-moon.svg";

export default function Header({ isDarkMode, setIsDarkMode }) {
  return (
    <header className="header">
      <h1>Todo</h1>
      <button
        type="button"
        className="icon-btn"
        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => setIsDarkMode((prevState) => !prevState)}
      >
        <img src={isDarkMode ? moon : sun} alt="" className="icon" />
      </button>
    </header>
  );
}

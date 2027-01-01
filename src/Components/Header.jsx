import sun from "../assets/images/icon-sun.svg";
import moon from "../assets/images/icon-moon.svg";

export default function Header({ isDarkMode, setIsDarkMode }) {
  return (
    <header className="header">
      <h1>Todo</h1>
      <img
        src={isDarkMode ? moon : sun}
        alt="bg-color-toggle Icon"
        onClick={() => setIsDarkMode((prevState) => !prevState)}
        className="icon"
      />
    </header>
  );
}

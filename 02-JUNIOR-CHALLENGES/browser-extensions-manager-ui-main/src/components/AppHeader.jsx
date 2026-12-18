import darkLogo from "../assets/images/logo2.svg";
import lightLogo from "../assets/images/logo.svg";
import moonIcon from "../assets/images/icon-moon.svg";
import sunIcon from "../assets/images/icon-sun.svg";

export function AppHeader({ toggleTheme, theme }) {
  return (
    <header className="app-header">
      {theme === "dark" ? <img src={darkLogo} /> : <img src={lightLogo} />}
      <button className="app-header__button-light-mode" onClick={toggleTheme}>
        {theme === "dark" ? <img src={sunIcon} /> : <img src={moonIcon} />}
      </button>
    </header>
  );
}

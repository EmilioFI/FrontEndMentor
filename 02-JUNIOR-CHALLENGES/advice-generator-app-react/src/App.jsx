import divider from "./assets/pattern-divider-desktop.svg";
import dice from "./assets/icon-dice.svg";
import { useAdvice } from "./hooks/hooks.js";

function App() {
  const { advice, loading, cargar } = useAdvice();
  return (
    <main className="advice-generator">
      <span className="advice-id">ADVICE #{advice.id}</span>
      <span className="advice-text">"{advice.text}"</span>
      <div className="divider">
        <img src={divider} alt="" />
      </div>

      <button
        onClick={cargar}
        disabled={loading}
        className="advice-button"
        aria-label="get new advice"
      >
        <img src={dice} alt="" width="24" height="24" />
      </button>
    </main>
  );
}

export default App;

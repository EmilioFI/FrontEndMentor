import { useState, useEffect } from "react";
import divider from "./assets/pattern-divider-desktop.svg";
import dice from "./assets/icon-dice.svg";

function App() {
  const [advice, setAdvice] = useState({ id: "", text: "" });

  const [loading, setLoading] = useState(false);

  async function obtenerConsejo() {
    setLoading(true);
    try {
      const respuesta = await fetch(`https://api.adviceslip.com/advice`);
      const respuestaJson = await respuesta.json();

      return {
        id: respuestaJson.slip.id,
        text: respuestaJson.slip.advice,
      };
    } catch {
      return {
        id: "",
        text: "No se pudo cargar el consejo",
      };
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function cargar() {
      const consejo = await obtenerConsejo();
      setAdvice(consejo);
    }
    cargar();
  }, []);

  return (
    <main className="advice-generator">
      <span className="advice-id">ADVICE #{advice.id}</span>
      <span className="advice-text">"{advice.text}"</span>
      <div className="divider">
        <img src={divider} alt="" />
      </div>

      <button
        onClick={async () => setAdvice(await obtenerConsejo())}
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

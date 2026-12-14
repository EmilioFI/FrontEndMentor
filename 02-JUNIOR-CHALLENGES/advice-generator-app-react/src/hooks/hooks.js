import { useState, useEffect } from "react";
import { obtenerConsejo } from "../services/services.js";

export const useAdvice = () => {
  const [advice, setAdvice] = useState({ id: "", text: "" });

  const [loading, setLoading] = useState(true);

  const cargar = async () => {
    setLoading(true);
    setAdvice(await obtenerConsejo());
    setLoading(false);
  };

  useEffect(() => {
    obtenerConsejo()
      .then(setAdvice)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { advice, loading, cargar };
};

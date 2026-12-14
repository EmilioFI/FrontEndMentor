import { useState, useEffect } from "react";
import data from "../data/data.json";

const totalCards = data.length;

export const useTestimonial = () => {
  const [indexCard, setIndexCard] = useState(0);

  function prevCard() {
    setIndexCard((prev) => (prev > 0 ? prev - 1 : totalCards - 1));
  }

  function nextCard() {
    setIndexCard((prev) => (prev < totalCards - 1 ? prev + 1 : 0));
  }

  useEffect(() => {
    function alPulsarTecla(e) {
      if (e.key === "ArrowRight") {
        nextCard();
      }
      if (e.key === "ArrowLeft") {
        prevCard();
      }
    }
    window.addEventListener("keydown", alPulsarTecla);

    return () => {
      window.removeEventListener("keydown", alPulsarTecla);
    };
  }, []);

  return { data, indexCard, prevCard, nextCard };
};

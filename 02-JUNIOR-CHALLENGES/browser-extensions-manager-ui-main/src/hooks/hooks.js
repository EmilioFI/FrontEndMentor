import { useState, useEffect } from "react";
import data from "../data/data.json";

export const useExtensions = () => {
  const [extensions, setExtensions] = useState(data);
  const [modeExtension, setModeExtension] = useState("All");

  function toggleExtension(name) {
    setExtensions((prev) => {
      const newData = prev.map((e) => {
        if (e.name === name) {
          return {
            ...e,
            isActive: !e.isActive,
          };
        }
        return e;
      });
      return newData;
    });
  }

  function removeItem(name) {
    setExtensions((prev) => {
      const newData = prev.filter((e) => e.name !== name);
      return newData;
    });
  }

  return {
    toggleExtension,
    removeItem,
    extensions,
    modeExtension,
    setModeExtension,
  };
};

export const useTheme = () => {
  const [theme, setTheme] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return { theme, toggleTheme };
};

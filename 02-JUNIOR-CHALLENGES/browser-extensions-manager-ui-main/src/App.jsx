import "./index.css";
import { useExtensions, useTheme } from "./hooks/hooks.js";
import { ExtensionCard } from "./components/ExtensionCard";
import { ExtensionsHeader } from "./components/ExtensionsHeader";
import { AppHeader } from "./components/AppHeader";

const modeOptions = { All: "all", Active: true, Inactive: false };

function App() {
  const { theme, toggleTheme } = useTheme();

  const {
    toggleExtension,
    removeItem,
    extensions,
    modeExtension,
    setModeExtension,
  } = useExtensions();

  return (
    <>
      <AppHeader toggleTheme={toggleTheme} theme={theme} />
      <main className="extensions">
        <ExtensionsHeader
          modeExtension={modeExtension}
          setModeExtension={setModeExtension}
          modes={modeOptions}
        />
        <section className="extensions__list">
          {extensions
            .filter(
              (item) =>
                modeExtension == "All" ||
                modeOptions[modeExtension] === item.isActive,
            )
            .map((item) => (
              <ExtensionCard
                key={item.name}
                logo={item.logo}
                name={item.name}
                description={item.description}
                isActive={item.isActive}
                toggleExtension={toggleExtension}
                removeItem={removeItem}
              />
            ))}
        </section>
      </main>
    </>
  );
}

export default App;

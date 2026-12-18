export function ExtensionsHeader({ modes, modeExtension, setModeExtension }) {
  return (
    <header className="extensions__header">
      <h1 className="extensions__header-title">Extensions List</h1>
      <div className="extensions__header-buttons">
        {Object.keys(modes).map((key) => (
          <button
            key={key}
            className={`extensions__mode-view-button ${modeExtension === key ? "selected" : ""}`}
            onClick={() => setModeExtension(key)}
          >
            {key}
          </button>
        ))}
      </div>
    </header>
  );
}

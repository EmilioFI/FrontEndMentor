export function ExtensionCard({
  logo,
  name,
  description,
  isActive,
  toggleExtension,
  removeItem,
}) {
  return (
    <article className="extension-card">
      <img className="extension-card__icon" src={`src/${logo}`} />
      <span className="extension-card__name">{name}</span>
      <span className="extension-card__description">{description}</span>
      <button
        className="extension-card__remove-button"
        onClick={() => removeItem(name)}
      >
        Remove
      </button>
      <button
        className={`extension-card__toggle ${isActive === true ? "on" : ""}`}
        role="switch"
        aria-checked="false"
        aria-labelledby="theme-label"
        onClick={() => {
          toggleExtension(name);
        }}
      >
        <div className={`slider ${isActive === true ? "on" : ""}`}></div>
      </button>
    </article>
  );
}

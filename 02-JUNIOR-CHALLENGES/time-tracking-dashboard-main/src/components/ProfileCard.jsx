import image from "../assets/image-jeremy.png";

export function ProfileCard({ setPeriod, periodStates, periodSelected }) {
  return (
    <section className="profilecard">
      <div className="profilecard__panel">
        <img className="profilecard__image" src={image} />
        <span className="profilecard__greeting">Report for</span>
        <span className="profilecard__user-name">Jeremy Robson</span>
      </div>
      <div className="profilecard__periods">
        {periodStates.map((item) => (
          <button
            className="profilecard__period-selector"
            type="button"
            aria-pressed={item === periodSelected}
            key={item}
            onClick={() => setPeriod(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
}

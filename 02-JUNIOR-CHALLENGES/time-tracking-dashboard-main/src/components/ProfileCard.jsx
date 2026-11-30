import image from "../assets/image-jeremy.png";

export function ProfileCard({ setPeriod, periodStates, periodSelected }) {
  return (
    <section className="profilecard">
      <img className="profilecard__image" src={image} />
      <span>Report for</span>
      <span className="profilecard__user-name">Jeremy Robson</span>
      {periodStates.map((item) => (
        <button
          className="profilecard__period"
          type="button"
          aria-pressed={item === periodSelected}
          key={item}
          onClick={() => setPeriod(item)}
        >
          {item}
        </button>
      ))}
    </section>
  );
}

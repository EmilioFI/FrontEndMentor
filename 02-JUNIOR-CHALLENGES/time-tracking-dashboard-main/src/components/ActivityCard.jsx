import ellipsis from "../assets/icon-ellipsis.svg";

const periodLabels = {
  daily: "Last Day",
  weekly: "Last Week",
  monthly: "Last Month",
};

const activityClasses = {
  Work: "work",
  Play: "play",
  Study: "study",
  Exercise: "exercise",
  Social: "social",
  "Self Care": "self-care",
};

export function ActivityCard({ title, current, previous, period }) {
  const className = `activity-card ${activityClasses[title]}`;
  return (
    <section className={className}>
      <div className="activity-card__panel">
        <span className="activity-card__name">{title}</span>
        <img
          className="activity-card__ellipsis"
          src={ellipsis}
          alt="ellipsis"
        />
        <span className="activity-card__time">{current}hrs</span>

        <span className="activity-card__last-time">
          {periodLabels[period]} - {previous}hrs
        </span>
      </div>
    </section>
  );
}

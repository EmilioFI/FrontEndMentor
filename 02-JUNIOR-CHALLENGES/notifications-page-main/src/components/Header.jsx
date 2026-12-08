export function Header({ allRead, newNots }) {
  return (
    <header className="notification-header">
      <span className="notification-header__title">
        Notifications{" "}
        <span className="notification-header__count">{newNots}</span>
      </span>
      <button className="notification-header__button" onClick={allRead}>
        Mark all as read
      </button>
    </header>
  );
}

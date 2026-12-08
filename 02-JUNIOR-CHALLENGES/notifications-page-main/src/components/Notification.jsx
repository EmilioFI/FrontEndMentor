function targetDataManager(target) {
  if (target === null) return [null, null, null];
  return [target.type, target.title, target.image];
}

export function Notification({
  markAsRead,
  userName,
  avatar,
  action,
  target,
  message,
  time,
  isRead,
}) {
  const imageUrl = `../src/assets/${avatar}`;
  const [targetType, targetTitle, targetImage] = targetDataManager(target);

  const noReadStyle = !isRead ? " no-read" : "";
  const groupLinkStyle = targetType === "group" ? " group" : "";

  return (
    <article
      onClick={markAsRead}
      className={`notification-element${noReadStyle}`}
    >
      <img
        className="notification-element__avatar"
        src={imageUrl}
        alt={`${userName} avatar`}
      />
      <div className="notification-element__description">
        <span className="notification-element__user-name">{userName} </span>
        <span className="notification-element__action">{action} </span>
        {targetTitle && (
          <span className={`notification-element__target${groupLinkStyle}`}>
            {targetTitle}{" "}
          </span>
        )}
        <div className={`notification-element__flag${noReadStyle}`}></div>
      </div>
      {targetImage && (
        <img
          className="notification-element__picture"
          src={`../src/assets/${targetImage}`}
        />
      )}
      <span className="notificaton-element__time">{time}</span>

      {message && (
        <span className="notification-element__message">{message}</span>
      )}
    </article>
  );
}

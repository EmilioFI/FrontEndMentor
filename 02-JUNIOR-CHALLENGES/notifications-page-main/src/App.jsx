import "./index.css";
import data from "./data/data.json";
import { Notification } from "./components/Notification";
import { Header } from "./components/Header";
import { useState } from "react";

function App() {
  const [notifications, setNotifications] = useState(data);

  const newNots = notifications.filter((item) => !item.isRead).length;

  function allRead() {
    setNotifications((prev) =>
      prev.map((item) => {
        return { ...item, isRead: true };
      }),
    );
  }

  function markAsRead(id) {
    setNotifications((prev) => {
      const nuevaLista = prev.map((n) => {
        if (n.id === id) {
          return {
            id: n.id,
            user: n.user,
            action: n.action,
            target: n.target,
            message: n.message,
            time: n.time,
            isRead: true,
          };
        }
        return n;
      });
      return nuevaLista;
    });
  }
  // VERSION COMPACTA, USANDO EL OPERADOR TERNARIO Y ... PARA MANTENER EL RESTO DE LAS PROPIEDADES DEL OBJETO
  //function markAsRead(id) {
  //    setNotifications((prev) =>
  //      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
  //    );
  //  }

  return (
    <main className="notification-main">
      <Header
        allRead={allRead}
        newNots={newNots}
        setNotifications={setNotifications}
      />
      <section className="notification-section">
        {notifications.map((item) => (
          <Notification
            markAsRead={() => markAsRead(item.id)}
            key={item.id}
            userName={item.user.name}
            avatar={item.user.avatar}
            action={item.action}
            target={item.target}
            message={item.message}
            time={item.time}
            isRead={item.isRead}
          />
        ))}
      </section>
    </main>
  );
}

export default App;

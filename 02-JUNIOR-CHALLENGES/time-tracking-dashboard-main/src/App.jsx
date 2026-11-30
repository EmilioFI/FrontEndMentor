import { useState } from "react";
import "./App.css";
import { ProfileCard } from "./components/ProfileCard";
import { ActivityCard } from "./components/ActivityCard";
import data from "./data/data.json";

function App() {
  const periodStates = ["daily", "weekly", "monthly"];
  const [period, setPeriod] = useState(periodStates[1]);

  return (
    <main className="dashboard">
      <ProfileCard
        setPeriod={setPeriod}
        periodStates={periodStates}
        periodSelected={period}
      />

      {data.map((item) => (
        <ActivityCard
          key={item.title}
          title={item.title}
          current={item.timeframes[period].current}
          previous={item.timeframes[period].previous}
          period={period}
        />
      ))}
    </main>
  );
}

export default App;

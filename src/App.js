import { useState,useEffect  } from "react";
import HabitForm from "./components/HabitForm";
import HabitItem from "./components/HabitItem";
import Heatmap from "./components/Heatmap";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [habits, setHabits] = useState(() => {
  const saved = localStorage.getItem("habits");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  
  localStorage.setItem("habits", JSON.stringify(habits));
}, [habits]);


 
const addHabit = (name) => {
  const newHabit = {
    id: Date.now(),
    name,
    history: [] // ✅ VERY IMPORTANT
  };

  setHabits([...habits, newHabit]);
}; 


  const deleteHabit = (id) => {
    const updated = habits.filter((habit) => habit.id !== id);
    setHabits(updated);
  };

const markDone = (id) => {
  const today = new Date().toDateString();

  const updatedHabits = habits.map((habit) => {
    if (habit.id === id) {

      const history = habit.history || []; // ✅ FIX

      if (!history.includes(today)) {
        return {
          ...habit,
          history: [...history, today]
        };
      }
    }
    return habit;
  });

  setHabits(updatedHabits);
};
const calculateStreak = (history = []) => {
  if (!history || history.length === 0) return 0;

  let streak = 0;

  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i]) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

  return (
  <div className={darkMode ? "dark" : "light"}>
    <div className="container">

      <h1>🚀 Smart Habit Tracker</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <HabitForm addHabit={addHabit} />

      {habits.length === 0 && <p>No habits yet. Start adding!</p>}

      {habits.map((habit) => {
        const streak = calculateStreak(habit.history);

        return (
          <div key={habit.id} className="habit-card">

            <HabitItem
              habit={habit}
              deleteHabit={deleteHabit}
              markDone={markDone}
            />

            <p className="streak">🔥 Streak: {streak}</p>

            {streak >= 5 && <p>🚀 Amazing consistency!</p>}
          </div>
        );
      })}

      <Heatmap habits={habits} />

    </div>
  </div>
);
}

export default App;
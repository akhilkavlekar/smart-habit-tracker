function HabitItem({ habit, deleteHabit, markDone }) {
  return (
    <div>
      <h3>{habit.name}</h3>
      <p>Streak: {habit.streak}</p>

      <button onClick={() => markDone(habit.id)}>
        Done Today ✅
      </button>

      <button onClick={() => deleteHabit(habit.id)}>
        Delete
      </button>
    </div>
  );
}

export default HabitItem;
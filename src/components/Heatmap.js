import React from "react";

function Heatmap({ habits }) {
  const days = 30; // last 30 days
  const today = new Date();

  const getDates = () => {
    let arr = [];
    for (let i = days - 1; i >= 0; i--) {
      let d = new Date();
      d.setDate(today.getDate() - i);
      arr.push(d.toDateString());
    }
    return arr;
  };

  const dates = getDates();

const isCompleted = (date) => {
  return habits.some((habit) =>
    habit.history?.includes(date)
  );
};
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: "5px", marginTop: "20px" }}>
      {dates.map((date, index) => (
        <div
          key={index}
          title={date}
          style={{
            width: "20px",
            height: "20px",
           backgroundColor: isCompleted(date) ? "#00c853" : "#e0e0e0",
          }}
        />
      ))}
    </div>
  );
}

export default Heatmap;
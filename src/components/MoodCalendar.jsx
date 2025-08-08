// src/components/MoodCalendar.jsx
import React from "react";
import { getWeekMoods } from "../utils/storage";

function MoodCalendar() {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const moodData = getWeekMoods();

  return (
    <div className="mood-calendar">
      <h2>This Week's Mood</h2>
      <div className="calendar-grid">
        {weekDays.map((day, index) => (
          <div className="calendar-cell" key={index}>
            <span className="day">{day}</span>
            <span className="mood">{moodData[day] || "🕳️"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MoodCalendar;

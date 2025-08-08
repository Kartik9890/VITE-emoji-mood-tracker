// src/App.jsx
import React from "react";
import "./styles/App.css";
import MoodSelector from "./components/MoodSelector";
import MoodCalendar from "./components/MoodCalendar";

function App() {
  return (
    <div className="app-container">
      <h1>🧠 Emoji Mood Tracker</h1>
      <MoodSelector />
      <MoodCalendar />
    </div>
  );
}

export default App;

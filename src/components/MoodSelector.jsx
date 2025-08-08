// src/components/MoodSelector.jsx
import React, { useState } from "react";
import { saveMoodForToday } from "../utils/storage";

const emojis = ["😄", "😐", "😢", "😠", "😴"];

function MoodSelector() {
  const [selected, setSelected] = useState(null);

  const handleSelect = (emoji) => {
    setSelected(emoji);
    saveMoodForToday(emoji);
    alert(`Mood saved for today: ${emoji}`);
  };

  return (
    <div className="mood-selector">
      <h2>How do you feel today?</h2>
      <div className="emoji-list">
        {emojis.map((emoji) => (
          <span
            key={emoji}
            className={`emoji ${selected === emoji ? "selected" : ""}`}
            onClick={() => handleSelect(emoji)}
          >
            {emoji}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;

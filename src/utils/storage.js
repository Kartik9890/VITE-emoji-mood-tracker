// src/utils/storage.js
const MOOD_KEY = 'emoji-mood-data';

export const saveMoodForToday = (emoji) => {
  const data = JSON.parse(localStorage.getItem(MOOD_KEY)) || {};
  const today = new Date();
  const day = today.toLocaleDateString('en-US', { weekday: 'short' }); // e.g. "Mon"
  data[day] = emoji;
  localStorage.setItem(MOOD_KEY, JSON.stringify(data));
};

export const getWeekMoods = () => {
  return JSON.parse(localStorage.getItem(MOOD_KEY)) || {};
};

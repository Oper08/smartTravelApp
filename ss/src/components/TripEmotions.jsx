import React, { useState } from 'react';
import './TripEmotions.css';

const emotionsList = [
  { name: 'Радость', emoji: '😊' },
  { name: 'Удивление', emoji: '😮' },
  { name: 'Грусть', emoji: '😢' },
  { name: 'Вдохновение', emoji: '🌟' },
  { name: 'Любовь', emoji: '❤️' },
  { name: 'Спокойствие', emoji: '😌' },
  { name: 'Адреналин', emoji: '🔥' },
];

const TripEmotions = ({ selectedEmotions, onSelect }) => {
  const [emotions, setEmotions] = useState(selectedEmotions || []);

  const toggleEmotion = (emotion) => {
    const updated = emotions.includes(emotion)
      ? emotions.filter((e) => e !== emotion)
      : [...emotions, emotion];
    setEmotions(updated);
    onSelect && onSelect(updated); // передаём наверх
  };

  return (
    <div className="trip-emotions">
      <h3>Какие эмоции вы испытывали в этой поездке?</h3>
      <div className="emotions-grid">
        {emotionsList.map((e) => (
          <div
            key={e.name}
            className={`emotion-card ${emotions.includes(e.name) ? 'selected' : ''}`}
            onClick={() => toggleEmotion(e.name)}
          >
            <span className="emoji">{e.emoji}</span>
            <span>{e.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripEmotions;

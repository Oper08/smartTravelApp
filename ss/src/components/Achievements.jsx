import React from 'react';
import './Achievements.css';

const mockAchievements = [
  { title: '🌍 Посетил 5 стран', unlocked: true },
  { title: '📸 Добавил 10 фото', unlocked: false },
  { title: '✈️ Совершил первую поездку', unlocked: true },
  { title: '🗺️ Нарисовал маршрут на карте', unlocked: true },
  { title: '❤️ Поделился публичным паспортом', unlocked: false },
];

const Achievements = () => {
  return (
    <div className="achievements-container">
      <h2>🏆 Мои достижения</h2>
      <div className="achievement-list">
        {mockAchievements.map((item, index) => (
          <div
            key={index}
            className={`achievement-card ${item.unlocked ? 'unlocked' : 'locked'}`}
          >
            <span>{item.title}</span>
            <span className="status">{item.unlocked ? '✅ Открыто' : '🔒 Заблокировано'}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;

import React from 'react';
import './PublicProfile.css';

// Мок-данные
const mockUser = {
  name: 'Ануар Сейсенбай',
  country: '🇰🇿 Казахстан',
  profilePicture: 'https://i.imgur.com/0y8Ftya.png',
  bio: 'Люблю путешествовать и сохранять каждое мгновение в цифровом паспорте ✈️',
  trips: [
    { id: 1, destination: 'Париж', date: '2025-06-10' },
    { id: 2, destination: 'Алматы', date: '2025-04-20' },
    { id: 3, destination: 'Сеул', date: '2024-12-30' },
  ],
};

const PublicProfile = () => {
  const formatDate = (dateStr) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('ru-RU', options);
  };

  return (
    <div className="public-profile-container">
      <div className="profile-header">
        <img src={mockUser.profilePicture} alt="Аватар" className="profile-img" />
        <div className="profile-info">
          <h2>{mockUser.name}</h2>
          <p className="country">{mockUser.country}</p>
          <p className="bio">“{mockUser.bio}”</p>
        </div>
      </div>

      <div className="profile-trips">
        <h3>🌍 Мои поездки:</h3>
        {mockUser.trips.length > 0 ? (
          <ul>
            {mockUser.trips.map((trip) => (
              <li key={trip.id}>
                <span>✈️ <strong>{trip.destination}</strong></span>
                <span className="trip-date"> — {formatDate(trip.date)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Пока нет добавленных поездок.</p>
        )}
      </div>
    </div>
  );
};

export default PublicProfile;

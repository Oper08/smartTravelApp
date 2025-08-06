import React, { useState, useEffect } from 'react';
import './cc.css';

const CreateTrip = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [locations, setLocations] = useState('');
  const [savedTrips, setSavedTrips] = useState([]);

  // Загрузка из localStorage при старте
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('trips')) || [];
    setSavedTrips(stored);
  }, []);

  // Обработка формы
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTrip = {
      title,
      description,
      startDate,
      endDate,
      locations: locations.split(',').map(loc => loc.trim()),
      id: Date.now()
    };

    const updatedTrips = [newTrip, ...savedTrips];
    setSavedTrips(updatedTrips);
    localStorage.setItem('trips', JSON.stringify(updatedTrips));

    // Очистка формы
    setTitle('');
    setDescription('');
    setStartDate('');
    setEndDate('');
    setLocations('');
  };

  return (
    <div className="create-trip">
      <h1>Создать новое путешествие</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Название путешествия:
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>

        <label>
          Описание:
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </label>

        <label>
          Дата начала:
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        </label>

        <label>
          Дата окончания:
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
        </label>

        <label>
          Локации (через запятую):
          <input type="text" value={locations} onChange={(e) => setLocations(e.target.value)} required />
        </label>

        <button type="submit">Создать путешествие</button>
      </form>

      <hr />

      <div className="trip-list">
        <h2>Сохранённые путешествия:</h2>
        {savedTrips.length === 0 ? (
          <p>Пока нет путешествий</p>
        ) : (
          savedTrips.map((trip) => (
            <div key={trip.id} className="trip-card">
              <h3>{trip.title}</h3>
              <p>{trip.description}</p>
              <p><strong>С {trip.startDate} по {trip.endDate}</strong></p>
              <p>Локации: {trip.locations.join(', ')}</p>
              <button className="share-button">🔗 Поделиться в профиле</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CreateTrip;

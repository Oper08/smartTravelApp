import React, { useState } from 'react';
import './tripDetails.css';

const TripDetails = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('Поездка в Париж');
  const [description, setDescription] = useState('Это была незабываемая поездка в Париж. Мы посетили Эйфелеву башню, Лувр и наслаждались круассанами на берегу Сены.');
  const [notes, setNotes] = useState('');
  const [checklist, setChecklist] = useState([
    { item: 'Паспорт', checked: false },
    { item: 'Билеты', checked: true },
    { item: 'Зарядка для телефона', checked: false },
  ]);

  const toggleChecklist = (index) => {
    const updated = [...checklist];
    updated[index].checked = !updated[index].checked;
    setChecklist(updated);
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm('Вы точно хотите удалить поездку?');
    if (confirmDelete) {
      alert('Поездка удалена!');
      // TODO: интеграция с API удаления
    }
  };

  return (
    <div className="trip-details">
      {isEditing ? (
        <input
          className="trip-title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      ) : (
        <h1 className="trip-title">{title}</h1>
      )}

      <div className="trip-section">
        <h2>Описание</h2>
        {isEditing ? (
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="trip-textarea"
          />
        ) : (
          <p>{description}</p>
        )}
      </div>

      <div className="trip-section map">
        <h2>Маршрут</h2>
        <div className="map-placeholder">
          <p>[карта]</p>
          <input type="file" accept="image/*" />
        </div>
      </div>

      

      <div className="trip-section gallery">
        <h2>Фотографии</h2>
        <div className="photo-placeholder">
          <p>[Галерея фотографий]</p>
          <input type="file" accept="image/*" multiple />
        </div>
      </div>

      <div className="trip-section tickets">
        <h2>Виртуальные билеты</h2>
        <div className="ticket-placeholder">
          <p>[билеты]</p>
          <input type="file" accept="image/*" />
        </div>
      </div>

      <div className="trip-section notes">
        <h2>Заметки</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="trip-textarea"
          placeholder="Ваши заметки..."
        />
      </div>

      <div className="trip-section checklist">
        <h2>Чек-лист</h2>
        <ul>
          {checklist.map((task, index) => (
            <li key={index} className="check-item">
              <label>
                <input
                  type="checkbox"
                  checked={task.checked}
                  onChange={() => toggleChecklist(index)}
                />
                {task.item}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="trip-actions">
        <button className="btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Сохранить' : 'Редактировать'}
        </button>
        <button className="btn delete" onClick={handleDelete}>
          Удалить
        </button>
      </div>
    </div>
  );
};

export default TripDetails;

import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './TripCalendar.css';

const TripCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('trip-events');
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    date: new Date(),
    note: '',
  });

  useEffect(() => {
    localStorage.setItem('trip-events', JSON.stringify(events));
  }, [events]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (form.note.trim()) {
      setEvents([...events, { date: form.date.toDateString(), note: form.note.trim() }]);
      setForm({ date: new Date(), note: '' });
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Очистить все события?")) {
      setEvents([]);
      localStorage.removeItem('trip-events');
    }
  };

  const filteredEvents = events.filter(
    (event) => new Date(event.date).toDateString() === selectedDate.toDateString()
  );

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const isEvent = events.some((event) => new Date(event.date).toDateString() === date.toDateString());
      return isEvent ? 'highlight' : null;
    }
  };

  return (
    <div className="calendar-container">
      <h2>📅 Календарь поездок</h2>
      <Calendar
        onChange={handleDateChange}
        value={selectedDate}
        tileClassName={tileClassName}
      />

      <form className="calendar-form" onSubmit={handleAddEvent}>
        <input
          type="date"
          name="date"
          value={form.date.toISOString().split('T')[0]}
          onChange={(e) => setForm({ ...form, date: new Date(e.target.value) })}
        />
        <textarea
          name="note"
          placeholder="Описание события (можно несколько строк)"
          value={form.note}
          onChange={handleInputChange}
          rows={3}
          style={{ resize: 'vertical' }}
        />
        <button type="submit">Добавить</button>
        <button type="button" onClick={handleClearAll} style={{ backgroundColor: '#e53935' }}>
          Очистить всё
        </button>
      </form>

      <div className="calendar-events">
        <h3>События на {selectedDate.toDateString()}:</h3>
        {filteredEvents.length === 0 ? (
          <p>Нет событий</p>
        ) : (
          <ul>
            {filteredEvents.map((event, idx) => (
              <li key={idx}>{event.note}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TripCalendar;

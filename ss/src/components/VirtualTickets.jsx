import React, { useState } from 'react';
import './VirtualTickets.css';

const VirtualTickets = ({ tickets, setTickets }) => {
  const [ticket, setTicket] = useState({
    type: '',
    date: '',
    description: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket({ ...ticket, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTicket({ ...ticket, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTicket = (e) => {
    e.preventDefault();
    if (!ticket.type || !ticket.date) return;
    setTickets([...tickets, ticket]);
    setTicket({ type: '', date: '', description: '', image: null });
  };

  return (
    <div className="virtual-tickets">
      <h3>Добавить виртуальный билет</h3>
      <form onSubmit={handleAddTicket} className="ticket-form">
        <input
          type="text"
          name="type"
          placeholder="Тип билета (поезд, самолет...)"
          value={ticket.type}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={ticket.date}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Краткое описание"
          value={ticket.description}
          onChange={handleChange}
        />
        <input type="file" accept="image/*" onChange={handleImageChange} />
        <button type="submit">Добавить билет</button>
      </form>

      <div className="ticket-gallery">
        {tickets.map((t, i) => (
          <div key={i} className="ticket-card">
            {t.image && <img src={t.image} alt="ticket" />}
            <div className="ticket-info">
              <strong>{t.type}</strong>
              <p>{t.date}</p>
              <small>{t.description}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualTickets;

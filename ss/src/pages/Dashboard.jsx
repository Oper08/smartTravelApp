import React from 'react';
import { Link } from 'react-router-dom';
import './dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Личный кабинет</h1>
      <p className="dashboard-subtitle">
        Добро пожаловать в ваш личный кабинет! Здесь вы можете управлять своими путешествиями,
        документами и воспоминаниями.
      </p>

      <div className="dashboard-actions">
        <Link to="/create-trip" className="dashboard-btn">
          ✈ Создать новое путешествие
        </Link>
        <Link to="/passport/your-id" className="dashboard-btn">
          🌍 Публичный паспорт
        </Link>
      </div>

      <div className="dashboard-section">
        <h2>Ваши путешествия</h2>
        <p>
          Здесь будет отображаться список ваших путешествий. Вы можете редактировать, удалять
          или добавлять новые маршруты.
        </p>
        {/* Здесь позже будет компонент со списком поездок */}
      </div>
    </div>
  );
};

export default Dashboard;

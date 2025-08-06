import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import emotzi from "../assets/emotzi.jpeg";
import map from "../assets/map.jpeg";
import frends from "../assets/frends.jpeg";
import gpt from "../assets/gpt.png";


const Home = () => {
  return (
    <div className="home-wrapper">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Твой Путешественник<br />в Цифровом Мире</h1>
          <p>Храни свои воспоминания, строй маршруты, делись приключениями и создавай свой цифровой паспорт путешествий.</p>
          <Link to="/dashboard" className="hero-button">
            Начать сейчас
          </Link>
        </div>
        <div className="hero-image">
        <img src={gpt} alt="Телефон" />

        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Что доступно в приложении?</h2>
        <div className="features-grid">
          <div className="feature-card">
           <img src={map} alt="Телефон" />

            <h3>Маршруты</h3>
            <p>Создавай и визуализируй свои путешествия на интерактивной карте.</p>
          </div>
          <div className="feature-card">
          <img src={emotzi} alt="Телефон" />

            <h3>Эмоции</h3>
            <p>Добавляй чувства, описания, заметки — почувствуй путешествие заново.</p>
          </div>
          <div className="feature-card">
         <img src={frends} alt="Телефон" />

            <h3>Галерея</h3>
            <p>Фотографии, видео, билеты — всё в одном красивом хранилище.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Готов отправиться в путешествие?</h2>
        <p>Создай свой первый цифровой паспорт уже сегодня!</p>
        <Link to="/register" className="cta-button">Зарегистрироваться</Link>
      </section>
    </div>
  );
};

export default Home;

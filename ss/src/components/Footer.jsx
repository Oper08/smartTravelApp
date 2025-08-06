import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">© 2025 The Planner Inc.</div>
      <div className="footer-columns">
        <div>
          <h4>Полезные ссылки</h4>
          <p>Публичный паспорт</p>
          <p>Эмоции</p>
          <p>Карта</p>
        </div>
        <div>
          <h4>Для партнеров</h4>
          <p>Связь</p>
          <p>Реклама</p>
        </div>
        <div>
          <h4>Для пользователей</h4>
          <p>Правила</p>
          <p>Безопасность</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

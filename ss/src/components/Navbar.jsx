import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">TravelPlanner</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/route-planner">Маршруты</Link></li>
        <li><Link to="/trip/1">Мои поездки</Link></li>
        <li><Link to="/documents">Документы</Link></li>
        <li><Link to="/calendar">Календарь</Link></li>
        <li><Link to="/friends">Друзья</Link></li>
        <li><Link to="/ai-assistant">AI</Link></li>
        <li><Link to="/profile">Профиль</Link></li>
      </ul>
      <Link to="/dashboard">
        <button className="navbar-login">Войти</button>
      </Link>
    </nav>
  );
};

export default Navbar;

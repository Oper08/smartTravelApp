// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) setUser(currentUser);
  }, []);

  const saveUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const getUsers = () => {
    return JSON.parse(localStorage.getItem("users")) || [];
  };

  const login = (email, password) => {
    const users = getUsers();
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    const users = getUsers();

    const alreadyExists = users.some((u) => u.email === email);
    if (alreadyExists) {
      alert("Пользователь с таким email уже зарегистрирован");
      return false;
    }

    const newUser = { name, email, password };
    const updatedUsers = [...users, newUser];

    saveUsers(updatedUsers);
    setUser(newUser);
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 7777;

app.use(cors());
app.use(express.json());

const apiKey = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjNkZjZlMjYxNzY1MTQ2OWU4MjA5MmIxYTVhNDA4ODZjIiwiaCI6Im11cm11cjY0In0="; // Заменить на свой, если будет ошибка

// Геокодинг города
app.get("/geocode", async (req, res) => {
  const { city } = req.query;
  try {
    const response = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        q: city,
        format: "json",
        limit: 1,
      },
    });

    if (response.data.length > 0) {
      const { lat, lon } = response.data[0];
      return res.json({ lat, lon });
    } else {
      return res.status(404).json({ message: "Город не найден" });
    }
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// Построение маршрута
app.post("/route", async (req, res) => {
  const { coordinates, transport } = req.body;

  try {
    const response = await axios.post(
      `https://api.openrouteservice.org/v2/directions/${transport}/geojson`,
      { coordinates },
      {
        headers: {
          Authorization: apiKey,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при построении маршрута" });
  }
});

app.listen(PORT, () => {
  console.log(`Бэкенд запущен на http://localhost:${PORT}`);
});

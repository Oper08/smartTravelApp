import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import "./RoutePlanner.css";

const RoutePlanner = () => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [waypoints, setWaypoints] = useState([]);
  const [coordinates, setCoordinates] = useState([]);
  const [transport, setTransport] = useState("driving-car");

  const geocodeCity = async (city) => {
    try {
      const res = await axios.get(`http://localhost:7777/geocode?city=${city}`);
      return [parseFloat(res.data.lon), parseFloat(res.data.lat)]; // [lon, lat]
    } catch (err) {
      console.error("Геокодинг не удался:", err);
      return null;
    }
  };

  const buildRoute = async () => {
    const cities = [start, ...waypoints, end];
    const coords = [];

    for (const city of cities) {
      const point = await geocodeCity(city.trim());
      if (point) coords.push(point);
    }

    if (coords.length < 2) return;

    try {
      const res = await axios.post("http://localhost:7777/route", {
        coordinates: coords,
        transport,
      });

      const geoCoords = res.data.features[0].geometry.coordinates.map(
        ([lon, lat]) => [lat, lon]
      );

      setCoordinates(geoCoords);
    } catch (error) {
      console.error("Ошибка при построении маршрута:", error);
    }
  };

  return (
    <div className="route-planner">
      <h2>Создай свой маршрут</h2>
      <input
        type="text"
        placeholder="Откуда (например, Алматы)"
        value={start}
        onChange={(e) => setStart(e.target.value)}
      />
      <input
        type="text"
        placeholder="Куда (например, Астана)"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
      />
      <input
        type="text"
        placeholder="Остановки (через запятую)"
        onChange={(e) => setWaypoints(e.target.value.split(","))}
      />
      <select value={transport} onChange={(e) => setTransport(e.target.value)}>
        <option value="driving-car">🚗 Машина</option>
        <option value="cycling-regular">🚲 Велосипед</option>
        <option value="foot-walking">🚶 Пешком</option>
        <option value="driving-hgv">🚛 Грузовик</option>
      </select>

      <button onClick={buildRoute}>Показать маршрут</button>

      <MapContainer center={[48.0, 67.0]} zoom={5} className="map-container">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {coordinates.map((pos, idx) => (
          <Marker key={idx} position={pos} />
        ))}
        {coordinates.length > 1 && (
          <Polyline positions={coordinates} color="blue" />
        )}
      </MapContainer>
    </div>
  );
};

export default RoutePlanner;
;

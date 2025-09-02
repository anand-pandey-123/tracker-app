import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";

export default function App() {
  const [location, setLocation] = useState([
    { lat: 20.391897, lng: 72.913277 },
    { lat: 20.391897, lng: 72.913277 },
  ]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    // ws.onopen = () => {
    //   ws.send("hello from the client");
    // };
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log(JSON.parse(event.data));

      setLocation([
        { lat: data[0].lat, lng: data[0].lng },
        { lat: data[1].lat, lng: data[1].lng },
      ]);
    };
    return () => ws.close();
  }, []);

  return (
    <MapContainer
      center={location[0]}
      zoom={14}
      style={{ height: "700px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={location[0]}>
        <Popup>Bus is here 🚌</Popup>
      </Marker>
      <Marker position={location[1]}>
        <Popup>Bus is here 🚌</Popup>
      </Marker>
    </MapContainer>
  );
}

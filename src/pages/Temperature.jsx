import { useEffect, useState } from "react";

export default function Temperature() {
  const [temperature, setTemperature] = useState(null);

  useEffect(() => {
    fetch("https://username.pythonanywhere.com/api/temperature")
      .then(res => res.json())
      .then(data => setTemperature(data.temperature))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Temperature</h1>
      {temperature !== null ? (
        <p>Current Temperature: {temperature}°C</p>
      ) : (
        <p>Loading temperature data...</p>
      )}
    </div>
  );
}

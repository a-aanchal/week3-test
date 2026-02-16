import { useState, useEffect } from "react";

function useTemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState(null);

  useEffect(() => {
    if (lastEdited === "celsius") {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      if (!isNaN(f)) {
        setFahrenheit(f.toFixed(2));
      } else {
        setFahrenheit("");
      }
    }

    if (lastEdited === "fahrenheit") {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      if (!isNaN(c)) {
        setCelsius(c.toFixed(2));
      } else {
        setCelsius("");
      }
    }
  }, [celsius, fahrenheit, lastEdited]);

  const handleCelsiusChange = (e) => {
    setCelsius(e.target.value);
    setLastEdited("celsius");
  };

  const handleFahrenheitChange = (e) => {
    setFahrenheit(e.target.value);
    setLastEdited("fahrenheit");
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
}

export default useTemperatureConverter;

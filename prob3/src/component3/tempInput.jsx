function TemperatureInput({
  celsius,
  fahrenheit,
  handleCelsiusChange,
  handleFahrenheitChange,
}) {
  return (
    <div>
      <div style={{ marginBottom: "15px" }}>
        <label>Celsius: </label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
        />
      </div>

      <div>
        <label>Fahrenheit: </label>
        <input
          type="number"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
        />
      </div>
    </div>
  );
}

export default TemperatureInput;

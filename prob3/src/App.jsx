import TemperatureInput from "./component3/tempInput";
import useTemperatureConverter from "./hooks3/tempConveter";

function App() {
  const {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  } = useTemperatureConverter();

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>Temperature Converter</h2>

      <TemperatureInput
        celsius={celsius}
        fahrenheit={fahrenheit}
        handleCelsiusChange={handleCelsiusChange}
        handleFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;

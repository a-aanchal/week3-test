import CharacterInput from "./component1/characterinput";
import useCharacterCounter from "./hooks1/usecounter";

function App() {
  const limit = 50;

  const { text, remaining, handleChange } =
    useCharacterCounter(limit);

  return (
    <div style={{ padding: "30px", fontFamily: "serif" }}>
      <h2>Live Character Counter</h2>

      <CharacterInput
        text={text}
        remaining={remaining}
        handleChange={handleChange}
      />
    </div>
  );
}

export default App;

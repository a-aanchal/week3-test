function CharacterInput({ text, remaining, handleChange }) {
  return (
    <div>
      <textarea
        value={text}
        onChange={handleChange}
        rows="4"
        cols="45"
        style={{
          padding: "8px",
          border: "1px solid black",
          fontSize: "14px",
        }}
      />

      <p>Characters: {text.length}</p>
      <p>Remaining: {remaining}</p>

      {remaining <= 10 && remaining > 0 && (
        <p style={{ color: "red" }}>
          ⚠ Only {remaining} characters left!
        </p>
      )}

      {remaining === 0 && (
        <p style={{ color: "red" }}>
          ⚠ Character limit reached!
        </p>
      )}
    </div>
  );
}

export default CharacterInput;

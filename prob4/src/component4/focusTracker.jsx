import { useState, useRef, useEffect } from "react";

function FocusTracker() {
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const currentMessageRef = useRef("");
  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };
  const handleChange = (e) => {
    currentMessageRef.current = e.target.value;
  };
  const saveMessage = () => {
    if (currentMessageRef.current.trim() !== "") {
      setMessages((prev) => [...prev, currentMessageRef.current]);
      currentMessageRef.current = "";
      inputRef.current.value = "";
    }
  };
  const focusInput = () => {
    inputRef.current.focus();
  };
  useEffect(() => {
    console.log("Focus count changed:", focusCount);
  }, [focusCount]);

  return (
    <div>
      <input
        type="text"
        ref={inputRef}
        onFocus={handleFocus}
        onChange={handleChange}
        placeholder="Type a message"
        style={{ padding: "6px", width: "200px" }}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={saveMessage}>Save Message</button>
        <button onClick={focusInput} style={{ marginLeft: "10px" }}>
          Focus Input
        </button>
      </div>

      <p>Focus Count: {focusCount}</p>

      <h4>Message History:</h4>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default FocusTracker;

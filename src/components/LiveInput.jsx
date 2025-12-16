import { useState } from "react";
import "./LiveInput.css";


function LiveInput() {
  const [text, setText] = useState("");

  return (
    <div className="container">
      <h2>Live Text Input</h2>

      <input
        type="text"
        placeholder="Type your name..."
        value={text}
        onChange={(e) => setText(e.target.value.toUpperCase())}
        className="input-box"
      />

      {text ? (
        <p className="output-text">
          You typed: <span>{text}</span>
        </p>
      ) : (
        <p className="error-text">⚠️ Please start typing...</p>
      )}
    </div>
  );
}

export default LiveInput;


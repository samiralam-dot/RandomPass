import { useState } from "react";


export default function RandomPass() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const generatePassword = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (number) chars += "0123456789";
    if (symbol) chars += "!@#$%^&*()_+{}[]<>?/";

    if (!chars) return;

    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pass);
  };

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="container">
      <div className="card">
        <h1> Password Generator</h1>

        <div className="password-box">
          <input type="text" value={password} readOnly />
          <button onClick={copyPassword}>copy</button>
        </div>

        <div className="control">
          <label>Password Length</label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <span>{length}</span>
        </div>

        <div className="options">
          <label><input type="checkbox" checked={upper} onChange={() => setUpper(!upper)} /> Uppercase</label>
          <label><input type="checkbox" checked={lower} onChange={() => setLower(!lower)} /> Lowercase</label>
          <label><input type="checkbox" checked={number} onChange={() => setNumber(!number)} /> Numbers</label>
          <label><input type="checkbox" checked={symbol} onChange={() => setSymbol(!symbol)} /> Symbols</label>
        </div>

        <button className="generate-btn" onClick={generatePassword}>
          Generate Password
        </button>
      </div>

      {showToast && <div className="toast"> Password Copied!</div>}
    </div>
  );
}

import React, { useContext, useEffect, useState } from 'react'
import ThemeContext from './ThemeContext'

function Panel() {
  const { theme, setTheme } = useContext(ThemeContext);
  const [count, setCount] = useState(0);

  // ---- Normal Functions ----

  function toggleTheme() {
   // console.log("Normal Function: toggleTheme called! Switching from", theme);
    setTheme(theme === "Light" ? "Dark" : "Light");
  }

  function increment() {
   // console.log("Normal Function: increment called! Current count:", count);
    setCount(count + 1);
  }

  function logCount() {
    console.log("⚡ useEffect: Count changed to:", count);
  }

  function logTheme() {
    console.log("⚡ useEffect: Theme changed to:", theme);
  }

  // This runs on EVERY render - so you can see when Panel re-renders
  //console.log("🔄 Normal Function (render):", count, "| theme:", theme);

  // ---- useEffects ----

  // Runs once on mount
  useEffect(() => {
    console.log("⚡ useEffect: Panel mounted! (only once)");
  }, []);

  // Runs every time count changes
  useEffect(() => {
    logCount();
  }, []);

  // Runs every time theme changes
  useEffect(() => {
    logTheme();
  },[]);

  // ---- Styles ----

  const isLight = theme === "Light";

  const panelStyle = {
    backgroundColor: isLight ? "#e0cbcb" : "#333",
    color: isLight ? "#000" : "#e0cbcb",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "300px",
  };

  const buttonStyle = {
    margin: "8px 4px",
    padding: "6px 14px",
    cursor: "pointer",
    borderRadius: "4px",
    border: "none",
    backgroundColor: isLight ? "#b07070" : "#666",
    color: "#fff",
  };

  // ---- Render ----

  return (
    <div style={panelStyle}>
      <h3>Panel Component</h3>
      <p>Current Theme: <strong>{theme}</strong></p>
      <button style={buttonStyle} onClick={toggleTheme}>Toggle Theme</button>

      <hr />

      <p>Counter: <strong>{count}</strong></p>
      <button style={buttonStyle} onClick={increment}>Increase Counter</button>
    </div>
  );
}

export default Panel;
import { useState } from "react";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`app ${theme}`}>
      <div className="header">
        <h1>🚀 Advanced React Counter</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>

      <div className="counter-container">
        <Counter />
        <Counter />
      </div>
    </div>
  );
}

export default App;

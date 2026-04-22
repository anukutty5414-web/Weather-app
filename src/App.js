import React from "react";
import "./App.css";
import Weather from "./Weather";
import { HashRouter } from "react-router-dom";

function App() {
  return (
    <HashRouter>
      <div>
        <h1>Weather App</h1>
        <Weather />
      </div>
    </HashRouter>
  );
}

export default App;
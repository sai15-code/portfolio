import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import TechPicks from "./TechPicks.jsx";
import "./analytics.js";
import "./styles.css";
const isTechPicks = window.location.pathname.replace(/\/$/, "") === "/tech-picks";
createRoot(document.getElementById("root")).render(<React.StrictMode>{isTechPicks ? <TechPicks /> : <App />}</React.StrictMode>);

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Lenis from "lenis";

import "./index.css";
import App from "./App";
import ThemeProvider from "./context/ThemeContext";


// Smooth Lenis Scroll
const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <ThemeProvider>

      <BrowserRouter>
        <App />
      </BrowserRouter>

    </ThemeProvider>

  </React.StrictMode>
);
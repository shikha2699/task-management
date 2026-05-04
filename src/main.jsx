import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter powers route-level views for all/completed task navigation. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

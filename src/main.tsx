import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  // Failing fast here gives a clear startup error if index.html is misconfigured.
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {/* BrowserRouter powers route-level views for all/completed task navigation. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

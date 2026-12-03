import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

// Initialize website translations
import "./i18n/i18n";

import { ThemeProvider } from "./context/ThemeContext";
import { DateFilterProvider } from "./context/DateFilterContext";
import { AdminProvider } from "./context/AdminContext";
import { NewsRegionProvider } from "./context/NewsRegionContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <DateFilterProvider>
          <AdminProvider>
            <NewsRegionProvider>
              <App />
            </NewsRegionProvider>
          </AdminProvider>
        </DateFilterProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
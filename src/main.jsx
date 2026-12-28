import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { store } from "./store/store";
import "./styles/variables.css";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster position="bottom-center" toastOptions={{ duration: 2200, style: { borderRadius: 999, background: "var(--text-primary)", color: "var(--surface)" } }} />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
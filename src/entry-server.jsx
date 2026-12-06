import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { business, faq, profile } from "./data.js";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

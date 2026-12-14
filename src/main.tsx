import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "material/styles/base";
import { createScheme, applyScheme, expressive } from "material/theme";
import App from "./App";

const savedSeed = localStorage.getItem("devpulse_seed") || "#38bdf8";
const initialScheme = createScheme(savedSeed, {
  variant: expressive,
  mode: "dark",
});
applyScheme(initialScheme);
document.documentElement.style.colorScheme = "dark";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
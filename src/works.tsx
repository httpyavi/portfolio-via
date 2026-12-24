import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WorksPage } from "./WorksPage";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WorksPage />
  </StrictMode>,
);

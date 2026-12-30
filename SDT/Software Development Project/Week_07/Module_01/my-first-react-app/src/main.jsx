import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Welcome from "./components/Welcome.jsx";
import Greetings from "./components/Greetings.jsx";
import Products from "./components/Products.jsx";
import ModeTracker from "./components/ModeTracker.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Welcome />
    <Welcome />
    <Welcome />
    <Greetings greet={"Good Morning"} name={"Bangladesh"} isLogedin={true} />
    <Greetings greet={"Good Evening"} name={"Meta"} isLogedin={false} />
    <ModeTracker />
    <Products />
  </StrictMode>,
);

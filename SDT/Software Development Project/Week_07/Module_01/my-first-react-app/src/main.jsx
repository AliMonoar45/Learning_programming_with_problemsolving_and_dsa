import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import Welcome from "./Welcome.jsx";
import Greetings from "./Greetings.jsx";
import ProductCard from "./ProductCard.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <Welcome />
    <Welcome />
    <Welcome />
    <Greetings greet={"Good Morning"} name={"Bangladesh"} isLogedin={true} />
    <Greetings greet={"Good Evening"} name={"Meta"} isLogedin={false} />
    <ProductCard title={"Nokia 1200"} price={15000} isStock={true} />
    <ProductCard title={"Laptop"} price={50000} isStock={false} />
  </StrictMode>,
);

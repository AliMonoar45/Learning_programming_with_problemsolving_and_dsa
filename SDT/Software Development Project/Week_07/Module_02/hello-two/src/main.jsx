import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Counter from "./components/Counter";
import Profile from "./components/Profile";
import ShoppingList from "./components/ShoppingList";
import Users from "./components/Users";
import Products from "./components/Products";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Counter />
    <Profile />
    <ShoppingList />
    <Users />
    <Products/>
  </StrictMode>,
);

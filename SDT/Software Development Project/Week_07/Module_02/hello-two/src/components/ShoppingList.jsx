import { useState } from "react";

const ShoppingList = () => {
  const [todo, setTodo] = useState([
    "Milk",
    "Soap",
    "Body Spray",
    "Light",
    "Potato",
  ]);
  const handleRemoveItem = (item) => {
    // console.log(item);
    const newTodoList = todo.filter((todoItem) => todoItem != item);
    setTodo(newTodoList);
  };
  const handleAdd = (item) => {
    // setTodo([...todo, item]);
    setTodo((prevTodo) => [...prevTodo, item]);
  };
  return (
    <div className="shoppinglist-parent">
      <h2>Shopping List</h2>
      <button onClick={() => handleAdd("salt")}>Salt</button>
      <button onClick={() => handleAdd("oil")}>Oil</button>
      <ul className="shopping-list">
        {todo.map((item, index) => (
          <li
            key={index}
            className="shopping-item"
            onClick={() => handleRemoveItem(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShoppingList;

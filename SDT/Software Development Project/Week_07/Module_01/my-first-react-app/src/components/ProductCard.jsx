import { useState } from "react";

const ProductCard = ({ product }) => {
  const { name, price, isStocked, description } = product;
  // eslint-disable-next-line no-unused-vars
  const addToCart = (event) => {
    // console.log(`${name} add to cart`);
    // console.log(event, "event");

    // setIsAddedToCart(isAddedToCart ? false : true);
    setIsAddedToCart(!isAddedToCart);
  };
  const [count, setCount] = useState(0);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  // console.log(countHook, "countHook");
  return (
    <div className="product-card">
      <h2>Title: {name}</h2>
      <p>Description: {description}</p>
      <h2>Price: {price}</h2>
      <h2>
        Is Stocked: {isStocked ? "Stock available" : "Stock not available"}
      </h2>
      <button
        onClick={() => {
          console.log(`${name} add to cart`);
        }}
      >
        add to cart
      </button>
      <button onClick={addToCart}>add to cart</button>
      <button onClick={(event) => addToCart(event)}>
        {isAddedToCart ? "Added" : "Add to cart"}
      </button>
      <button>buy now</button>
      <h2>count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>increment count</button>
      <button onClick={() => count > 0 && setCount(count - 1)}>
        decrement count
      </button>
    </div>
  );
};

export default ProductCard;

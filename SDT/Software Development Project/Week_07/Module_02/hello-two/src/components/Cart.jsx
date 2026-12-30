import ProductsCard from "./ProductsCard";

const Cart = ({ cart, setCart }) => {
  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cart.map((product) => (
        <ProductsCard
          key={product.id}
          product={product}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
};

export default Cart;

const ProductsCard = ({ product, cart, setCart }) => {
  if (!product) {
    return null;
  }
  const handleAddToCart = () => {
    if (!setCart) return;
    setCart([...cart, product]);
    
  };
  const removeHandleCart = () => {
    if (!setCart) return;
    const updatedCart = cart.filter((item) => item.id !== product.id);
    setCart(updatedCart);
  };
  const isAlreadyInCart = cart.find((item) => item.id === product.id);
  return (
    <div>
      <div key={product.id} className="product-card">
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
        <p>${product.price.toFixed(2)}</p>
        {
          <button
            className="product-card-btn"
            onClick={isAlreadyInCart ? removeHandleCart : handleAddToCart}
          >
            {isAlreadyInCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        }
      </div>
    </div>
  );
};

export default ProductsCard;

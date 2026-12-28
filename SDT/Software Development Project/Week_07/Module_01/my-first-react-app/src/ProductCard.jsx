const ProductCard = ({ title, price, isStock }) => {
  return (
    <div className="product-card">
      <h2>Title: {title}</h2>
      <h2>Price: {price}</h2>
      <h2>Is Stocked: {isStock ? "Stock available" : "Stock not available"}</h2>
    </div>
  );
};

export default ProductCard;

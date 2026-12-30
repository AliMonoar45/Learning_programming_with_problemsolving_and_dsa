import { useEffect, useState } from "react";
import ProductsCard from "./ProductsCard";
import Cart from "./Cart";
const Products = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      });
  }, []);
  if (isLoading) {
    return <p>Loading...</p>;
  }
  return (
    <div className="products-parent">
      <Cart cart={cart} setCart={setCart} />
      <h2>Products</h2>
      <div className="products-container">
        {products.map((product) => (
          <ProductsCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;

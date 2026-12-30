import ProductCard from "./ProductCard";

const Products = () => {
  const productslist = [
    {
      name: "Nokia 1200",
      price: 15000,
      isStocked: true,
      description:
        "Durable classic feature phone with long-lasting battery life.",
    },
    {
      name: "Laptop",
      price: 50000,
      isStocked: false,
      description: "Lightweight everyday laptop for work, study, and browsing.",
    },
    {
      name: "Wireless Mouse",
      price: 1200,
      isStocked: true,
      description: "Ergonomic 2.4GHz wireless mouse with silent clicks.",
    },
    {
      name: "Mechanical Keyboard",
      price: 4500,
      isStocked: true,
      description:
        "Compact RGB mechanical keyboard with tactile blue switches.",
    },
    {
      name: "USB-C Hub",
      price: 2500,
      isStocked: false,
      description: "Multi-port adapter with HDMI, USB 3.0, and SD card reader.",
    },
  ];
  return (
    <div className="products-parent">
      <h2>All Products</h2>

      {productslist.map((pd, ind) => {
        return <ProductCard key={ind} product={pd} />;
      })}
    </div>
  );
};

export default Products;

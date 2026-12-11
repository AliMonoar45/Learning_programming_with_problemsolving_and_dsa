const cart = new Map();

const loadAllProducts = () => {
  fetch("https://fakestoreapi.com/products")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load products.");
      return response.json();
    })
    .then(displayProduct)
    .catch((error) => {
      document.getElementById("product-container").innerHTML =
        `<p class="text-danger">${error.message}</p>`;
    });
};

const displayProduct = (products) => {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card shadow-sm border-0 p-3 product-card";
    card.innerHTML = `
      <img src="${product.image}" class="card-img-top p-3" style="height: 220px; object-fit: contain;" alt="">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${product.title.slice(0, 40)}${product.title.length > 40 ? "…" : ""}</h5>
        <p class="card-text text-muted">${product.description.slice(0, 80)}…</p>
        <h4 class="text-primary mb-3">$${Number(product.price).toFixed(2)}</h4>
        <div class="mt-auto d-flex gap-2">
          <button class="btn btn-outline-primary w-50" type="button" disabled>Details</button>
          <button class="btn btn-primary w-50 add-to-cart" type="button">Add to Cart</button>
        </div>
      </div>`;

    card.querySelector(".add-to-cart").addEventListener("click", () => {
      const current = cart.get(product.id);
      cart.set(product.id, { product, quantity: (current?.quantity ?? 0) + 1 });
      renderCart();
    });
    productContainer.appendChild(card);
  });
};

const renderCart = () => {
  const cartItems = document.getElementById("cart-items");
  const cartCount = [...cart.values()].reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const total = [...cart.values()].reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  document.getElementById("cart-count").textContent = cartCount;
  cartItems.innerHTML = "";

  if (cart.size === 0) {
    cartItems.innerHTML = '<p class="text-muted mb-0">Your cart is empty.</p>';
  } else {
    cart.forEach(({ product, quantity }) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="d-flex justify-content-between gap-2">
          <span class="fw-semibold">${product.title}</span>
          <button class="btn btn-sm btn-link text-danger p-0 remove-item" type="button" aria-label="Remove ${product.title}">Remove</button>
        </div>
        <div class="d-flex justify-content-between text-muted small mt-1">
          <span>Qty: ${quantity}</span>
          <span>$${(Number(product.price) * quantity).toFixed(2)}</span>
        </div>`;
      row.querySelector(".remove-item").addEventListener("click", () => {
        cart.delete(product.id);
        renderCart();
      });
      cartItems.appendChild(row);
    });
  }

  document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;
};

renderCart();
loadAllProducts();
;

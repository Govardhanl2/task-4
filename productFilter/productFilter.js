let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

const products = [
  {
    id: 1,
    name: "Apple MacBook Air M2",
    category: "Laptop",
    price: 99999,
    rating: 4.8,
    brand: "Apple",
    stock: true,
    image: "../assets/task.png",
  },
  {
    id: 2,
    name: "Dell G15 Gaming Laptop",
    category: "Laptop",
    price: 74999,
    rating: 4.5,
    brand: "Dell",
    stock: true,
    image: "../assets/task.png",
  },
  {
    id: 3,
    name: "Samsung Galaxy S21+ 5G",
    category: "Mobile",
    price: 45999,
    rating: 4.6,
    brand: "Samsung",
    stock: true,
    image: "../assets/product.png",
  },
  {
    id: 4,
    name: "iPhone 14",
    category: "Mobile",
    price: 79999,
    rating: 4.7,
    brand: "Apple",
    stock: false,
    image: "../assets/product.png",
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Headphones",
    category: "Accessories",
    price: 29999,
    rating: 4.9,
    brand: "Sony",
    stock: true,
    image: "../assets/task3.png",
  },
  {
    id: 6,
    name: "Logitech MX Master 3 Mouse",
    category: "Accessories",
    price: 9999,
    rating: 4.7,
    brand: "Logitech",
    stock: true,
    image: "../assets/task3.png",
  },
  {
    id: 7,
    name: "HP Pavilion 15",
    category: "Laptop",
    price: 58999,
    rating: 4.3,
    brand: "HP",
    stock: true,
    image: "../assets/task.png",
  },
  {
    id: 8,
    name: "Samsung S21 Ultra 5G",
    category: "Mobile",
    price: 49999,
    rating: 4.4,
    brand: "Samsung",
    stock: true,
    image: "../assets/product.png",
  },
  {
    id: 9,
    name: "Boat Rockerz 450",
    category: "Accessories",
    price: 1499,
    rating: 4.1,
    brand: "Boat",
    stock: false,
    image: "../assets/task3.png",
  },
];

const itemShowcase = document.getElementById("item-showcase");
const discoveryInput = document.getElementById("discovery-input");
const typeSelectors = document.querySelectorAll(".type-selector");
const budgetSlider = document.getElementById("budget-slider");
const budgetDisplay = document.getElementById("budget-display");
const arrangementSelect = document.getElementById("arrangement-select");

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added " + product.name + " to cart!");
  }
}

function updateCartCount() {
  const countSpan = document.getElementById("cart-count");
  if (countSpan) countSpan.innerText = cart.length;
}

function renderProducts(items) {
  itemShowcase.innerHTML = "";

  if (items.length === 0) {
    itemShowcase.innerHTML =
      "<p style='grid-column: 1/-1; text-align: center;'>No products found.</p>";
    return;
  }

  items.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;">
            </div>
            <div class="card-details">
                <span class="category">${product.category}</span>
                <h4 class="title">${product.name}</h4>
                <div class="rating">
                    <span class="fa fa-star checked"></span> ${product.rating} 
                    <span style="color: #ccc; font-size: 0.8rem;">(${
                      product.stock ? "In Stock" : "Out of Stock"
                    })</span>
                </div>
                <div class="price">&#8377;${product.price.toLocaleString(
                  "en-IN"
                )}</div>
                
                <button class="add-btn" onclick="addToCart(${product.id})" 
                    ${
                      !product.stock
                        ? 'disabled style="background-color:#ccc; cursor:not-allowed;"'
                        : ""
                    }>
                    ${product.stock ? "Add to Cart" : "Sold Out"}
                </button>
            </div>
        `;
    itemShowcase.appendChild(card);
  });

  document.getElementById(
    "inventory-count"
  ).innerText = `Showing ${items.length} items`;
}

function filterAndSortProducts() {
  let filtered = products;
  const searchTerm = discoveryInput.value.toLowerCase();
  filtered = filtered.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm)
  );

  const checkedTypes = Array.from(typeSelectors)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
  if (checkedTypes.length > 0) {
    filtered = filtered.filter((p) => checkedTypes.includes(p.category));
  }

  const maxBudget = parseInt(budgetSlider.value);
  filtered = filtered.filter((p) => p.price <= maxBudget);
  budgetDisplay.innerText = maxBudget.toLocaleString("en-IN");

  const sortBy = arrangementSelect.value;
  if (sortBy === "low-high") filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === "high-low") filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  renderProducts(filtered);
}

discoveryInput.addEventListener("input", filterAndSortProducts);
typeSelectors.forEach((cb) =>
  cb.addEventListener("change", filterAndSortProducts)
);
budgetSlider.addEventListener("input", filterAndSortProducts);
arrangementSelect.addEventListener("change", filterAndSortProducts);

renderProducts(products);
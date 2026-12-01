const products = [];

const searchInput = document.querySelector("#search-input");

const categorySelect = document.querySelector("#category");

const sortedPrice = document.querySelector("#sort-price");

const statusMessage = document.querySelector("#status");

async function fetchProducts() {
  statusMessage.textContent = "Loading products...";

  try {
    const response = await fetch("https://dummyjson.com/products?limit=20");
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();

    data.products.forEach((product) => {
      products.push(product);
    });

    const categories = [
      ...new Set(products.map((product) => product.category)),
    ];

    categories.forEach((categoryName) => {
      const option = document.createElement("option");
      option.value = categoryName;
      option.textContent = categoryName;
      categorySelect.append(option);
    });

    statusMessage.textContent = "";

    renderProducts(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    statusMessage.textContent = "Could not load products. Please try again.";
  }
}

function renderProducts(productArray) {
  const productsList = document.querySelector("#products-container");

  productsList.innerHTML = "";

  if (productArray.length === 0) {
    statusMessage.textContent =
      "No products found. Try another search or filter.";
  } else {
    statusMessage.textContent = "";
  }
  productArray.forEach((product) => {
    const card = `
        <div class="product-card">
        <img src="${product.thumbnail}" alt="${product.title}">
        <h2>${product.title}</h2>
        <p>${product.price}</p>
        <p>${product.category}</p>
        </div>`;

    productsList.innerHTML += card;
  });
}

function applyFilters() {
  let filteredProducts = products.slice();

  const searchTerm = searchInput.value.toLowerCase();

  filteredProducts = filteredProducts.filter((product) =>
    product.title.toLowerCase().includes(searchTerm),
  );

  const selectedCategory = categorySelect.value;

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }

  const sortValue = sortedPrice.value;

  if (sortValue === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  renderProducts(filteredProducts);
}

searchInput.addEventListener("input", applyFilters);

categorySelect.addEventListener("change", applyFilters);

sortedPrice.addEventListener("change", applyFilters);

fetchProducts();

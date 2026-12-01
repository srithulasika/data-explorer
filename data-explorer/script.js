const products = [];
async function fetchProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=20");
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();

    data.products.forEach((product) => {
      products.push(product);
    });

    function renderProducts() {
      const productsList = document.querySelector("#products-container");
      products.forEach((product) => {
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

    renderProducts();
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}

fetchProducts();

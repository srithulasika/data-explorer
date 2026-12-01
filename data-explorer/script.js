const products = [];

const searchInput = document.querySelector("#search-input");

 const categorySelect=document.querySelector("#category");

 const sortedPrice=document.querySelector("#sort-price");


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

   console.log(products);

   const categories=[...new Set(products.map((product)=>product.category))];
   console.log(categories);
   

   const category=document.querySelector("#category");

   categories.forEach((categoryName)=>{const option=document.createElement("option");
    option.value=categoryName;
    option.textContent=categoryName;
    category.append(option);
   });
   
    renderProducts(products);

    
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}

 function renderProducts(productArray) {
      const productsList = document.querySelector("#products-container");

      productsList.innerHTML="";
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

        
function searchProducts(){
    const searchTerm=searchInput.value.toLowerCase();

    const filteredProducts=products.filter((product) => product.title.toLowerCase().includes(searchTerm));

    renderProducts(filteredProducts);
}
 

function filterByCategory(){
   
    const selectedCategory=categorySelect.value;

    if(selectedCategory === "all"){
    renderProducts(products);
    }
    else{
    const filteredProducts=products.filter((product)=>product.category===selectedCategory);

    renderProducts(filteredProducts);
    }
}

function sortProducts(){
    const sortedValue=sortedPrice.value;

    let sortedArray=products.slice();

    if(sortedValue === "low-high"){
       sortedArray.sort((a,b)=>a.price - b.price);
    }
    renderProducts(sortedArray);
}


searchInput.addEventListener("input", searchProducts);

categorySelect.addEventListener("change",filterByCategory);

sortedPrice.addEventListener("change",sortProducts)

fetchProducts();
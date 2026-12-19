// Store products added to the shopping cart
let cart =[];

//Store products fetched from the API
let products = [];

//fetch products from the API
const getProducts = async () => {
  try {
    const response = await fetch ("https://dummyjson.com/products");
    
    if(!response.ok) {
        throw new Error("Kunde inte hämta produkter");
    }
    const data = await response.json();
    products = data.products;
    getCategories();
    renderProducts(products);
  

//Select all add-to- cart button
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach((button) => {
      button.addEventListener ("click", () => {
         const productId = Number(button.dataset.id);
         const selectedProduct = products.find((item) =>
             item.id === productId);
         if (!selectedProduct) {
            return; // stop if the product cannot be found
         }
         const existingProduct = cart.find((item) => 
            item.id === productId);
         if (existingProduct) {
            existingProduct.quantity++;
         }else {
// Add a new product to the cart
                cart.push({
                    ...selectedProduct,
                    quantity: 1
                });
         }
         renderCart();
          console.log(cart);
        });
    });

  } catch (error) {
    console.log("Error:", error.message);
  }
    
};
getProducts();

// Get product categories
const getCategories = () => {
    const categories = products.map((product) => product.category);
    const uniqueCategories = [...new Set(categories)];
    console.log(uniqueCategories);

    const categoryFilter = document.querySelector("#categoryFilter");
    categoryFilter.innerHTML =`<option value="all">Alla kategorier</option>`;

    uniqueCategories.forEach((category) => {
        categoryFilter.innerHTML +=`<option value="${category}">${category}</option>`;
    });
};

//Display products on the page
const renderProducts = (productsToRender) => {
    const productList = document.querySelector("#productList");
    productList.innerHTML = "";

    productsToRender.forEach((product) => {
        productList.innerHTML += `
          <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.category}</p>
            <p class="price">${product.price}kr</p>
            <button class="add-to-cart" data-id="${product.id}">
              lägg i varukorg
              </button>
            </div>
            `;
    });
}

//Filter products by category
const filterProducts = () => {
    const categoryFilter = document.querySelector("#categoryFilter");
    const selectedCategory = categoryFilter.value;

    let filteredProducts = products;

    if (selectedCategory !== "all") {
        filteredProducts = products.filter((product) => {
            return product.category === selectedCategory;
        });
    }

    renderProducts(filteredProducts);

};

//Display products in the shopping cart
const renderCart = () => {
    const cartItems = document.querySelector("#cartItems");
    const cartTotal = document.querySelector("#cartTotal");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Din varukorg är tom</p>";
        cartTotal.textContent = "0.00 kr";
        return;
    }

    cart.forEach((product) => {
        cartItems.innerHTML += `
          <div class="cart-item">
            <div class="cart-item-info">
              <h3>${product.title}</h3>
              <p class="cart-price">${product.price.toFixed(2)} kr</p>
              <div class="quantity-controls">
                <button class="decrease-quantity" data-id="${product.id}">−</button>
                <span>Antal: ${product.quantity}</span>
                <button class="increase-quantity" data-id="${product.id}">+</button>
              </div>
            </div>
          </div>`;
    });

    
    // Calculate the total price of all products in the cart
    const total = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);
    cartTotal.textContent = `${total.toFixed(2)} kr`;
};

// Handle quantity button clicks (outside renderCart, runs only once)
    const cartItems=document.querySelector("#cartItems")
        cartItems.addEventListener("click", (event) => {
    const productId = Number(event.target.dataset.id);

    if (event.target.classList.contains("increase-quantity")) {
        const product = cart.find((item) => item.id === productId);
        if (product) {
            product.quantity++;
        }
    }

    if (event.target.classList.contains("decrease-quantity")) {
        const product = cart.find((item) => item.id === productId);
        if (product) {
            product.quantity--;
            if (product.quantity === 0) {
                cart = cart.filter((item) => item.id !== productId);
            }
        }
    }

    renderCart();
});
document.querySelector("#categoryFilter")
.addEventListener("change", filterProducts);
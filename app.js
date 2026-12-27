// Store products added to the shopping cart
let cart =[];

//Store products fetched from the API
let products = [];

//fetch products from the API
const getProducts = async () => {
  try {
    const loadingSpinner = document.querySelector("#loadingSpinner");
    loadingSpinner.style.display = "block";
    //delete later//
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const response = await fetch ("https://dummyjson.com/products");
    
    if(!response.ok) {
        throw new Error("Kunde inte hämta produkter");
    }
    const data = await response.json();
    loadingSpinner.style.display = "none";

    products = data.products;
    getCategories();
    renderProducts(products);
  

  } catch (error) {
    loadingSpinner.style.display ="none";
    
    const errorMessage = document.querySelector("#errorMessage");
    errorMessage.textContent = "Det gick inte att hämta produkterna. Försök igen senare.";
    errorMessage.style.display = "block";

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
//Filter and sort products
const filterProducts = () => {
    const categoryFilter = document.querySelector("#categoryFilter");
    const selectedCategory = categoryFilter.value;

    let filteredProducts = products;

    if (selectedCategory !== "all") {
        filteredProducts = products.filter((product) => {
            return product.category === selectedCategory;
        });
    }
   
    // Get the selected sorting option
    const sortFilter = document.querySelector("#sortProducts");
    const selectedSort = sortFilter.value;

    // Make a copy before sorting
    let sortedProducts = [...filteredProducts];

    if (selectedSort === "price-low") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "price-high") {
        sortedProducts.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "title-az") {
        sortedProducts.sort((a, b) => a.title.localeCompare(b.title, "sv"));
    } else if (selectedSort === "title-za") {
        sortedProducts.sort((a, b) => b.title.localeCompare(a.title, "sv"));
    }

    renderProducts(sortedProducts);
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
            <img 
              class="cart-item-image"
              src="${product.thumbnail}"
              alt="${product.title}"
             >
            <div class="cart-item-info">
              <h3>${product.title}</h3>
              <p class="cart-price">${product.price.toFixed(2)} kr</p>
              <div class="quantity-controls">
                <button class="decrease-quantity" data-id="${product.id}">−</button>
                <span>Antal: ${product.quantity}</span>
                <button class="increase-quantity" data-id="${product.id}">+</button>
              </div>

              <button class= "remove-product" data-id="${product.id}">
                Ta bort
              </button>
            </div>
          </div>`;
    });

    
    // Calculate the total price of all products in the cart
    const total = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);
    cartTotal.textContent = `${total.toFixed(2)} kr`;
};

// Handle quantity and remove button clicks
    const cartItems=document.querySelector("#cartItems")
        cartItems.addEventListener("click", (event) => {
    const productId = Number(event.target.dataset.id);

// Increase product quantity
    if (event.target.classList.contains("increase-quantity")) {
        const product = cart.find((item) => item.id === productId);

        if (product) {
            product.quantity++;
        }
    }

    //Decrease product quantity
    if (event.target.classList.contains("decrease-quantity")) {
        const product = cart.find((item) => item.id === productId);

        if (product) {
            product.quantity--;

            if (product.quantity === 0) {
                cart = cart.filter((item) => item.id !== productId);
            }
        }
    }
// Remove product completely

     if (event.target.classList.contains("remove-product")) {
        cart = cart.filter((item) => item.id !== productId);
     }

     //Update the shopping cart
    renderCart();

});
document.querySelector("#categoryFilter")
.addEventListener("change", filterProducts);

 document.querySelector("#sortProducts")
.addEventListener("change", filterProducts);

// Handle add-to-cart button clicks
const productList = document.querySelector("#productList");
productList.addEventListener("click", (event) => {
    if (event.target.classList.contains("add-to-cart")) {
        const productId = Number(event.target.dataset.id);
        const selectedProduct = products.find((item) => item.id === productId);
        if (!selectedProduct) {
            return;
        }
        const existingProduct = cart.find((item) => item.id === productId);
        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ ...selectedProduct, quantity: 1 });
        }
        renderCart();
            checkoutMessage.textContent = "";

    }
});

const checkoutButton = document.querySelector("#checkoutButton");
const checkoutMessage = document.querySelector("#checkoutMessage");
  checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMessage.textContent ="Din varukorg är tom!";
    return;
  }
    checkoutMessage.textContent = "Tack för ditt köp!";
// Clear the cart
cart = [];
renderCart();
   
    setTimeout(() =>{
        checkoutMessage.textContent = "";
    }, 2000);
    });

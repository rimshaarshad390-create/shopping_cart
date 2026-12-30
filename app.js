
// PRODUCT DATA

let products = [
    {
        id: 1,
        name: "Classic White Shirt",
        category: "Clothing",
        price: 2500,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 2,
        name: "Premium Sneakers",
        category: "Shoes",
        price: 4500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 3,
        name: "Leather Handbag",
        category: "Accessories",
        price: 3800,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 4,
        name: "Casual T-Shirt",
        category: "Clothing",
        price: 1800,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 5,
        name: "Classic Watch",
        category: "Accessories",
        price: 5200,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 6,
        name: "Running Shoes",
        category: "Shoes",
        price: 4200,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 7,
        name: "Denim Jacket",
        category: "Clothing",
        price: 3500,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 8,
        name: "Stylish Sunglasses",
        category: "Accessories",
        price: 2200,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];


// LOCAL STORAGE DATA

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("novaWishlist")) || [];


// GET HTML ELEMENTS

let productGrid = document.getElementById("productGrid");
let cartItems = document.getElementById("cartItems");
let wishlistItems = document.getElementById("wishlistItems");

let cartCount = document.getElementById("cartCount");
let wishCount = document.getElementById("wishCount");

let subtotal = document.getElementById("subtotal");
let delivery = document.getElementById("delivery");
let total = document.getElementById("total");

let cartSidebar = document.getElementById("cartSidebar");
let wishlistSidebar = document.getElementById("wishlistSidebar");
let overlay = document.getElementById("overlay");

let checkoutModal = document.getElementById("checkoutModal");

let searchInput = document.getElementById("searchInput");
let emptyMessage = document.getElementById("emptyMessage");

let currentCategory = "All";


// SAVE DATA

function saveData() {
    localStorage.setItem("novaCart", JSON.stringify(cart));
    localStorage.setItem("novaWishlist", JSON.stringify(wishlist));
}


// PRICE FORMAT

function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}


// DISPLAY PRODUCTS

function displayProducts() {

    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(function(product) {

        let matchCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        let matchSearch =
            product.name.toLowerCase().includes(searchValue);

        return matchCategory && matchSearch;

    });

    productGrid.innerHTML = "";

    emptyMessage.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(function(product) {

        let isLiked = wishlist.includes(product.id);

        productGrid.innerHTML += `
            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}"
                    alt="${product.name}">

                    <button class="wishlist-btn ${isLiked ? "liked" : ""}"
                    data-wish="${product.id}"
                    aria-label="Add to wishlist">

                        <i class="${isLiked ? "fa-solid" : "fa-regular"} fa-heart"></i>

                    </button>

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <button class="add-btn" data-add="${product.id}">
                        <i class="fa-solid fa-bag-shopping"></i>
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

    });

}


// ADD TO CART

function addToCart(id) {

    let existingProduct = cart.find(function(item) {
        return item.id === id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveData();
    displayCart();

}


// DISPLAY CART

function displayCart() {

    cartItems.innerHTML = "";

    let itemCount = 0;
    let subTotalPrice = 0;

    cart.forEach(function(item) {

        let product = products.find(function(p) {
            return p.id === item.id;
        });

        if (!product) return;

        itemCount += item.quantity;

        subTotalPrice += product.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">

                    <h4>${product.name}</h4>

                    <p>${formatPrice(product.price)}</p>

                    <div class="quantity">

                        <button data-decrease="${product.id}">−</button>

                        <span>${item.quantity}</span>

                        <button data-increase="${product.id}">+</button>

                    </div>

                    <button class="remove-btn"
                    data-remove="${product.id}">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    cartCount.innerText = itemCount;

    subtotal.innerText = formatPrice(subTotalPrice);

    let deliveryFee = cart.length > 0 ? 200 : 0;

    delivery.innerText = formatPrice(deliveryFee);

    total.innerText = formatPrice(subTotalPrice + deliveryFee);


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-message">
                Your shopping cart is empty!
            </p>
        `;

    }

}


// INCREASE QUANTITY

function increaseQuantity(id) {

    let item = cart.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantity++;
    }

    saveData();
    displayCart();

}


// DECREASE QUANTITY

function decreaseQuantity(id) {

    let item = cart.find(function(p) {
        return p.id === id;
    });

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(function(p) {
                return p.id !== id;
            });

        }

    }

    saveData();
    displayCart();

}


// REMOVE PRODUCT

function removeProduct(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    displayCart();

}


// WISHLIST

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(function(item) {
            return item !== id;
        });

    } else {

        wishlist.push(id);

    }

    saveData();
    displayProducts();
    displayWishlist();

}


// DISPLAY WISHLIST

function displayWishlist() {

    wishlistItems.innerHTML = "";

    wishCount.innerText = wishlist.length;

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <p class="empty-message">
                Your wishlist is empty!
            </p>
        `;

        return;
    }

    wishlist.forEach(function(id) {

        let product = products.find(function(p) {
            return p.id === id;
        });

        if (!product) return;

        wishlistItems.innerHTML += `

            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">

                    <h4>${product.name}</h4>

                    <p>${formatPrice(product.price)}</p>

                    <button class="add-btn"
                    data-add="${product.id}">
                        Add to Cart
                    </button>

                    <button class="remove-btn"
                    data-wish="${product.id}">
                        Remove from Wishlist
                    </button>

                </div>

            </div>

        `;

    });

}


// CATEGORY FILTER

document.querySelectorAll(".category-card").forEach(function(button) {

    button.addEventListener("click", function() {

        currentCategory = button.dataset.category;

        document.querySelectorAll(".category-card").forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// SEARCH

searchInput.addEventListener("input", function() {
    displayProducts();
});


// PRODUCT BUTTON EVENTS

productGrid.addEventListener("click", function(e) {

    let addButton = e.target.closest("[data-add]");
    let wishButton = e.target.closest("[data-wish]");

    if (addButton) {
        addToCart(Number(addButton.dataset.add));
    }

    if (wishButton) {
        toggleWishlist(Number(wishButton.dataset.wish));
    }

});


// CART BUTTON EVENTS

cartItems.addEventListener("click", function(e) {

    let increaseButton = e.target.closest("[data-increase]");
    let decreaseButton = e.target.closest("[data-decrease]");
    let removeButton = e.target.closest("[data-remove]");

    if (increaseButton) {
        increaseQuantity(Number(increaseButton.dataset.increase));
    }

    if (decreaseButton) {
        decreaseQuantity(Number(decreaseButton.dataset.decrease));
    }

    if (removeButton) {
        removeProduct(Number(removeButton.dataset.remove));
    }

});


// WISHLIST BUTTON EVENTS

wishlistItems.addEventListener("click", function(e) {

    let addButton = e.target.closest("[data-add]");
    let removeButton = e.target.closest("[data-wish]");

    if (addButton) {
        addToCart(Number(addButton.dataset.add));
    }

    if (removeButton) {
        toggleWishlist(Number(removeButton.dataset.wish));
    }

});


// OPEN CART

document.getElementById("cartBtn").addEventListener("click", function() {

    cartSidebar.classList.add("open");
    wishlistSidebar.classList.remove("open");
    overlay.classList.add("show");

});


// CLOSE CART

document.getElementById("closeCart").addEventListener("click", closeSidebars);


// OPEN WISHLIST

document.getElementById("wishlistBtn").addEventListener("click", function() {

    displayWishlist();

    wishlistSidebar.classList.add("open");
    cartSidebar.classList.remove("open");
    overlay.classList.add("show");

});


// CLOSE WISHLIST

document.getElementById("closeWishlist").addEventListener("click", closeSidebars);


// CLOSE SIDEBARS

function closeSidebars() {

    cartSidebar.classList.remove("open");
    wishlistSidebar.classList.remove("open");
    overlay.classList.remove("show");

}

overlay.addEventListener("click", closeSidebars);


// CHECKOUT BUTTON

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add products first.");

        return;

    }

    closeSidebars();

    checkoutModal.classList.add("show");

});


// CLOSE CHECKOUT MODAL

document.getElementById("closeModal").addEventListener("click", function() {

    checkoutModal.classList.remove("show");

});


// CHECKOUT FORM

document.getElementById("checkoutForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        checkoutModal.classList.remove("show");
        return;
    }

    let customerName = document.getElementById("customerName").value.trim();

    let customerEmail = document.getElementById("customerEmail").value.trim();

    let customerPhone = document.getElementById("customerPhone").value.trim();

    let customerAddress = document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerEmail || !customerPhone || !customerAddress) {
        alert("Please fill all fields.");
        return;
    }

    let orderTotal = cart.reduce(function(sum, item) {

        let product = products.find(function(p) {
            return p.id === item.id;
        });

        return sum + (product.price * item.quantity);

    }, 0) + 200;

    let orderId = "NOVA" + Date.now();

    alert(
        "Order Placed Successfully!\n\n" +
        "Order ID: " + orderId +
        "\nCustomer: " + customerName +
        "\nTotal: " + formatPrice(orderTotal) +
        "\n\nThank you for shopping with Nova!"
    );

    cart = [];

    saveData();
    displayCart();

    document.getElementById("checkoutForm").reset();

    checkoutModal.classList.remove("show");

});


// ESCAPE KEY

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {

        closeSidebars();

        checkoutModal.classList.remove("show");

    }

});


// INITIAL DISPLAY

displayProducts();
displayCart();
displayWishlist();

document.querySelector('[data-category="All"]').classList.add("active");

const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll("article");

// ---------------- CART ----------------

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.innerText = cart.length;
}

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const product = {
            id: button.dataset.id,
            name: button.dataset.name,
            price: button.dataset.price
        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        if (cartCount) {
            cartCount.innerText = cart.length;
        }

        alert("Product added to cart!");
    });

});

// ---------------- WISHLIST ----------------

let wishlistCount = parseInt(localStorage.getItem("wishlistCount")) || 0;

const wishlistCounter = document.getElementById("wishlist-count");

if (wishlistCounter) {
    wishlistCounter.innerText = wishlistCount;
}

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.classList.contains("active")) {
            button.classList.remove("active");
            wishlistCount--;
        } else {
            button.classList.add("active");
            wishlistCount++;
        }

        if (wishlistCounter) {
            wishlistCounter.innerText = wishlistCount;
        }

        localStorage.setItem("wishlistCount", wishlistCount);

    });

});

// ---------------- SEARCH ----------------

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const searchText = searchInput.value.toLowerCase();

        products.forEach((product) => {

            const productName = product.querySelector("h3").innerText.toLowerCase();

            if (productName.includes(searchText)) {
                product.style.display = "flex";
            } else {
                product.style.display = "none";
            }

        });

    });

}
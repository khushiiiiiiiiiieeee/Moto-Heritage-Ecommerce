const cartCount = document.getElementById("cart-count");
const wishlistCount = document.getElementById("wishlist-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

console.log("Cart Data:", cart);

if (cartCount) {
    cartCount.innerText = cart.length;
}

if (wishlistCount) {
    wishlistCount.innerText = wishlist.length;
}

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");


if (cart.length === 0) {

    cartItems.innerHTML = "<p>Your cart is empty.</p>";

} else {

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((product) => {


        total += parseFloat(product.price);


        cartItems.innerHTML += `
            <div class="tech-border p-4 mb-4 flex justify-between items-center">
                <div>
                    <h3 class="font-bold">${product.name}</h3>
                    <p>$${product.price}</p>
                </div>

                <button class="remove-btn" data-id="${product.id}">
                    Remove
                </button>
            </div>
        `;

    });

    totalPrice.innerText = "$" + total;

}
const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const id = button.dataset.id;

        cart = cart.filter((product) => product.id !== id);

        localStorage.setItem("cart", JSON.stringify(cart));

        location.reload();

    });

});
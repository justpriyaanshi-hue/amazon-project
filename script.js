// Initialize cart count
let cartCount = 0;

// Grab DOM elements
const cartCountElement = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartButton = document.getElementById('cart-btn');

// Add event listener to each button
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Increment count
        cartCount++;
        cartCountElement.innerText = cartCount;

        // Visual feedback
        const productName = e.target.getAttribute('data-product');
        alert(`${productName} added to cart!`);
    });
});

// Cart Click Action
cartButton.addEventListener('click', () => {
    alert(`You have ${cartCount} item(s) in your cart.`);
});
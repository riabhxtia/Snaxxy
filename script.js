// Cart Array
let cart = JSON.parse(localStorage.getItem("snaxxyCart")) || [];

// Update Cart UI on Load
document.addEventListener("DOMContentLoaded", () => {
  updateCartDisplay();
  renderRelatedProducts();
});

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("snaxxyCart", JSON.stringify(cart));
  updateCartDisplay();
  alert(product.name + " added to cart!");
}

function updateCartDisplay() {
  const countBadge = document.getElementById("cart-count");
  const cartItemsDiv = document.getElementById("cart-items");

  if (countBadge) countBadge.innerText = cart.length;

  if (cartItemsDiv) {
    if (cart.length === 0) {
      cartItemsDiv.innerHTML =
        '<p class="text-center text-muted mt-5">Your cart is empty.</p>';
    } else {
      cartItemsDiv.innerHTML = cart
        .map(
          (item, index) => `
                <div class="d-flex justify-content-between align-items-center mb-3 border-bottom border-secondary pb-2 text-white">
                    <div>
                        <h6 class="m-0">${item.name}</h6>
                        <small>Rs. ${item.price}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})">X</button>
                </div>
            `
        )
        .join("");

      // Add Total
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      cartItemsDiv.innerHTML += `<div class="mt-3 text-end text-white fw-bold">Total: Rs. ${total}</div>`;
    }
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("snaxxyCart", JSON.stringify(cart));
  updateCartDisplay();
}

// Generate Related Products on product.html
function renderRelatedProducts() {
  const container = document.getElementById("related-products");
  if (!container) return;

  const products = [
    { id: 1, name: "Okra Chips", price: 240, theme: "green" },
    { id: 2, name: "Sweet Potato", price: 240, theme: "red" },
    { id: 3, name: "Beetroot Chips", price: 240, theme: "purple" },
    { id: 4, name: "Family Pack", price: 899, theme: "purple" },
  ];

  container.innerHTML = products
    .map(
      (p) => `
        <div class="col-md-3">
            <div class="related-card d-flex flex-column h-100">
                <div class="product-img-box w-100 mb-3" style="height: 200px; font-size:1rem;">${p.name}</div>
                <h5 class="mb-1">${p.name}</h5>
                <p class="text-gold">Rs. ${p.price}</p>
                <a href="product.html?theme=${p.theme}" class="btn btn-gold btn-sm w-100 mt-auto text-dark fw-bold">View</a>
            </div>
        </div>
    `
    )
    .join("");
}

// ==== Shopping Cart Logic ====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
if (cartCount) {
  cartCount.textContent = cart.length;
}

// ==== Add to Cart ====
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const productId = button.getAttribute("data-id");
    cart.push(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
    if (cartCount) cartCount.textContent = cart.length;
  });
});

// ==== Display Cart Items ====
const cartItemsContainer = document.getElementById("cart-items");
if (cartItemsContainer) {
  const productData = {
    1: { name: "Wireless Earbuds", price: 59.99, img: "https://images.pexels.com/photos/3775147/pexels-photo-3775147.jpeg" },
    2: { name: "Smartwatch", price: 129.99, img: "https://images.pexels.com/photos/3775146/pexels-photo-3775146.jpeg" },
    3: { name: "Phone Case", price: 19.99, img: "https://images.pexels.com/photos/3775145/pexels-photo-3775145.jpeg" },
    4: { name: "Portable Charger", price: 39.99, img: "https://images.pexels.com/photos/3775144/pexels-photo-3775144.jpeg" },
    5: { name: "Bluetooth Speaker", price: 79.99, img: "https://images.pexels.com/photos/3775143/pexels-photo-3775143.jpeg" },
    6: { name: "Fitness Tracker", price: 49.99, img: "https://images.pexels.com/photos/3775142/pexels-photo-3775142.jpeg" },
  };

  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((id, index) => {
      const product = productData[id];
      if (product) {
        total += product.price;
        const item = document.createElement("div");
        item.className = "cart-item";
        item.innerHTML = `
          <div class="cart-item-info">
            <p class="cart-item-name">${product.name}</p>
            <p class="price">R${product.price.toFixed(2)}</p>
          </div>
          <button class="cart-item-remove" data-index="${index}">×</button>
        `;
        cartItemsContainer.appendChild(item);
      }
    });

    document.getElementById("cart-total").textContent = total.toFixed(2);

    document.querySelectorAll(".cart-item-remove").forEach(button => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        location.reload();
      });
    });
  }
}

// ==== Checkout Form ====
const checkoutForm = document.getElementById("checkout-form");
const orderSuccess = document.getElementById("order-success");

if (checkoutForm && orderSuccess) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.removeItem("cart");
    checkoutForm.classList.add("hidden");
    orderSuccess.classList.remove("hidden");
  });
}

// ==== Contact Form (no backend, just message) ====
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}

const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
  document.body.classList.toggle('menu-open');
  toggle.classList.toggle('open');
});





'use strict';

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () { modal.classList.add('closed') }

// modal eventListener
modalCloseOverlay.addEventListener('click', modalCloseFunc);
modalCloseBtn.addEventListener('click', modalCloseFunc);





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
toastCloseBtn.addEventListener('click', function () {
  notificationToast.classList.add('closed');
});





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}





// LOGIN SYSTEM
document.addEventListener('DOMContentLoaded', function() {

// Login modal variables
const loginModal = document.querySelector('[data-login-modal]');
const loginModalCloseBtn = document.querySelector('[data-login-modal-close]');
const loginModalOverlay = document.querySelector('[data-login-modal-overlay]');
const userBtn = document.querySelector('[data-user-btn]');

// Forms
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const userProfile = document.getElementById('userProfile');

// Toggle links
const showSignupLink = document.querySelector('[data-show-signup]');
const showLoginLink = document.querySelector('[data-show-login]');
const formTitle = document.querySelector('[data-form-title]');

// Logout button
const logoutBtn = document.getElementById('logoutBtn');

// User display
const userNameDisplay = document.getElementById('userNameDisplay');

// Check if user is logged in on page load
checkLoginStatus();

// Open login modal
userBtn.addEventListener('click', function() {
  loginModal.classList.remove('closed');
  loginModal.classList.add('active');
  overlay.classList.add('active');
  checkLoginStatus();
});

// Close login modal
function closeLoginModal() {
  loginModal.classList.add('closed');
  loginModal.classList.remove('active');
  overlay.classList.remove('active');
}

loginModalCloseBtn.addEventListener('click', closeLoginModal);
loginModalOverlay.addEventListener('click', closeLoginModal);

// Toggle between login and signup forms
showSignupLink.addEventListener('click', function(e) {
  e.preventDefault();
  loginForm.style.display = 'none';
  signupForm.style.display = 'block';
  formTitle.textContent = 'Sign Up';
});

showLoginLink.addEventListener('click', function(e) {
  e.preventDefault();
  signupForm.style.display = 'none';
  loginForm.style.display = 'block';
  formTitle.textContent = 'Login';
});

// Handle signup
signupForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;
  
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  // Save user data to localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    alert('User with this email already exists!');
    return;
  }
  
  // Create user with join date
  const joinDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' });
  users.push({ name, email, password, joinDate });
  localStorage.setItem('users', JSON.stringify(users));
  
  alert('Account created successfully! Please login.');
  
  // Switch to login form
  signupForm.style.display = 'none';
  loginForm.style.display = 'block';
  formTitle.textContent = 'Login';
  signupForm.reset();
});

// Handle login
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Save logged-in user
    localStorage.setItem('currentUser', JSON.stringify(user));
    alert('Login successful!');
    loginForm.reset();
    checkLoginStatus();
  } else {
    alert('Invalid email or password!');
  }
});

// Handle logout
logoutBtn.addEventListener('click', function() {
  localStorage.removeItem('currentUser');
  alert('Logged out successfully!');
  checkLoginStatus();
});

// Check login status and update UI
function checkLoginStatus() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (currentUser) {
    // User is logged in
    loginForm.style.display = 'none';
    signupForm.style.display = 'none';
    userProfile.style.display = 'block';
    
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
    
    // Update header button
    userNameDisplay.textContent = currentUser.name.split(' ')[0];
    userNameDisplay.style.display = 'inline';
    
    formTitle.textContent = 'My Account';
  } else {
    // User is not logged in
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    userProfile.style.display = 'none';
    
    userNameDisplay.style.display = 'none';
    formTitle.textContent = 'Login';
  }
}





// WISHLIST AND CART SYSTEM

// Wishlist modal
const wishlistModal = document.querySelector('[data-wishlist-modal]');
const wishlistBtn = document.querySelector('[data-wishlist-btn]');
const wishlistClose = document.querySelector('[data-wishlist-close]');
const wishlistOverlay = document.querySelector('[data-wishlist-overlay]');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistItems = document.getElementById('wishlistItems');

// Cart modal
const cartModal = document.querySelector('[data-cart-modal]');
const cartBtn = document.querySelector('[data-cart-btn]');
const cartClose = document.querySelector('[data-cart-close]');
const cartOverlay = document.querySelector('[data-cart-overlay]');
const cartCount = document.getElementById('cartCount');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const totalAmount = document.getElementById('totalAmount');

// Initialize wishlist and cart from localStorage
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// Update counts on page load
updateWishlistCount();
updateCartCount();

// Open wishlist modal
wishlistBtn.addEventListener('click', function() {
  wishlistModal.classList.remove('closed');
  wishlistModal.classList.add('active');
  overlay.classList.add('active');
  displayWishlist();
});

// Close wishlist modal
function closeWishlist() {
  wishlistModal.classList.add('closed');
  wishlistModal.classList.remove('active');
  overlay.classList.remove('active');
}
wishlistClose.addEventListener('click', closeWishlist);
wishlistOverlay.addEventListener('click', closeWishlist);

// Open cart modal
cartBtn.addEventListener('click', function() {
  cartModal.classList.remove('closed');
  cartModal.classList.add('active');
  overlay.classList.add('active');
  displayCart();
});

// Close cart modal
function closeCart() {
  cartModal.classList.add('closed');
  cartModal.classList.remove('active');
  overlay.classList.remove('active');
}
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Update wishlist count
function updateWishlistCount() {
  wishlistCount.textContent = wishlist.length;
}

// Update cart count
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

// Display wishlist items
function displayWishlist() {
  if (wishlist.length === 0) {
    wishlistItems.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Your wishlist is empty. Start adding items you love!</p>';
    return;
  }

  wishlistItems.innerHTML = wishlist.map((item, index) => `
    <div style="display: flex; align-items: center; padding: 15px; border-bottom: 1px solid #eee; gap: 15px;">
      <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
      <div style="flex: 1;">
        <h4 style="color: #333; margin-bottom: 5px;">${item.name}</h4>
        <p style="color: #ff6b6b; font-weight: bold;">${item.price}</p>
      </div>
      <button onclick="removeFromWishlist(${index})" style="background: #ff6b6b; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
        <ion-icon name="trash-outline" style="font-size: 18px;"></ion-icon>
      </button>
      <button onclick="moveToCart(${index})" class="btn-newsletter" style="padding: 8px 15px; font-size: 14px;">
        Add to Cart
      </button>
    </div>
  `).join('');
}

// Display cart items
function displayCart() {
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Your cart is empty. Start shopping now!</p>';
    cartTotal.style.display = 'none';
    return;
  }

  cartItemsDiv.innerHTML = cart.map((item, index) => `
    <div style="display: flex; align-items: center; padding: 15px; border-bottom: 1px solid #eee; gap: 15px;">
      <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
      <div style="flex: 1;">
        <h4 style="color: #333; margin-bottom: 5px;">${item.name}</h4>
        <p style="color: #ff6b6b; font-weight: bold;">${item.price}</p>
        <div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
          <button onclick="updateQuantity(${index}, -1)" style="width: 30px; height: 30px; border: 1px solid #ddd; border-radius: 5px; background: white; cursor: pointer;">-</button>
          <span style="font-weight: bold;">${item.quantity}</span>
          <button onclick="updateQuantity(${index}, 1)" style="width: 30px; height: 30px; border: 1px solid #ddd; border-radius: 5px; background: white; cursor: pointer;">+</button>
        </div>
      </div>
      <button onclick="removeFromCart(${index})" style="background: #ff6b6b; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
        <ion-icon name="trash-outline" style="font-size: 18px;"></ion-icon>
      </button>
    </div>
  `).join('');

  // Calculate and display total
  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('₹', '').replace(',', ''));
    return sum + (price * item.quantity);
  }, 0);
  
  totalAmount.textContent = `₹${total.toFixed(2)}`;
  cartTotal.style.display = 'block';
}

// Add to wishlist (called from product cards)
window.addToWishlist = function(name, price, image) {
  // Check if item already exists
  if (wishlist.find(item => item.name === name)) {
    alert('Item already in wishlist!');
    return;
  }

  wishlist.push({ name, price, image });
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  
  // Show notification
  notificationToast.classList.remove('closed');
  setTimeout(() => {
    notificationToast.classList.add('closed');
  }, 2000);
}

// Add to cart (called from product cards or wishlist)
window.addToCart = function(name, price, image) {
  // Check if item already exists
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  
  // Show notification
  notificationToast.classList.remove('closed');
  setTimeout(() => {
    notificationToast.classList.add('closed');
  }, 2000);
}

// Remove from wishlist
window.removeFromWishlist = function(index) {
  wishlist.splice(index, 1);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  displayWishlist();
}

// Remove from cart
window.removeFromCart = function(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

// Move item from wishlist to cart
window.moveToCart = function(index) {
  const item = wishlist[index];
  addToCart(item.name, item.price, item.image);
  removeFromWishlist(index);
}

// Update cart item quantity
window.updateQuantity = function(index, change) {
  cart[index].quantity += change;
  
  if (cart[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
  }
}

// Proceed to checkout
window.proceedToCheckout = function() {
  if (cart.length === 0) {
    showNotification('Your cart is empty!', 'Please add items to cart before checkout.');
    return;
  }
  window.location.href = 'checkout.html';
}

}); // End of DOMContentLoaded
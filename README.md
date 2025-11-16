# HAPPY DEAL - E-Commerce Website

![Status](https://img.shields.io/badge/status-active-success.svg)
![Version](https://img.shields.io/badge/version-2.0-blue.svg)
![License](https://img.shields.io/badge/license-free-green.svg)

HAPPY DEAL is a fully responsive e-commerce website with complete shopping functionality, built using HTML, CSS, and JavaScript. The website is optimized for Indian market with INR pricing and localized for Kolkata, India.

## 🚀 Features

### Core Functionality

- ✅ **User Authentication System**

  - Sign Up / Login functionality
  - User profile management
  - Persistent login sessions using localStorage
  - Logout functionality

- 🛒 **Shopping Cart**

  - Add/remove items
  - Update quantities
  - Real-time price calculation
  - Subtotal, tax (18%), and shipping calculation
  - Cart counter in header

- ❤️ **Wishlist System**

  - Save favorite products
  - Move items from wishlist to cart
  - Remove items from wishlist
  - Wishlist counter in header

- 💳 **Checkout Process**

  - Complete shipping form
  - Multiple payment options (COD, Card, UPI, Net Banking)
  - Order summary with price breakdown
  - Order confirmation with unique Order ID
  - Auto-fill customer details for logged-in users

- 📦 **Order Management**

  - Order history saved in localStorage
  - Order tracking (demo)
  - Order details view in profile page

- 📱 **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Fast animations (0.15-0.2s transitions)
  - Instant modal popups

### Product Features

- Multiple product categories
- Product showcases (New Arrivals, Trending, Best Sellers)
- Add to cart/wishlist buttons on all products
- Product images with hover effects
- Price display with discounts

### UI/UX Enhancements

- Gradient logo with cursive font
- Red-pink gradient color scheme (#ff6b6b to #ee5a6f)
- Smooth transitions and animations
- Toast notifications for user actions
- Newsletter signup (with modal)
- Search functionality
- Category dropdown menus

## 🌐 Localization

**Location:** Kolkata, India  
**Currency:** Indian Rupee (₹)  
**Languages:** English, हिन्दी (Hindi), বাংলা (Bengali)  
**Contact:**

- Phone: +91-1234567890
- Email: happydeal@gmail.com

## 📋 Prerequisites

Before you begin, ensure you have:

- A modern web browser (Chrome, Firefox, Safari, Edge)
- [Git](https://git-scm.com/downloads "Download Git") installed on your system
- Python (optional, for local server)

## 🔧 Installation

### Clone the Repository

**Windows:**

```bash
git clone https://github.com/codewithsadee/anon-ecommerce-website.git
cd anon-ecommerce-website
```

**Linux and macOS:**

```bash
sudo git clone https://github.com/codewithsadee/anon-ecommerce-website.git
cd anon-ecommerce-website
```

### Run Locally

**Option 1: Direct HTML (Simple)**

```bash
# Simply open index.html in your browser
Start-Process index.html  # Windows PowerShell
# OR
open index.html          # macOS
xdg-open index.html      # Linux
```

**Option 2: Python HTTP Server (Recommended)**

```bash
# Python 3
python -m http.server 8080

# Then open browser to: http://localhost:8080
```

**Option 3: VS Code Live Server**

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
anon-ecommerce-website/
├── index.html              # Main landing page
├── profile.html            # User profile page
├── checkout.html           # Checkout page
├── assets/
│   ├── css/
│   │   └── style-prefix.css    # Main stylesheet
│   ├── js/
│   │   └── script.js           # Main JavaScript
│   └── images/
│       ├── logo/               # Logo files
│       ├── products/           # Product images
│       ├── icons/              # Icon files
│       └── banner/             # Banner images
├── convert_to_inr.py       # Currency conversion script
└── README.md               # Documentation
```

## 💻 Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
  - Flexbox & Grid layouts
  - CSS Variables for theming
  - Responsive media queries
- **JavaScript (ES6+)** - Functionality
  - DOM manipulation
  - LocalStorage API
  - Event handling
  - Form validation
- **Ionicons 5.5.2** - Icon library
- **Google Fonts** - Poppins font family

## 🎨 Design Elements

- **Color Palette:**

  - Primary: Salmon Pink (#ff6b6b)
  - Secondary: Eerie Black (#333)
  - Background: White (#fff)
  - Text: Onyx (#666)

- **Typography:**

  - Font Family: Poppins (Google Fonts)
  - Logo: Brush Script MT (cursive)

- **Effects:**
  - Gradient overlays
  - Box shadows
  - Smooth transitions (0.15-0.2s)
  - Hover effects on buttons and cards

## 🎯 Key Features Implementation

### 1. User Authentication

- Registration with validation
- Login with credentials check
- Session management via localStorage
- Profile page with user details

### 2. Shopping Cart System

```javascript
// Add to cart
addToCart(name, price, image);
// Update quantity
updateQuantity(index, change);
// Remove item
removeFromCart(index);
```

### 3. Wishlist Management

```javascript
// Add to wishlist
addToWishlist(name, price, image);
// Move to cart
moveToCart(index);
// Remove from wishlist
removeFromWishlist(index);
```

### 4. Checkout Flow

1. View cart items
2. Click "Proceed to Checkout"
3. Fill shipping information
4. Select payment method
5. Place order
6. Get confirmation with Order ID

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔐 Data Storage

All data is stored in browser's localStorage:

- `users` - User accounts
- `currentUser` - Active session
- `cart` - Shopping cart items
- `wishlist` - Saved items
- `orders` - Order history

**Note:** This is a demo project. For production, use a proper backend with database.

## 🚀 Performance Optimizations

- Fast CSS transitions (0.15-0.2s)
- Lazy loading images
- Minimal JavaScript
- Optimized animations
- No external heavy libraries

## 📞 Contact Information

**Developer:** AJAY KUMAR  
**Location:** Kolkata, India  
**Email:** happydeal@gmail.com  
**Phone:** +91-1234567890

## 🙏 Credits

Original Template: [codewithsadee/anon-ecommerce-website](https://github.com/codewithsadee/anon-ecommerce-website)  
Modified & Enhanced by: AJAY KUMAR

## 📄 License

This project is **free to use** and does not contain any license restrictions.

## 🔄 Version History

**v2.0 (Current)**

- Complete rebrand to HAPPY DEAL
- Indian market localization
- Full shopping cart implementation
- Wishlist feature
- User authentication system
- Checkout process
- Profile page
- Order management
- Performance optimizations

**v1.0 (Original)**

- Base Anon template
- Static product showcase

---

Made with ❤️ in Kolkata, India

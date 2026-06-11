# 🛍️ SHA MART PROFESSIONAL E-COMMERCE PLATFORM V2.0

**Complete Professional E-Commerce Website with MongoDB, Animations, and Advanced Features**

---

## 📋 PROJECT OVERVIEW

Sha Mart is a fully-featured, professional e-commerce platform built with:

- **Frontend:** HTML5, CSS3 with animations, Bootstrap 5, Font Awesome
- **Backend:** Node.js, Express.js, RESTful API
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Design:** Modern Dark Theme with smooth animations
- **Features:** Search, Filters, Cart, Wishlist, User Profiles, Admin Dashboard (coming)

---

## ✨ KEY FEATURES

### 🎯 Frontend Features
- ✅ **Modern Dark Theme** - Professional gradient design
- ✅ **Smooth Animations** - Fade, slide, scale transitions
- ✅ **Responsive Design** - Mobile, tablet, desktop
- ✅ **Search Functionality** - Real-time product search
- ✅ **Advanced Filters** - Category, price range, sorting
- ✅ **Shopping Cart** - Add, remove, update items
- ✅ **Wishlist** - Save favorite products
- ✅ **User Authentication** - Secure login/register
- ✅ **Product Reviews** - Rating and comments
- ✅ **Order History** - Track purchases
- ✅ **Icons** - Font Awesome integration

### 🔧 Backend Features
- ✅ **RESTful API** - 8+ endpoints
- ✅ **MongoDB Integration** - Scalable database
- ✅ **User Management** - Registration, login, profiles
- ✅ **Product Catalog** - CRUD operations
- ✅ **Cart System** - Session management
- ✅ **Search & Filter** - Text search, category, price
- ✅ **Error Handling** - Comprehensive validation
- ✅ **Security** - JWT, password hashing, helmet
- ✅ **CORS Support** - Cross-origin requests
- ✅ **Rate Limiting** - Prevent abuse

### 🎨 Design Features
- ✅ **Gradients** - Professional color schemes
- ✅ **Animations** - Fade, slide, scale, pulse, float
- ✅ **Hover Effects** - Interactive elements
- ✅ **Transitions** - Smooth state changes
- ✅ **Icons** - Font Awesome icons
- ✅ **Responsive** - Mobile-first approach
- ✅ **Dark Theme** - Easy on the eyes
- ✅ **Accessibility** - Semantic HTML

---

## 🚀 QUICK START GUIDE

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud - MongoDB Atlas)
- npm or yarn
- Git (optional)

### 1️⃣ Backend Setup

```bash
# Navigate to project directory
cd shamart_pro

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# MONGODB_URI=mongodb://localhost:27017/shamart
# JWT_SECRET=your_secret_key_here

# Start MongoDB (if using local MongoDB)
# On Windows: mongod
# On Mac/Linux: mongod

# Start the backend server
npm start

# For development with auto-reload
npm run dev
```

**Server runs on:** `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
# The frontend is already in public/ folder
# Just open your browser and go to:
# http://localhost:5000

# Or open public/index.html directly
```

---

## 📁 PROJECT STRUCTURE

```
shamart_pro/
├── config/
│   └── database.js              # MongoDB connection
├── models/
│   ├── User.js                  # User schema
│   ├── Product.js               # Product schema
│   ├── Order.js                 # Order schema
│   ├── Review.js                # Review schema
│   └── Cart.js                  # Cart schema
├── controllers/
│   ├── authController.js        # Auth logic
│   ├── productController.js     # Product logic
│   └── cartController.js        # Cart logic
├── routes/
│   ├── auth.js                  # Auth routes
│   ├── products.js              # Product routes
│   └── cart.js                  # Cart routes
├── middleware/
│   ├── auth.js                  # JWT verification
│   └── errorHandler.js          # Error handling
├── public/
│   ├── index.html               # Home page
│   ├── login.html               # Login page
│   ├── register.html            # Register page
│   ├── css/
│   │   └── style.css            # Styling
│   └── js/
│       └── main.js              # Frontend logic
├── server.js                    # Express server
├── package.json                 # Dependencies
└── .env.example                 # Environment template
```

---

## 🔑 API ENDPOINTS

### Authentication Routes
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
GET    /api/auth/me            - Get current user (requires token)
PUT    /api/auth/profile       - Update user profile (requires token)
```

### Product Routes
```
GET    /api/products           - Get all products (with filters)
GET    /api/products/:id       - Get single product
GET    /api/products/featured  - Get featured products
GET    /api/products/new       - Get new products
GET    /api/products/categories - Get all categories
POST   /api/products           - Create product (admin only)
PUT    /api/products/:id       - Update product (admin only)
DELETE /api/products/:id       - Delete product (admin only)
```

### Cart Routes (Authentication Required)
```
GET    /api/cart               - Get user cart
POST   /api/cart/add           - Add item to cart
POST   /api/cart/remove        - Remove item from cart
PUT    /api/cart/update        - Update item quantity
DELETE /api/cart/clear         - Clear entire cart
```

---

## 📖 EXAMPLE API CALLS

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "03001234567",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products with Filters
```bash
curl "http://localhost:5000/api/products?category=Electronics&sort=price_low&limit=10"
```

### Add to Cart
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productId": "PRODUCT_ID",
    "quantity": 1
  }'
```

---

## 🗄️ DATABASE MODELS

### User Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  address: {
    street, city, province, postalCode, country
  },
  avatar: String,
  role: 'user' | 'admin',
  isVerified: Boolean,
  wishlist: [Product IDs],
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: String,
  images: [String],
  thumbnail: String,
  stock: Number,
  sku: String (unique),
  rating: Number,
  reviewCount: Number,
  reviews: [Review IDs],
  features: [String],
  specifications: Map,
  brand: String,
  seller: User ID,
  isFeatured: Boolean,
  isNew: Boolean,
  discount: Number,
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  orderNumber: String (unique),
  user: User ID,
  items: [{
    product: Product ID,
    quantity: Number,
    price: Number,
    discount: Number
  }],
  shippingAddress: {...},
  paymentMethod: 'card' | 'paypal' | 'cod',
  paymentStatus: 'pending' | 'completed' | 'failed',
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
  subtotal: Number,
  shippingCost: Number,
  tax: Number,
  discount: Number,
  total: Number,
  trackingNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎨 FRONTEND TECHNOLOGIES

### CSS Features
- **Gradients** - Linear and radial gradients
- **Animations** - 10+ custom animations
- **Flexbox & Grid** - Modern layouts
- **Transitions** - Smooth interactions
- **Media Queries** - Responsive design
- **CSS Variables** - Easy theme management

### JavaScript Features
- **Fetch API** - HTTP requests
- **LocalStorage** - Client-side data
- **Event Listeners** - User interactions
- **DOM Manipulation** - Dynamic content
- **Error Handling** - User feedback
- **Async/Await** - Better async code

### Third-Party Libraries
- **Bootstrap 5** - Responsive framework
- **Font Awesome 6** - Icons
- **Google Fonts** - Typography
- **Poppins Font** - Modern typography

---

## 🔒 SECURITY FEATURES

- ✅ **Password Hashing** - BCryptJS
- ✅ **JWT Authentication** - Secure tokens
- ✅ **Helmet** - HTTP headers security
- ✅ **CORS** - Cross-origin handling
- ✅ **Input Validation** - Server & client
- ✅ **Error Handling** - No sensitive data leaks
- ✅ **Rate Limiting** - Prevent brute force
- ✅ **Environment Variables** - Secret management

---

## 📱 RESPONSIVE DESIGN

- **Mobile** - 320px and up
- **Tablet** - 768px and up
- **Desktop** - 1024px and up
- **Large Desktop** - 1440px and up

---

## 🎯 USAGE EXAMPLES

### Search Products
1. Click on search bar in navbar
2. Type product name
3. Press Enter or click search button
4. Results update dynamically

### Filter by Category
1. Scroll to Categories section
2. Click on any category
3. Products filter automatically

### Add to Cart
1. Click "Add" button on any product
2. Item added to cart
3. Cart count updates in navbar

### Create Account
1. Click "Login" in navbar
2. Click "Sign up here"
3. Fill registration form
4. Click "Create Account"
5. Automatically logged in

### Login
1. Go to login page
2. Enter email and password
3. Click "Login"
4. Redirected to home page

---

## 🐛 TROUBLESHOOTING

### MongoDB Connection Error
```
Solution:
1. Make sure MongoDB is running
2. Check MONGODB_URI in .env
3. Try local: mongodb://localhost:27017/shamart
4. Or use MongoDB Atlas cloud
```

### Port 5000 Already in Use
```
Solution:
1. Find process: netstat -ano | findstr :5000
2. Kill process: taskkill /PID <PID> /F
3. Or change PORT in .env file
```

### CORS Error
```
Solution:
Already configured in server.js
Make sure frontend URL matches CORS origin
```

### Products Not Loading
```
Solution:
1. Check MongoDB connection
2. Make sure products are in database
3. Check browser console for errors (F12)
4. Check server logs
```

### Login Not Working
```
Solution:
1. Make sure account is registered
2. Check email and password are correct
3. Verify JWT_SECRET is set
4. Check server logs for errors
```

---

## 📈 PERFORMANCE OPTIMIZATIONS

- ✅ **Image Lazy Loading** - Deferred loading
- ✅ **CSS Minification** - Smaller files
- ✅ **Database Indexing** - Fast queries
- ✅ **Caching** - localStorage usage
- ✅ **Pagination** - Limit data transfer
- ✅ **CDN Resources** - Faster loading

---

## 🚀 DEPLOYMENT

### Deploy Backend to Heroku
```bash
heroku login
heroku create shamart-api
heroku addons:create heroku-mongodb:sandbox
git push heroku main
```

### Deploy Frontend to Vercel
```bash
npm install -g vercel
vercel
```

---

## 📞 SUPPORT

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check browser console (F12)
4. Check server logs

---

## 📄 LICENSE

MIT License - Feel free to use for personal or commercial projects

---

## 🎉 FEATURES COMING SOON

- ✅ Admin Dashboard
- ✅ Payment Gateway Integration (Stripe/JazzCash)
- ✅ Email Notifications
- ✅ Product Reviews & Ratings
- ✅ Wishlist Management
- ✅ Order Tracking
- ✅ Inventory Management
- ✅ Analytics Dashboard
- ✅ Push Notifications
- ✅ Live Chat Support

---

**Build with ❤️ for Sha Mart**

Version 2.0.0 | 2026

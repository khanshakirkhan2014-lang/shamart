# 📊 SHA MART QUICK REFERENCE GUIDE

Fast reference for common tasks and useful information.

---

## 🎯 QUICK START (5 MINUTES)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
```bash
# Copy example .env
cp .env.example .env

# Edit .env file - set your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/shamart
```

### 3. Start Server
```bash
npm start
```

### 4. Open Browser
```
http://localhost:5000
```

---

## 🔑 KEY ENDPOINTS QUICK REFERENCE

### Authentication
| Method | Endpoint | Authentication | Description |
|--------|----------|----------------|-------------|
| POST | `/api/auth/register` | None | Create new account |
| POST | `/api/auth/login` | None | Login and get token |
| GET | `/api/auth/me` | Required | Get current user |
| PUT | `/api/auth/profile` | Required | Update profile |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | None | List all products |
| GET | `/api/products/:id` | None | Get single product |
| GET | `/api/products/featured` | None | Featured products |
| GET | `/api/products/categories` | None | All categories |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cart` | Req | Get user cart |
| POST | `/api/cart/add` | Req | Add to cart |
| POST | `/api/cart/remove` | Req | Remove from cart |
| PUT | `/api/cart/update` | Req | Update quantity |
| DELETE | `/api/cart/clear` | Req | Clear cart |

---

## 🛠️ COMMON COMMANDS

### Development
```bash
npm run dev          # Start with auto-reload
npm start            # Start production
npm test             # Run tests
npm run build        # Build project
```

### Database
```bash
# Start MongoDB locally
mongod

# Access MongoDB shell
mongo
# or
mongosh

# View databases
show dbs

# Use database
use shamart

# View collections
show collections

# View documents
db.users.find()
db.products.find()
db.carts.find()
```

### Useful MongoDB Queries
```javascript
// Find all users
db.users.find()

// Find user by email
db.users.findOne({ email: "user@email.com" })

// Find all products
db.products.find()

// Find products in category
db.products.find({ category: "Electronics" })

// Count products
db.products.countDocuments()

// Update product price
db.products.updateOne(
  { _id: ObjectId("...") },
  { $set: { price: 5000 } }
)

// Delete product
db.products.deleteOne({ _id: ObjectId("...") })

// Clear all users
db.users.deleteMany({})
```

---

## 📝 API REQUEST EXAMPLES

### Postman/curl Examples

#### Register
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

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Products
```bash
curl http://localhost:5000/api/products \
  -H "Content-Type: application/json"

# With filters
curl "http://localhost:5000/api/products?category=Electronics&sort=price_low"
```

#### Add to Cart (requires token)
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

## 🔐 SECURITY CHECKLIST

- [ ] Change JWT_SECRET in .env
- [ ] Use strong password for admin account
- [ ] Enable HTTPS in production
- [ ] Update CORS_ORIGIN in production
- [ ] Keep dependencies updated: `npm update`
- [ ] Use MongoDB Atlas with authentication
- [ ] Never commit .env to version control
- [ ] Use environment variables for secrets
- [ ] Validate input on frontend and backend
- [ ] Enable rate limiting

---

## 📁 FILE LOCATIONS

### Important Files
```
server.js              - Main Express server
config/database.js     - MongoDB connection
models/                - Database schemas
controllers/           - Business logic
routes/                - API endpoints
middleware/            - Express middleware
public/index.html      - Main page
public/css/style.css   - Styling
public/js/main.js      - Frontend logic
.env                   - Configuration
package.json           - Dependencies
README.md              - Documentation
```

---

## 🎨 CUSTOMIZE APPEARANCE

### Change Colors
Edit `public/css/style.css`:
```css
:root {
  --primary: #6366f1;        /* Main color */
  --secondary: #ec4899;      /* Accent color */
  --dark: #1a1a2e;           /* Dark background */
  --darker: #0f0f1e;         /* Darker background */
  --light: #f5f5f5;          /* Light text */
  --text: #e0e0e0;           /* Regular text */
  --border: #2d2d44;         /* Border color */
}
```

### Change Logo
Edit `public/index.html`:
```html
<!-- Replace shopping-bag icon -->
<i class="fas fa-shopping-bag"></i>
```

### Change Brand Name
Search "Sha Mart" and replace with your brand.

---

## 🐛 DEBUG MODE

### Enable Verbose Logging
In `.env`:
```
DEBUG=*
```

### Check Server Status
```
GET http://localhost:5000/health
```

### View Errors
1. Open browser console: F12
2. Check Network tab
3. Check Terminal output

### MongoDB Debug
```bash
# Connect and check
mongosh
use shamart
db.version()
```

---

## 📦 DEPLOYMENT CHECKLIST

### Before Deploying
- [ ] Update NODE_ENV=production
- [ ] Change JWT_SECRET to strong value
- [ ] Setup MongoDB Atlas account
- [ ] Update MONGODB_URI to production
- [ ] Set CORS_ORIGIN to production domain
- [ ] Test all features
- [ ] Run security checks
- [ ] Backup database

### Heroku Deployment
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create app-name

# Add MongoDB
heroku addons:create heroku-mongodb:sandbox

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Environment Variables on Heroku
```bash
heroku config:set JWT_SECRET=your_secret
heroku config:set CORS_ORIGIN=https://your-domain.com
```

---

## 🚨 ERROR MESSAGES & SOLUTIONS

| Error | Cause | Solution |
|-------|-------|----------|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB not running | Run `mongod` |
| `EADDRINUSE: port 5000` | Port in use | Change PORT in .env |
| `CORS policy` | Domain mismatch | Update CORS_ORIGIN |
| `JsonWebTokenError` | Invalid token | Regenerate or login again |
| `ValidationError` | Invalid data | Check input values |
| `E11000` | Duplicate email | Use different email |

---

## 💡 PERFORMANCE TIPS

### Optimize Database
```javascript
// Add indexes
db.users.createIndex({ email: 1 })
db.products.createIndex({ category: 1, price: 1 })
```

### Optimize Code
- Use pagination: `?page=1&limit=10`
- Use caching: localStorage for user data
- Minify CSS/JS in production
- Lazy load images

### Monitor Performance
- Check Network tab (F12)
- Monitor server logs
- Use MongoDB Compass to view queries
- Test API response times

---

## 📚 LEARNING RESOURCES

### JavaScript
- MDN Web Docs: https://developer.mozilla.org/
- W3Schools: https://www.w3schools.com/

### Node.js & Express
- Official Docs: https://nodejs.org/
- Express Guide: https://expressjs.com/

### MongoDB
- Official Docs: https://www.mongodb.com/docs/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas

### Bootstrap & Font Awesome
- Bootstrap: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/

---

## 🎓 PROJECT STRUCTURE EXPLANATION

### `/config`
Database connection and configuration

### `/models`
Mongoose schemas defining data structure

### `/controllers`
Business logic for handling requests

### `/routes`
API endpoints definitions

### `/middleware`
Express middleware (auth, errors, etc.)

### `/public`
Frontend files (HTML, CSS, JS)

### `server.js`
Main Express application setup

---

## 📞 SUPPORT RESOURCES

1. **Check README.md** - Full documentation
2. **Check SETUP.md** - Detailed setup guide
3. **Browser Console** - (F12) for JavaScript errors
4. **Server Terminal** - For backend errors
5. **MongoDB Compass** - To view database
6. **Postman** - To test API endpoints

---

## 🎉 YOU'RE ALL SET!

Everything you need to run Sha Mart is here. Start with SETUP.md for detailed instructions.

**Happy coding!** 🚀

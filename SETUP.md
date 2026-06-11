# 🚀 SHA MART SETUP INSTRUCTIONS

Complete step-by-step guide to get Sha Mart running on your system.

---

## ✅ REQUIREMENTS

### Minimum Requirements
- Node.js v14+ (https://nodejs.org/)
- MongoDB v4.0+ (local or MongoDB Atlas cloud)
- Git (optional, for cloning)
- Text Editor or IDE (VS Code recommended)

### Recommended System
- Windows 10/11, macOS 10.15+, or Linux
- 8GB RAM
- 500MB free disk space
- Modern browser (Chrome, Firefox, Safari, Edge)

---

## 🔧 STEP 1: DOWNLOAD/CLONE PROJECT

### Option A: Download ZIP
1. Download the project ZIP file
2. Extract to a folder (e.g., `C:\projects\shamart_pro`)
3. Open terminal/command prompt in that folder

### Option B: Clone from Git
```bash
git clone https://github.com/your-repo/shamart_pro.git
cd shamart_pro
```

---

## 📦 STEP 2: INSTALL NODE.JS DEPENDENCIES

### Windows
```bash
npm install
```

### Mac/Linux
```bash
npm install
```

**Expected Output:**
```
added XXX packages in X.XXs
```

---

## 🗄️ STEP 3: SETUP MONGODB

### Option A: Local MongoDB Installation

#### Windows
1. Download from https://www.mongodb.com/try/download/community
2. Run installer and follow prompts
3. Default installation path: `C:\Program Files\MongoDB`
4. MongoDB should start automatically
5. Verify: Open terminal and type `mongod` (should not error)

#### Mac
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu)
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### Option B: MongoDB Atlas Cloud

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.abc123.mongodb.net/shamart?retryWrites=true&w=majority
   ```

---

## ⚙️ STEP 4: CONFIGURE ENVIRONMENT VARIABLES

### 1. Copy the example file
```bash
cp .env.example .env
```

### 2. Edit `.env` file with your settings

**Windows (Notepad):**
```
Right-click .env → Open with → Notepad
```

**Mac/Linux (Terminal):**
```bash
nano .env
# or
vim .env
# or use IDE to open
```

### 3. Configure values

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/shamart

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d

# CORS Configuration
CORS_ORIGIN=http://localhost:5000,http://localhost:3000

# Email Configuration (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Stripe Configuration (optional)
STRIPE_PUBLIC_KEY=your_public_key
STRIPE_SECRET_KEY=your_secret_key
```

### 4. Important Notes
- ⚠️ **Never commit `.env` to version control**
- ✅ `.env.example` shows required variables
- 🔐 Change `JWT_SECRET` before production
- 📝 Generate strong secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

---

## 🚀 STEP 5: START THE SERVER

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Expected Output
```
╔════════════════════════════════════════════╗
║      🛍️  SHA MART SERVER RUNNING          ║
╚════════════════════════════════════════════╝

✅ MongoDB connected: mongodb://localhost:27017/shamart
✅ Express server listening on port 5000
✅ API available at: http://localhost:5000/api

Server Status: READY
Environment: development
```

---

## 🌐 STEP 6: ACCESS THE APPLICATION

### Open in Browser
```
http://localhost:5000
```

### Expected Homepage
- Navigation bar with logo, search, cart, user menu
- Hero section with call-to-action
- Product grid
- Category showcase
- Footer

---

## 👤 STEP 7: CREATE TEST ACCOUNT

### Register New Account
1. Click "Login" in navbar
2. Click "Sign up here"
3. Fill in the form:
   - Name: Your Name
   - Email: your@email.com
   - Phone: +92 300 1234567
   - Password: Choose strong password
4. Click "Create Account"
5. Automatically logged in and redirected

### Test Login
1. Logout using user dropdown
2. Go to login page
3. Enter credentials
4. Click "Login"

---

## 📝 STEP 8: VERIFY FEATURES

### Test Product Browsing
- [ ] Home page loads
- [ ] Products display in grid
- [ ] Images load correctly
- [ ] Product prices show
- [ ] Ratings and reviews visible

### Test Search & Filter
- [ ] Type in search box
- [ ] Results update
- [ ] Category filter works
- [ ] Price range slider works
- [ ] Sort dropdown works
- [ ] Clear filters button works

### Test Cart
- [ ] Click "Add to Cart"
- [ ] Notification shows
- [ ] Cart count updates
- [ ] Item added to cart

### Test Authentication
- [ ] Register new account
- [ ] Login with credentials
- [ ] Logout works
- [ ] Protected pages require login

---

## 🔍 STEP 9: TROUBLESHOOTING

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
1. Verify MongoDB is running
   - Windows: `mongod` in terminal
   - Mac: `brew services list` (should show running)
   - Linux: `systemctl status mongod`
2. Check MONGODB_URI in .env
3. Try `mongodb://localhost:27017/shamart`

### Port 5000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
1. Change PORT in .env to 5001 or another number
2. Or kill the process using port 5000:
   - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
   - Mac/Linux: `lsof -i :5000` then `kill -9 <PID>`

### Products Not Loading
**Check:**
1. Browser console (F12 → Console tab) for errors
2. Server logs for API errors
3. MongoDB connection
4. Database has products (may need to seed data)

### Cannot Login
**Check:**
1. Account was created (try registering again)
2. Email and password are correct
3. .env JWT_SECRET is set
4. Browser console for errors

### CSS/Images Not Loading
**Solution:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check public/ folder exists
4. Check file paths are correct

---

## 📊 STEP 10: VERIFY PROJECT STRUCTURE

```bash
# List all files (Windows)
dir /s

# List all files (Mac/Linux)
ls -la
```

**Expected Structure:**
```
shamart_pro/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   └── cartController.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   ├── Review.js
│   └── Cart.js
├── routes/
│   ├── auth.js
│   ├── products.js
│   └── cart.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── public/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── server.js
├── package.json
├── .env
├── .env.example
├── README.md
└── SETUP.md
```

---

## 🎯 DEVELOPMENT TIPS

### Use Development Mode
```bash
npm run dev
```
Automatically restarts server when you change files.

### Monitor Server Logs
- Check console for API errors
- See all HTTP requests
- Debug issues easily

### Browser Developer Tools
```
F12 or Right-click → Inspect
```
- Console tab: JavaScript errors
- Network tab: API requests
- Storage tab: localStorage/cookies

### Test API Manually
Use Postman or curl:
```bash
curl http://localhost:5000/api/products
```

---

## 📈 NEXT STEPS

Once everything is working:

1. **Create Seed Data:** Add sample products to database
2. **Customize Design:** Modify colors in style.css
3. **Add More Features:** Build cart, checkout pages
4. **Setup Admin Panel:** Create admin dashboard
5. **Add Payment:** Integrate Stripe or local payment method
6. **Deploy:** Host on Heroku, AWS, or DigitalOcean

---

## 🆘 NEED HELP?

### Check These Resources
1. **README.md** - Project overview and features
2. **API Endpoints** - See all available endpoints
3. **Browser Console** - JavaScript errors (F12)
4. **Server Logs** - Terminal output
5. **MongoDB Compass** - View database visually

### Common Issues
- MongoDB not running
- Port already in use
- .env not configured
- Dependencies not installed
- CORS errors

---

## ✨ CONGRATULATIONS! 🎉

Your Sha Mart e-commerce platform is now running!

**Next:** Explore the application and start customizing it for your needs.

---

**Happy Coding! 💻**

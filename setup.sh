#!/bin/bash

# SHA MART E-COMMERCE - SETUP SCRIPT
# Automated setup for professional e-commerce platform

echo "╔════════════════════════════════════════════════╗"
echo "║   🛍️  SHA MART E-COMMERCE V2.0 SETUP         ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo "✅ npm detected: $(npm --version)"
echo ""

# Check if MongoDB is installed or available
echo "📦 Checking MongoDB..."
if command -v mongod &> /dev/null
then
    echo "✅ MongoDB detected: $(mongod --version | head -1)"
else
    echo "⚠️  MongoDB not found locally"
    echo "💡 Using MongoDB Atlas? Update MONGODB_URI in .env"
    echo "💡 Or install MongoDB from https://www.mongodb.com/try/download/community"
fi
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created"
    echo "⚠️  Please edit .env with your configuration"
else
    echo "✅ .env file already exists"
fi
echo ""

# Display next steps
echo "╔════════════════════════════════════════════════╗"
echo "║         SETUP COMPLETE! 🎉                    ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "📝 Next Steps:"
echo ""
echo "1️⃣  Edit .env file with your configuration:"
echo "   - MONGODB_URI: Your MongoDB connection string"
echo "   - JWT_SECRET: Your secret key"
echo "   - PORT: Server port (default: 5000)"
echo ""
echo "2️⃣  Start MongoDB (if using local):"
echo "   - Windows: mongod"
echo "   - Mac/Linux: mongod"
echo ""
echo "3️⃣  Start the server:"
echo "   - Production: npm start"
echo "   - Development: npm run dev"
echo ""
echo "4️⃣  Open in browser:"
echo "   - http://localhost:5000"
echo ""
echo "📚 Full documentation available in README.md"
echo ""

#!/usr/bin/env node

/**
 * SHA MART E-COMMERCE PLATFORM V2.0
 * PROJECT COMPLETION VERIFICATION SCRIPT
 * 
 * This script verifies that all required files are in place
 * and the project structure is correct.
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

// Required files structure
const requiredFiles = {
  'Backend Configuration': [
    'server.js',
    'package.json',
    '.env.example',
    'config/database.js'
  ],
  'Database Models': [
    'models/User.js',
    'models/Product.js',
    'models/Order.js',
    'models/Review.js',
    'models/Cart.js'
  ],
  'Controllers': [
    'controllers/authController.js',
    'controllers/productController.js',
    'controllers/cartController.js'
  ],
  'Routes': [
    'routes/auth.js',
    'routes/products.js',
    'routes/cart.js'
  ],
  'Middleware': [
    'middleware/auth.js',
    'middleware/errorHandler.js'
  ],
  'Frontend - HTML': [
    'public/index.html',
    'public/login.html',
    'public/register.html'
  ],
  'Frontend - CSS': [
    'public/css/style.css'
  ],
  'Frontend - JavaScript': [
    'public/js/main.js'
  ],
  'Documentation': [
    'README.md',
    'SETUP.md',
    'QUICK_REFERENCE.md'
  ]
};

// ASCII Art Banner
function printBanner() {
  console.log(`
${colors.cyan}
╔════════════════════════════════════════════════════════╗
║                                                        ║
║    🛍️  SHA MART E-COMMERCE PLATFORM V2.0             ║
║    PROJECT VERIFICATION SCRIPT                        ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
${colors.reset}
  `);
}

// Check if file exists
function fileExists(filePath) {
  try {
    return fs.existsSync(filePath);
  } catch (err) {
    return false;
  }
}

// Verify project structure
function verifyProject() {
  let totalFiles = 0;
  let foundFiles = 0;
  let allCategoriesComplete = true;

  console.log(`${colors.blue}📋 Verifying Project Structure...${colors.reset}\n`);

  for (const [category, files] of Object.entries(requiredFiles)) {
    let categoryComplete = true;
    
    console.log(`${colors.cyan}${category}${colors.reset}`);
    
    for (const file of files) {
      totalFiles++;
      const fullPath = file;
      
      if (fileExists(fullPath)) {
        foundFiles++;
        console.log(`  ${colors.green}✅${colors.reset} ${file}`);
      } else {
        categoryComplete = false;
        allCategoriesComplete = false;
        console.log(`  ${colors.red}❌${colors.reset} ${file} (MISSING)`);
      }
    }
    
    if (categoryComplete) {
      console.log(`  ${colors.green}[COMPLETE]${colors.reset}\n`);
    } else {
      console.log(`  ${colors.red}[INCOMPLETE]${colors.reset}\n`);
    }
  }

  return {
    totalFiles,
    foundFiles,
    allComplete: allCategoriesComplete && foundFiles === totalFiles
  };
}

// Print results
function printResults(results) {
  console.log(`${colors.blue}📊 VERIFICATION RESULTS${colors.reset}`);
  console.log(`${'='.repeat(55)}\n`);
  
  console.log(`Total Files Required:  ${colors.cyan}${results.totalFiles}${colors.reset}`);
  console.log(`Files Found:           ${colors.green}${results.foundFiles}${colors.reset}`);
  console.log(`Files Missing:         ${colors.red}${results.totalFiles - results.foundFiles}${colors.reset}`);
  console.log(`Completion Rate:       ${colors.yellow}${Math.round((results.foundFiles / results.totalFiles) * 100)}%${colors.reset}\n`);

  if (results.allComplete) {
    console.log(`${colors.green}✅ PROJECT VERIFICATION PASSED!${colors.reset}`);
    console.log(`${colors.green}All required files are in place.${colors.reset}\n`);
  } else {
    console.log(`${colors.red}⚠️  PROJECT VERIFICATION INCOMPLETE${colors.reset}`);
    console.log(`${colors.red}Some files are missing. See above for details.${colors.reset}\n`);
  }
}

// Print next steps
function printNextSteps() {
  console.log(`${colors.cyan}📝 NEXT STEPS:${colors.reset}`);
  console.log(`${'='.repeat(55)}\n`);

  const steps = [
    '1. Read SETUP.md for detailed setup instructions',
    '2. Run: npm install (to install dependencies)',
    '3. Configure: Edit .env file with your settings',
    '4. Database: Setup MongoDB (local or Atlas)',
    '5. Start: npm start (to run the server)',
    '6. Browse: http://localhost:5000',
    '7. Register: Create a test account',
    '8. Explore: Test all features'
  ];

  steps.forEach(step => {
    console.log(`  ${colors.cyan}→${colors.reset} ${step}`);
  });

  console.log();
}

// Print project info
function printProjectInfo() {
  console.log(`${colors.cyan}ℹ️  PROJECT INFORMATION:${colors.reset}`);
  console.log(`${'='.repeat(55)}\n`);

  const info = [
    ['Frontend', 'HTML5, CSS3, Bootstrap 5, Font Awesome'],
    ['Backend', 'Node.js, Express.js, RESTful API'],
    ['Database', 'MongoDB + Mongoose ODM'],
    ['Authentication', 'JWT + BCryptJS'],
    ['Design', 'Dark theme with animations'],
    ['Features', 'Search, Filters, Cart, Wishlist, Reviews']
  ];

  info.forEach(([key, value]) => {
    console.log(`  ${colors.cyan}${key}:${colors.reset} ${value}`);
  });

  console.log();
}

// Print file structure tree
function printFileTree() {
  console.log(`${colors.cyan}🌳 PROJECT STRUCTURE:${colors.reset}\n`);

  const tree = `
  shamart_pro/
  ├── 📁 config/
  │   └── database.js          (MongoDB connection)
  ├── 📁 controllers/
  │   ├── authController.js    (Auth logic)
  │   ├── productController.js (Product logic)
  │   └── cartController.js    (Cart logic)
  ├── 📁 models/
  │   ├── User.js              (User schema)
  │   ├── Product.js           (Product schema)
  │   ├── Order.js             (Order schema)
  │   ├── Review.js            (Review schema)
  │   └── Cart.js              (Cart schema)
  ├── 📁 routes/
  │   ├── auth.js              (Auth endpoints)
  │   ├── products.js          (Product endpoints)
  │   └── cart.js              (Cart endpoints)
  ├── 📁 middleware/
  │   ├── auth.js              (JWT verification)
  │   └── errorHandler.js      (Error handling)
  ├── 📁 public/
  │   ├── index.html           (Homepage)
  │   ├── login.html           (Login page)
  │   ├── register.html        (Register page)
  │   ├── 📁 css/
  │   │   └── style.css        (Dark theme styling)
  │   └── 📁 js/
  │       └── main.js          (Frontend logic)
  ├── server.js                (Express server)
  ├── package.json             (Dependencies)
  ├── .env.example             (Config template)
  ├── README.md                (Full documentation)
  ├── SETUP.md                 (Setup guide)
  ├── QUICK_REFERENCE.md       (Quick reference)
  └── verify.js                (This file)
  `;

  console.log(tree);
}

// Main execution
function main() {
  printBanner();
  
  const results = verifyProject();
  
  console.log();
  printResults(results);
  
  printFileTree();
  printProjectInfo();
  printNextSteps();

  console.log(`${colors.cyan}🎉 SHA MART Project is ready!${colors.reset}`);
  console.log(`${colors.cyan}Start building your e-commerce platform.${colors.reset}\n`);
}

// Run verification
main();

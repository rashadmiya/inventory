require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDatabase();

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});


// // server.js or index.js
// const dotenv = require('dotenv');
// const path = require('path');

// // Load environment variables based on NODE_ENV
// const envFile = process.env.NODE_ENV === 'production' 
//     ? '.env.production' 
//     : '.env.development';

// dotenv.config({ 
//     path: path.join(__dirname, envFile) 
// });

// // OR with fallback to .env if specific file doesn't exist
// // dotenv.config({ 
// //     path: path.join(__dirname, `.env.${process.env.NODE_ENV || 'development'}`) 
// // });

// console.log(`Loaded environment: ${process.env.NODE_ENV || 'development'}`);
// console.log(`Using MongoDB URI: ${process.env.MONGODB_URI ? '✅ Set' : '❌ Not set'}`);

// const app = require("./app");
// const connectDatabase = require("./config/database");

// const PORT = process.env.PORT || 5000;

// // Connect to MongoDB
// connectDatabase();

// app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
// });
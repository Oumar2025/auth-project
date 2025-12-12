const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
    try {
        // Connect using the URI from .env file
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('✅ MongoDB connected successfully');
        console.log(`📊 Database: ${mongoose.connection.name}`);
        console.log(`🔗 Host: ${mongoose.connection.host}`);

    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);

        // More specific error messages
        if (error.message.includes('Authentication failed')) {
            console.log('🔑 Authentication failed. Check your username/password in .env file');
        } else if (error.message.includes('ECONNREFUSED')) {
            console.log('🌐 Network error. Check your internet connection');
        } else if (error.message.includes('getaddrinfo')) {
            console.log('🔍 DNS error. Check your cluster URL');
        }

        console.log('💡 Tips:');
        console.log('1. Make sure your password in .env is correct');
        console.log('2. Check if your IP is whitelisted in MongoDB Atlas');
        console.log('3. Verify your cluster URL is correct');

        process.exit(1);
    }
};

module.exports = connectDB;
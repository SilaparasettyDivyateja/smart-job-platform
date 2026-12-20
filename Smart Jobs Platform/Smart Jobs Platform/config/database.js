const mongoose = require('mongoose');
const { pool } = require('./postgres');

// MongoDB Connection
const connectMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000
        });
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error);
        process.exit(1);
    }
};

// PostgreSQL Connection Test
const connectPostgreSQL = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log('✅ PostgreSQL Connected');
    } catch (error) {
        console.error('❌ PostgreSQL Connection Error:', error);
        process.exit(1);
    }
};

// Initialize all databases
const connectDatabases = async () => {
    await connectMongoDB();
    await connectPostgreSQL();
};

// Graceful shutdown
const closeDatabases = async () => {
    try {
        await mongoose.connection.close();
        await pool.end();
        console.log('🔌 Database connections closed');
    } catch (error) {
        console.error('Error closing databases:', error);
    }
};

module.exports = {
    connectDatabases,
    closeDatabases
};

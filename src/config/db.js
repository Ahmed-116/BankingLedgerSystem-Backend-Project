const mongoose = require('mongoose');
const dns = require('dns');

function connectDB() {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.error('Error connecting to MongoDB:', err);
            process.exit(1); // Exit the process with an error code
        });
}

module.exports = connectDB;
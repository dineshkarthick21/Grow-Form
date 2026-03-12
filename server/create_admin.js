const mongoose = require('mongoose');
const Admin_detail = require('./models/admin_details');
const crypto = require('crypto');

// Connect to MongoDB
const URI = "mongodb://localhost:27017/growfarm";
mongoose.connect(URI);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error connecting to database'));

db.once('open', async function() {
    console.log("Database connected successfully");
    
    try {
        // Check if admin already exists
        const existingAdmin = await Admin_detail.findOne({ Username: 'admin' });
        
        if (existingAdmin) {
            console.log('Admin user already exists!');
            console.log('Username:', existingAdmin.Username);
        } else {
            // Create admin user
            // Password "12345678" hashed with SHA256
            const hashedPassword = crypto.createHash('sha256').update('12345678').digest('hex');
            
            const newAdmin = new Admin_detail({
                Username: 'admin',
                Password: hashedPassword
            });
            
            await newAdmin.save();
            console.log('✅ Admin user created successfully!');
            console.log('Username: admin');
            console.log('Password: 12345678');
            console.log('Hashed Password:', hashedPassword);
        }
    } catch (error) {
        console.error('Error creating admin:', error);
    } finally {
        mongoose.connection.close();
        console.log('Database connection closed');
    }
});

const mongoose = require('mongoose');
const farmer_info = require('./models/farmer_info');
const crypto = require('crypto');

// Connect to MongoDB
const URI = "mongodb://localhost:27017/growfarm";
mongoose.connect(URI);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error connecting to database'));

db.once('open', async function() {
    console.log("Database connected successfully");
    
    try {
        // Check if demo farmer already exists
        const existingFarmer = await farmer_info.findOne({ Mobilenum: 9876543210 });
        
        if (existingFarmer) {
            console.log('Demo farmer already exists!');
            console.log('Farmer ID:', existingFarmer.Farmerid);
            console.log('Mobile Number: 9876543210');
            console.log('Password: demo@123');
        } else {
            // Create demo farmer
            // Password "demo@123" hashed with SHA256
            const hashedPassword = crypto.createHash('sha256').update('demo@123').digest('hex');
            
            const demoFarmer = new farmer_info({
                Farmerid: '100000000001',
                Name: 'Demo Farmer',
                Gender: 'Male',
                Category: 'GENERAL',
                Qualification: 'Graduate',
                Dateofbirth: new Date('1990-01-01'),
                Physical_handicap: 'No',
                Adharnum: 123456789012,
                Rationcardcategory: 'APL',
                Rationcardnum: 1234567890,
                State: 'Gujarat',
                District: 'Ahmedabad',
                Taluka: 'City East',
                Village: 'Demo Village',
                Pincode: 380001,
                Address: 'Demo Address, Ahmedabad',
                Mobilenum: 9876543210,
                Email: 'demo@farmer.com',
                Bankname: 'State Bank of India',
                IFSC: 'SBIN0001234',
                Accountnum: 12345678901234,
                Farmertype: 'Small',
                Password: hashedPassword,
                Contract_Farming: 'No',
                Fake: false
            });
            
            await demoFarmer.save();
            console.log('✅ Demo farmer created successfully!');
            console.log('==========================================');
            console.log('📋 LOGIN CREDENTIALS:');
            console.log('==========================================');
            console.log('Farmer ID: 100000000001');
            console.log('Password: demo@123');
            console.log('==========================================');
            console.log('📱 ADDITIONAL INFO:');
            console.log('Mobile Number: 9876543210');
            console.log('Email: demo@farmer.com');
            console.log('Name: Demo Farmer');
            console.log('District: Ahmedabad');
            console.log('==========================================');
        }
    } catch (error) {
        console.error('Error creating demo farmer:', error);
    } finally {
        mongoose.connection.close();
        console.log('Database connection closed');
    }
});

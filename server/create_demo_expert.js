const mongoose = require('mongoose');
const expert = require('./models/experts_registration');

// Connect to MongoDB
const URI = "mongodb://localhost:27017/growfarm";
mongoose.connect(URI);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error connecting to database'));

db.once('open', async function() {
    console.log("Database connected successfully");
    
    try {
        // Check if demo expert already exists
        const existingExpert = await expert.findOne({ Email: 'expert@growfarm.com' });
        
        if (existingExpert) {
            console.log('\n===================================');
            console.log('Demo Expert Already Exists!');
            console.log('===================================');
            console.log('Name:', existingExpert.Name);
            console.log('Email:', existingExpert.Email);
            console.log('Mobile:', existingExpert.Mobile_no);
            console.log('Password: expert@123');
            console.log('===================================\n');
        } else {
            // Create demo expert
            const demoExpert = await expert.create({
                Name: 'Dr. Rajesh Kumar',
                Email: 'expert@growfarm.com',
                Mobile_no: 9876543210,
                Password: 'expert@123'
            });
            
            console.log('\n===================================');
            console.log('Demo Expert Created Successfully!');
            console.log('===================================');
            console.log('Name:', demoExpert.Name);
            console.log('Email:', demoExpert.Email);
            console.log('Mobile:', demoExpert.Mobile_no);
            console.log('Password: expert@123');
            console.log('===================================\n');
        }
        
        // Close the database connection
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
        
    } catch (error) {
        console.error('Error creating demo expert:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
});

const mongoose = require('mongoose');
const trader_details = require('./models/trader_details');
const GST_details = require('./models/GST_details');

// Connect to MongoDB
const URI = "mongodb://localhost:27017/growfarm";
mongoose.connect(URI);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error connecting to database'));

db.once('open', async function() {
    console.log("Database connected successfully");
    
    try {
        const demoGSTNo = '24ABCDE1234F1Z5';
        
        // Check if demo trader already exists
        const existingTrader = await trader_details.findOne({ GST_No: demoGSTNo });
        
        if (existingTrader) {
            const gstDetails = await GST_details.findOne({ GST_No: demoGSTNo });
            console.log('\n===================================');
            console.log('Demo Trader Already Exists!');
            console.log('===================================');
            console.log('GST Number:', demoGSTNo);
            console.log('Password: trader@123');
            console.log('Trade Name:', gstDetails?.Trade_Name);
            console.log('Name:', gstDetails?.Name);
            console.log('Mobile:', gstDetails?.Mobile);
            console.log('Email:', gstDetails?.Email);
            console.log('District:', gstDetails?.District);
            console.log('===================================\n');
        } else {
            // Create trader login credentials
            const demoTrader = await trader_details.create({
                GST_No: demoGSTNo,
                Password: 'trader@123'
            });
            
            // Create GST details for the trader
            const demoGSTDetails = await GST_details.create({
                GST_No: demoGSTNo,
                Trade_Name: 'Demo Agro Traders',
                Name: 'Ramesh Shah',
                Mobile: 9876543211,
                Email: 'trader@growfarm.com',
                District: 'Ahmedabad',
                Taluka: 'City East',
                Administrative_Office: 'Ahmedabad Municipal Corporation'
            });
            
            console.log('\n===================================');
            console.log('Demo Trader Created Successfully!');
            console.log('===================================');
            console.log('GST Number:', demoGSTNo);
            console.log('Password: trader@123');
            console.log('Trade Name:', demoGSTDetails.Trade_Name);
            console.log('Name:', demoGSTDetails.Name);
            console.log('Mobile:', demoGSTDetails.Mobile);
            console.log('Email:', demoGSTDetails.Email);
            console.log('District:', demoGSTDetails.District);
            console.log('Taluka:', demoGSTDetails.Taluka);
            console.log('===================================\n');
        }
        
        // Close the database connection
        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
        
    } catch (error) {
        console.error('Error creating demo trader:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
});

const trader_details = require('../models/trader_details');
const GST_details = require('../models/GST_details')
const bill = require('../models/bill');

module.exports.trader_registration = async function (req, res) {
    try {
        const present = await trader_details.findOne({ GST_No: req.body.GST_No });
        
        if (present) {
            return res.json({
                error: "Trader already registered",
                status: "error"
            })
        }
        
        await trader_details.create(req.body);
        return res.json({
            status: "ok"
        })

    }
    catch (err) {
        console.log(err);
        return res.json({
            error: "Something went wrong",
            status: "error"
        })
    }
}

module.exports.get_trader_details = async function (req, res) {
    try {
        const email = await GST_details.findOne({ GST_No: req.params.GST_No });
        
        if (!email) {
            return res.json({
                error: "Trader not found",
                status: "error"
            })
        }
        
        return res.json(email);
    }
    catch (err) {
        console.log(err);
        return res.json({
            error: "Something went wrong",
            status: "error"
        })
    }
}

module.exports.trader_login = async function (req, res) {
    try {
        if (!req.body.GST_No || !req.body.Password) {
            return res.json({
                error: "Some problem in required Fields!!!",
                status: "error"
            });
        }
        
        const trader = await trader_details.findOne({ GST_No: req.body.GST_No });
        
        if (!trader) {
            return res.json({
                status: "error",
                error: "User is not found!!!"
            });
        }
        
        if (req.body.Password === trader.Password) {
            const gstDetails = await GST_details.findOne({ GST_No: req.body.GST_No });
            var userobg = trader.toObject();
            delete userobg.Password;
            
            return res.status(200).json({
                status: "ok",
                trader: userobg,
                details: gstDetails
            });
        } else {
            return res.json({
                error: "Password is incorrect!!!",
                status: "error"
            });
        }
    }
    catch (err) {
        console.log(err);
        return res.json({
            status: "error",
            error: "Something went wrong"
        })
    }
}

module.exports.create_bill = async function (req, res) {
    try {
        console.log(req.body);
        const newdata = await bill.create(req.body);
        return res.json({
            status: "ok",
            data: newdata
        })
    }
    catch (err) {
        console.log(err);
        return res.json({
            status: "error",
            error: "Something went wrong"
        })
    }

}

module.exports.listofbill_trader = async function (req, res) {    
    try {
        const data = await bill.find({ GST_No: req.params.GST_No, Bill_type : req.params.Bill_type });
        return res.json({
            status: "ok",
            data: data
        });
    }
    catch (err) {
        console.log(err);
        return res.json({
            status: "error",
            error: "Something went wrong"
        })
    }
}
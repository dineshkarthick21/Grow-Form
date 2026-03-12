const expert = require('../models/experts_registration');
const expert_message = require('../models/expert_message')

module.exports.registration = async function (req, res) {
    try {
        const expert_present = await expert.findOne({ Email: req.body.Email });
        
        if (expert_present) {
            return res.json({
                status: "error",
                error: "Expert already present"
            });
        }
        
        const newdata = await expert.create(req.body);
        return res.json({
            status: "ok",
            result: "Congratulation",
            data: newdata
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

module.exports.expertlogin = async function (req, res) {
    try {
        const expert_data = await expert.findOne({ Email: req.body.Email });
        
        if (!expert_data) {
            return res.json({
                error: "Expert not found",
                status: "error"
            });
        }
        
        if (expert_data.Password === req.body.Password) {
            return res.json({
                status: "ok",
                data: expert_data
            });
        } else {
            return res.json({
                error: "Please enter valid password",
                status: "error"
            });
        }

    }
    catch (err) {
        console.log(err);
        return res.json({
            error: "Something went wrong",
            status: "error"
        })
    }
}

module.exports.list_of_experts = async function (req, res) {
    try {
        const list = await expert.find({}, "Email Name");
        return res.json({
            status: "ok",
            data: list
        });
    }
    catch (err) {
        console.log(err);
        return res.json({
            error: "Something went wrong",
            status: "error"
        })
    }
}

module.exports.list_of_farmers = async function (req, res) {
    try {
        const data = await expert_message.distinct("Farmerid", { expert_email: req.params.Email });
        return res.json({
            status: "ok",
            data: data
        });
    }
    catch (err) {
        console.log(err);
        return res.json({
            error: "Something went wrong",
            status: "error"
        })
    }
}
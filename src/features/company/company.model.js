const mongoose = require("mongoose");
const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    profilePic: {
        type: String,
        // required: true
    },
    status: {
        type: String,
        required: true
    },
    issueSubmissionLink: {
        type: String,

    },
    domain: {
        type: String,
    }

}, {
    timestamps: true
})

module.exports = mongoose.model("Company", companySchema);
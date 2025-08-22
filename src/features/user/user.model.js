const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        // required: true,
    },
    role: {
        type: String,
        required: true,
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: function () {
            return this.role !== "admin"; // skip for platform Admins
        },
    },
});
userSchema.pre('save', function (next) {
    const isAdmin = this.role.toString() === "admin";

    if (!isAdmin && !this.company) {
        return next(new Error('Non-admin users must belong to a company.'));
    }

    next();
});
module.exports = mongoose.model('User', userSchema);

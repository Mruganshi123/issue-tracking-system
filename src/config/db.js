const mongoose = require("mongoose");
module.exports = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/issue-tracking-system");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("Error connecting to MongoDB", error);
    }
};
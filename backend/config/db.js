const mongoose = require("mongoose");
console.log(process.env.MONGOOSE_URI);
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("MongoDB Connected");
    }
    catch (error) {
        console.log("Mongoose connection error", error);
        process.exit(1);
    }
};

module.exports = connectDB;
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
            console.log('Connected to DB successfuly')
    } catch (error) {
        console.error('Error while connecting to DB', error);
    }
}

module.exports = connectDB;
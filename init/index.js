
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to db");
        return initDB();
    })
    .then(() => {
        console.log("database initialized");
        return mongoose.connection.close();
    })
    .catch(async (err) => {
        console.log(err);
        await mongoose.connection.close();
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};
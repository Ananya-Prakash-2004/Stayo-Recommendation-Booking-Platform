const mongoose=require("mongoose");
const initdata=require("./data.js");
const Listing = require("../models/listing.js");



const MONGO_URL = "mongodb://127.0.0.1:27017/AirBnb"
main().then(() => {
    console.log("connected to DB")
})
    .catch((err) => {
        console.log(err);
    });

async function main () {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    const listings = initdata.data.map((item) => ({
        ...item,
        image: item.image.url,
    }));
    await Listing.insertMany(listings);
    console.log("data was initialised");
};

initDB();

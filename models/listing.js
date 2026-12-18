const mongoose = require("mongoose");

const  listningSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=80"
    }
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("Listing",listningSchema);
module.exports = Listing;

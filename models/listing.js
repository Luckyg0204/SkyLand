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
        default: "https://images.unsplash.com/photo-1776755497429-842cdc93c355?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("Listing",listningSchema);
module.exports = Listing;

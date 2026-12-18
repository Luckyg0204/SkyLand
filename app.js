const express = require("express");
const app = express();
const mongoose = require('mongoose');
const Listing = require("./models/listing");
const path = require("path");
const methordOverride = require("method-override");
const ejsMate = require("ejs-mate");

main()
.then(()=>{
    console.log("data connected succesfully");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/skyLand');
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));
app.use(methordOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")))

//Delete methord

app.delete("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

//Create new


app.post("/listings", async (req, res) => {
    let newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});
app.put("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, req.body.listing);
    res.redirect("/listings");
})
//edit rouute
app.get("/listing/:id/edit",async (req,res)=>{
     let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
})

//new Route
app.get("/listing/new",(req,res)=>{
    res.render("listings/new.ejs");
})

app.get("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
})

app.get("/listings",async (req,res)=>{
    const allListing = await Listing.find({});
    res.render("listings/index.ejs",{allListing});
    

})
// app.get("/testListing",async (req,res)=>{
//     let samplelisting = new Listing({
//         title:"My new Villa",
//         description:"By the beach",
//         price:4500,
//         location:"Calangute, Goa",
//         country:"India",
//     });
//     await samplelisting.save().then((res)=>{
//         console.log(res);
//     });
//     res.send("Successfully");

// })
app.get("/",(req,res)=>{
    res.send("this is a root");
})
app.listen(8080,()=>{
    console.log("Server is listning in 8080 port");
})

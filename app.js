const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing");
const path=require("path");
const methodOverride=require("method-override");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
  console.log("connected to db");
}).catch((err)=>{
  console.log(err);
})
async function main(){
  await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.get("/",(req,res)=>{
  res.send("Hi i am nukul shandilya");
})

//Index route

app.get("/listings",async (req,res)=>{
  const allListings=await Listing.find({})
  res.render("listings/index",{allListings});
});
//New route
//for displaying form
app.get("/listings/new",(req,res)=>{
  res.render("listings/new");
});

//for creating listing
app.post("/listings",async (req,res)=>{
  const newListing=new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

//show route

app.get("/listings/:id",async (req,res)=>{
  let id=req.params.id;
  const listing=await Listing.findById(id);
  res.render("listings/show",{listing}); 
});

//edit route
app.get("/listings/:id/edit",async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  res.render("listings/edit",{listing});
})

//update route
app.put("/listings/:id", async (req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndUpdate(id,{...req.body.listing});
  res.redirect(`/listings/${id}`);
});

app.delete("/listings/:id", async (req,res)=>{
  let {id}=req.params;
  let deletedListing=await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
});
app.listen(8080,()=>{
  console.log("server is listening to port 8080");
});
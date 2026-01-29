const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./reviews.js");

const listingSchema=new Schema({
    title:{
        type:String,
        require:true
    },
    description:String,
    image:{
        
        filename:{
            type:String,
            default:"listingimage",
        },
        url:{
        type:String,
        default:"https://images.unsplash.com/photo-1766995596065-590702fcce47?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        set:v=>v===""?undefined:v
    },
    },
    
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    filters:{
        type:String,
        enum:["trending","rooms","ironiccity","mountains","castles","pool","campside","farms","arctic","boat","beachside","tentside","golfside"]
    }
})

listingSchema.post("findOneAndDelete",async(listitem)=>{
    if(listitem){
    await Review.deleteMany({_id: {$in:listitem.reviews}});
}
})
const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;
const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapasync.js");
const{listingSchema,reviewSchema}=require("../schema.js");
const Review=require("../models/reviews.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedin,isauthor}=require("../middleware.js");
const reviewcontroller=require("../controllers/reviews.js");

   

// Reviews
// post route
router.post("/",validateReview,
    isLoggedin,
    wrapAsync(reviewcontroller.createReview)
);

// delete reviews
router.delete("/:reviewid",
    isLoggedin,
    isauthor,
    wrapAsync(reviewcontroller.deletereview)
);

module.exports=router;



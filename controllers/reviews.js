const Review=require("../models/reviews.js");
const Listing=require("../models/listing.js");


module.exports.createReview=(async(req,res,next)=>{
    console.log(req.params.id);
    let listing=await Listing.findById(req.params.id);
    let newReviews=new Review(req.body.review);
    newReviews.author=req.user._id;
    // console.log(newReviews);
    listing.reviews.push(newReviews);
    await newReviews.save();
    await listing.save();
    console.log("new reviews saved");
    req.flash("success","A new Review is created");
    res.redirect(`/listings/${listing._id}`)
});

module.exports.deletereview=(async(req,res,next)=>{
    let{id,reviewid}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
    await Review.findByIdAndDelete(reviewid);
    req.flash("success","A new Review is deleted");
    res.redirect(`/listings/${id}`);
});
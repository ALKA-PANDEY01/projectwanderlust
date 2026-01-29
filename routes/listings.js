const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapasync.js");
const Listing=require("../models/listing.js");
const {isLoggedin}=require("../middleware.js");
const {isowner}=require("../middleware.js");
const{validateListing}=require("../middleware.js");
const listingcontroller=require("../controllers/listings.js");
const multer  = require('multer');
const {storage}=require("../cloudconfig.js");
const upload = multer({storage});





router
    .route("/")
    .get(wrapAsync(listingcontroller.index))
    .post(
        isLoggedin,
        validateListing,
        upload.single('listing[image][url]'),
        wrapAsync (listingcontroller.createNewlisting)
    )
    // .post(upload.single('listing[image][url]'),(req,res)=>{
    //     res.send(req.file);
    // })
// Index Route
// router.get("/",(req,res)=>{
//     const{filter}=req.query;
//     console.log(filter);
//     res.send("got it");
// })

// create route
router.get("/new",
    isLoggedin,
    wrapAsync(listingcontroller.renderNewForm)
    );

router
.route("/:id")
.get(
    wrapAsync(listingcontroller.showListing)
)
.patch(
    validateListing,
    isowner,
    isLoggedin,
    upload.single('listing[image][url]'),
     wrapAsync(listingcontroller.editFormListing)
    )
.delete(
    isLoggedin,
    isowner,
    wrapAsync(listingcontroller.deleteListing)
)

    

// read route to show individual data

    
// update route
router.get("/:id/edit",
    isLoggedin,
    isowner,
    wrapAsync(listingcontroller.editListing)
);


        
        
        
// delete route

module.exports=router;
        
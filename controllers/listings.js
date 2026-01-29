const Listing=require("../models/listing.js");

module.exports.index=(async (req,res)=>{
    let alllisting=await Listing.find({});
    let {filter,location}=req.query;
    if(location){
        alllisting=await Listing.find({location:location});
    }
    if(filter!==undefined){
        alllisting=await Listing.find({filters:filter});
        // console.log(filter);
    }
    res.render("listings/index.ejs",{alllisting});
});

module.exports.renderNewForm=(async(req,res,next)=>{
    // console.log(req.user);
    await res.render("listings/new.ejs");
    });

module.exports.showListing=(async (req,res,next)=>{
        let {id}=req.params;
        const listitem=await Listing.findById(id)
        .populate({
            path:"reviews",
            populate:{
                path:"author",
            },
        })
        .populate("owner");
        if(!listitem){
          req.flash("error","the listing you are requested for doesn't exist"); 
          res.redirect("/listings");
          return;
        };
        console.log(listitem);
         res.render("listings/show.ejs",{listitem});
          
    //     if(!
    //         mongoose.Types.ObjectId.isValid(id)){
    //             return next();
    //       }
    //         try{
        
    //     if(!listitem){
            
    //     }
       
    // }catch(err){
    //         next(err);
    //     }
        
    //     console.log(listitem);
        
    });

module.exports.createNewlisting=(async (req,res,next)=>{
        let url=req.file.path;
        let filename=req.file.filename;
        // console.log(url,"...",filename);
        // let{title,description,price,location,country}=req.body;
        const newlisting=new Listing(req.body.listing);
        newlisting.owner=req.user._id;
        newlisting.image={url,filename};
        await newlisting.save();
        req.flash("success","A new Listing is created");
        // console.log(listing);
        res.redirect("/listings");
    });

module.exports.editListing=(async (req,res)=>{
        let {id}=req.params;
        const listitem=await Listing.findById(id);
        if(!listitem){
          req.flash("error","the listing you are requested for doesn't exist"); 
          res.redirect("/listings");
          return;
        };
        let originalimageurl=listitem.image.url;
        originalimageurl=originalimageurl.replace("/upload","/upload/h_250,w_250");
        res.render("listings/edit.ejs",{listitem,originalimageurl});
    });

module.exports.editFormListing=(async (req,res,next)=>{
        let {id}=req.params;
        let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
        if(req.file!==undefined){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();
        }
        // if(!
        //     mongoose.Types.ObjectId.isValid(id)){
        //         return next();
        //     }    
        // try{
        const listitem=await Listing.findById(id);
        // if(!listitem){
        req.flash("success","A new Listing is edited");
         res.redirect(`/listings/${id}`);
        // }}catch(err){
        //     next(err);
         // }
            });

module.exports.deleteListing=(async (req,res)=>{
            let {id}=req.params;
            const listitem=await Listing.findByIdAndDelete(id);
            console.log(listitem);
            req.flash("success","A new Listing is deleted");
            res.redirect("/listings");
        });
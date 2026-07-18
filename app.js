require('dotenv').config()
console.log(process.env.SECRET)

const express=require("express");
const app=express();
const path=require("path");
const mongoose=require("mongoose");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapasync.js");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require('connect-mongo').default;
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/users.js");


const listingsRoute=require("./routes/listings.js");
const reviewsRoute=require("./routes/review.js");
const usersRoute=require("./routes/user.js");



app.use(express.static(path.join(__dirname,"/public/css")));
app.use(express.static(path.join(__dirname,"/public/js")));
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.engine("ejs",ejsMate);
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.listen(8080,()=>{
    console.log("working");
})

const dburl=process.env.ATLASDB_URL;

main().then(()=>{
    console.log("connection successfully");
}).catch(err => console.log(err));



async function main() {
  await mongoose.connect(dburl);

}
const store=MongoStore.create({
    mongoUrl:dburl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24 * 3600,   
});


const sessionOption={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+ 7 *24 * 60 * 60 * 1000,
        maxAge:7 *24 * 60 * 60 * 1000,
    },
    httpOnly:true,
}
store.on("error",()=>{
        console.log("error in MONGO SESSION STORE",err);
    })

app.use(session(sessionOption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.newlisting=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
});



// app.get("/demouser",async(req,res)=>{
//     let fakeuser=new User({
//         email:"alka@gmail",
//         username:"Alka Pandey1",
//     })
//     let registereduser=await User.register(fakeuser,"hello");
//     console.log(registereduser);
//     res.send(registereduser);
// })

// app.get("/",wrapAsync((req,res)=>{
//     res.send("hii i m root");
// }))


app.use("/",usersRoute);
// index route for listings
app.use("/listings",listingsRoute);



// REVIEW routes
app.use("/listings/:id/reviews",reviewsRoute);

// signup route


// Error handling
app.all("/*splat",(req,res,next)=>{
    next(new ExpressError(404,"page not found !"));
})


app.use((err, req, res, next) => {
    console.error(err);      // <-- ADD THIS

    let { statusCode = 500, message = "something is went wrong" } = err;
    res.status(statusCode).render("listings/error.ejs", { message });
});




// app.get("/testlisting",async (req,res)=>{
//  let samplelisting=new Listing({
//     title:"My new villa",
//     description:"By near beach",
    
//     price:1200,
//     location:"Calungate, Goa",
//     country:"india",
//  })
//  await samplelisting.save();
//  console.log("sample was saved");
//  res.send("saved");
// })
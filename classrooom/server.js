const express=require("express");
const app=express();
const users=require("./routes/user.js");
const posts=require("./routes/post.js");
const session=require("express-session");
const flash=require("connect-flash");
const path=require("path");


app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));


// using session as middleware;
// app.use(session({
//     secret:"mysecret",
//     resave:false,
//     saveUninitialized:true
// }));


const sessionOptions={
    secret:"mysecret",
    resave:false,
    saveUninitialized:true
}
app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next)=>{
    res.locals.messages=req.flash("successes");
    res.locals.error=req.flash("error");
    next();
})

app.get("/register",(req,res)=>{
    let{name="anonymous"}=req.query;
    req.session.name=name;
    if(name==="anonymous"){
        req.flash("error","there is some error");
    }else{
        req.flash("successes","user registerd successfully");
    }
    console.log( req.session.name);
    // res.send(`hii ${name}`);
    res.redirect("/hello");
});
app.get("/hello",(req,res)=>{
    res.render("page.ejs",{name:req.session.name});
})

app.get("/count",(req,res)=>{
    if(req.session.count){
        req.session.count++;
    }else{
        req.session.count=1;
    }

    res.send(`hi you visited ${req.session.count} times`)
})

// app.get("/test",(req,res)=>{
//     res.send("test succesfully");
// })
app.listen(3000,()=>{
    console.log("server connected");
})
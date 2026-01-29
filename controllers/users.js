const User=require("../models/users.js");

module.exports.signupform=(req,res)=>{
    res.render("users/signup.ejs")
};

module.exports.signuppost=(async(req,res)=>{
    try{
    let{username,email,password}=req.body;
    const newuser=new User({email,username});
    const registereduser=await User.register(newuser,password);
    console.log(registereduser);
    req.login(registereduser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to wanderlust");
        res.redirect("/listings");
     });
    }catch(er){
        req.flash("error",er.message);
        res.redirect("/signup");
    }
})

module.exports.loginform=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.loginpost=async(req,res)=>{
    req.flash("success","welcome back ! to wanderlust");
    let redirecturl=res.locals.redirectUrl || "/listings";
    res.redirect(redirecturl);
}

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","you are successfully logedout");
        res.redirect("/listings");
    })
    
}
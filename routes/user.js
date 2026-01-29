const express=require("express");
const router=express.Router();
const User=require("../models/users.js");
const wrapAsync=require("../utils/wrapasync.js");
const passport=require("passport");
const {saveRedirectUrl}=require("../middleware.js");
const signupcontroller=require("../controllers/users.js");


router
.route("/signup")
.get(signupcontroller.signupform)
.post(wrapAsync(signupcontroller.signuppost))



router
.route("/login")
.get((signupcontroller.loginform))
.post(saveRedirectUrl,
    passport.authenticate('local', { failureRedirect: '/login' ,failureFlash:true}),(signupcontroller.loginpost)
    );


router.get("/logout",(signupcontroller.logout))
module.exports=router;
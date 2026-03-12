const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/loginDB")
.then(()=>console.log("MongoDB Connected"));

const userSchema = new mongoose.Schema({
 username:String,
 password:String
});

const User = mongoose.model("User",userSchema);


// SIGNUP
app.post("/signup", async (req,res)=>{

 const existingUser = await User.findOne({username:req.body.username});

 if(existingUser){
  return res.send("Username already used");
 }

 const newUser = new User({
  username:req.body.username,
  password:req.body.password
 });

 await newUser.save();

 res.send("Signup successful");
});


// LOGIN
app.post("/login", async (req,res)=>{

 const user = await User.findOne({
  username:req.body.username,
  password:req.body.password
 });

 if(user){
  res.send("Login successful");
 }
 else{
  res.send("Invalid username or password");
 }

});


app.listen(5000,()=>{
 console.log("Server running on port 5000");
});
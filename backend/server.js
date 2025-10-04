const express=require("express");
const bodyparser=require("body-parser");
const { connectdb } = require("./dbconnection");
const {Usermodel} =require("./database/user")
const app=express();

app.use(express.json())

// app.use(bodyparser.urlencoded({extended:true}))
app.use(express.static('frontend'));

app.post("/signup",async (req,res)=>{
    const {firstName,lastName,emailId,password,phoneNumber}=req.body;

    var userobj=new Usermodel({
        firstName,lastName,emailId,password,phoneNumber
    })
    await userobj.save();
    console.log(userobj)
    res.send(userobj)
})

app.get("/",(req,res)=>{
    res.sendFile("./signup.html",{root:"frontend"})
    // res.sendFile("../frontend/signup.html")
})


connectdb()
.then(()=>{
    console.log("connection established");
    app.listen(3000)
})
.catch((err)=>{
    console.log("connection failed")
})
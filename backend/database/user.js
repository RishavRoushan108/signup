const mongoose=require("mongoose")

const userschema= new mongoose.Schema({
    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
    emailId:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type:String,
        required:true,
    },
    phoneNumber:{
        type: Number,
        required: true
    }
})

const Usermodel= new mongoose.model("user",userschema)

module.exports={
    Usermodel
}
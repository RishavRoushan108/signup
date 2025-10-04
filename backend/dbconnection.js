const mongoose=require("mongoose")

const connectdb=async ()=>{
    await mongoose.connect("mongodb+srv://rishavroushan98:G5V3Hr8tLWfGcpBz@cluster0.hy5v7en.mongodb.net/authentication")
}

module.exports={
    connectdb
}
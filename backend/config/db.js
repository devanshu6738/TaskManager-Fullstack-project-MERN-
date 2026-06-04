

const mongoose=require("mongoose");

const ConnectDB=async()=>{
    try{
        const conn=await mongoose.connect(process.env.Atlas_Url)
        console.log(`MongoDB connected :${conn.connection.host}`);
    }catch(error){
        console.log("Database Connection Error:",error.message);
    }
}

module.exports=ConnectDB
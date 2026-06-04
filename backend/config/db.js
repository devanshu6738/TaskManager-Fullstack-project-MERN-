const mongoose=require("mongoose");

const ConnectDB=async()=>{
    const mongoUri=process.env.MONGO_URI || process.env.Atlas_Url;

    if(!mongoUri){
        throw new Error("MongoDB connection string is missing. Set MONGO_URI in your environment variables.");
    }

    const conn=await mongoose.connect(mongoUri,{
        serverSelectionTimeoutMS:10000,
    });

    console.log(`MongoDB connected :${conn.connection.host}`);
}

module.exports=ConnectDB

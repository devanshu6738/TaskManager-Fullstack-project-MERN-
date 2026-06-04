const express=require("express")
const app=express()
const cors=require("cors")
const ConnectDB=require("./config/db")
const TaskRoutes=require("./Routes/TaskRoutes")
require("dotenv").config();

app.use(cors())
app.use(express.json())
app.use("/tasks",TaskRoutes)

const PORT = process.env.PORT || 3000;

const startServer=async()=>{
  try{
    await ConnectDB()

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  }catch(error){
    console.error("Failed to start server:",error.message);
    process.exit(1);
  }
}

startServer()

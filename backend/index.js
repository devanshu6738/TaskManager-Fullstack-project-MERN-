const express=require("express")
const app=express()
const cors=require("cors")
const dns=require("dns")
const ConnectDB=require("./config/db")
const TaskRoutes=require("./Routes/TaskRoutes")
require("dotenv").config();
dns.setServers(['1.1.1.1','8.8.8.8'])
ConnectDB()

app.use(cors())
app.use(express.json())
app.use("/tasks",TaskRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
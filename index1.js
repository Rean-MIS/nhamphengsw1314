const express= require('express');
const app= express();
const PORT=4000;
app.use(express.json());

const studentRoute=require("./ROUTES/studentRoute");

app.use("/student",studentRoute);

// ACCESS ROOT PROJECT
app.get("/",(req,res)=>{
    res.send("NodeJS is Starting...!");
});
// Startup Server NodeJS
app.listen(PORT,()=>{
    console.log(`Server is 
        running with: http://localhost:${PORT}`);
});
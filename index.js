const express=require("express");
const mongoose=require("mongoose");
const bodyParser=require("body-parser");
const env=require("dotenv");
env.config();
const app=express();
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.get('/home',(req,res)=>{

    console.log("Home page accessed");
   return  res.json({
        message:"Welcome to the home page",
        status:"success"
    }); 
});



app.listen(process.env.PORT,async()=>{
    console.log(`The server started on port ${process.env.PORT}`);
    //two ways to connect to mongo db callback or await  but callback is now removed
// mongoose.connect(process.env.MONGO_URL,()=>{
//     console.log("connected to mongodb successfully");
// },(err)=>{
//     console.log("Problem in connection to mongodb",err);
// });

try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to mongodb ");

}catch(err){
console.log("error Connecting to the database",err);
}


});
const mongoose=require("mongoose")

const db_url= process.env.urls

mongoose.connect(db_url)
.then(()=>{
    console.log("db connected");
    
}).catch((eror)=>{
    console.log(eror);
    

})